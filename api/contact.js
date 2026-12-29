import nodemailer from 'nodemailer';

const ALLOWED_TOPICS = new Set([
  'Website project',
  'Internship',
  'Collaboration',
  'Just saying hi',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-instance IP rate limit: 5 requests per 15 minutes
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map();

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();

  // Opportunistic cleanup to keep memory bounded
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (now > entry.resetAt) rateLimitStore.delete(key);
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function stripLineBreaks(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sendJson(res, status, payload, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }

  const chunks = [];
  let size = 0;
  const MAX_BODY_BYTES = 32 * 1024; // 32 KB cap

  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(chunk);
  }

  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(
      res,
      405,
      { error: 'Method not allowed. Please send a POST request.' },
      { Allow: 'POST' }
    );
  }

  // Rate limit by client IP
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return sendJson(
      res,
      429,
      {
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      },
      { 'Retry-After': String(limit.retryAfterSec) }
    );
  }

  // Parse request body safely
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err?.message === 'PAYLOAD_TOO_LARGE') {
      return sendJson(res, 413, { error: 'Message is too large. Please keep it shorter.' });
    }
    return sendJson(res, 400, { error: 'Could not read your message. Please try again.' });
  }

  if (!body || typeof body !== 'object') {
    return sendJson(res, 400, { error: 'Invalid request data.' });
  }

  // Spam protection 1: honeypot field (quietly accept so bots move on)
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return sendJson(res, 200, { ok: true });
  }

  // Spam protection 2: reject suspiciously instant submissions
  if (typeof body.formStartedAt === 'number') {
    const elapsed = Date.now() - body.formStartedAt;
    if (elapsed >= 0 && elapsed < 1500) {
      return sendJson(res, 400, {
        error: 'Please take a moment before sending your message.',
      });
    }
  }

  // Server-side validation & header-injection sanitization
  const name = stripLineBreaks(body.name);
  const email = stripLineBreaks(body.email);
  const rawTopic = stripLineBreaks(body.topic);
  const topic = ALLOWED_TOPICS.has(rawTopic) ? rawTopic : 'Portfolio Inquiry';
  const message = String(body.message ?? '').trim();

  if (name.length < 2 || name.length > 100) {
    return sendJson(res, 400, { error: 'Please enter your name (2–100 characters).' });
  }

  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return sendJson(res, 400, { error: 'Please enter a valid email address.' });
  }

  if (message.length < 5 || message.length > 4000) {
    return sendJson(res, 400, {
      error: 'Please write a short message (between 5 and 4,000 characters).',
    });
  }

  // Read Gmail SMTP credentials directly from environment variables
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    console.error('[api/contact] Missing EMAIL_USER or EMAIL_PASS environment variables.');
    return sendJson(res, 500, {
      error: 'Email service is temporarily unavailable. Please email me directly.',
    });
  }

  const mailSubject = `Portfolio Contact: ${topic} — ${name}`;
  const submittedAt = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });

  const textBody = [
    'New message from your portfolio contact form',
    '--------------------------------------------',
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Subject: ${topic}`,
    `Sent:    ${submittedAt} IST`,
    '',
    'Message:',
    message,
    '',
    '--------------------------------------------',
    'Click Reply in Gmail to respond directly to the sender.',
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #0d0d0d; max-width: 600px; margin: 0 auto; padding: 24px; background: #fbf5f1; border-radius: 16px;">
      <div style="background: #ffffff; border: 1px solid #ead8d0; border-radius: 12px; padding: 28px;">
        <p style="margin: 0 0 6px; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #c94d2c;">
          Portfolio Contact Form
        </p>
        <h2 style="margin: 0 0 20px; font-size: 22px; color: #0d0d0d;">
          ${escapeHtml(topic)}
        </h2>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #6b6b6b; width: 90px; border-bottom: 1px dashed #ead8d0;"><strong>Name</strong></td>
            <td style="padding: 8px 0; border-bottom: 1px dashed #ead8d0;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b6b6b; border-bottom: 1px dashed #ead8d0;"><strong>Email</strong></td>
            <td style="padding: 8px 0; border-bottom: 1px dashed #ead8d0;">
              <a href="mailto:${escapeHtml(email)}" style="color: #c94d2c; text-decoration: none;">${escapeHtml(email)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b6b6b; border-bottom: 1px dashed #ead8d0;"><strong>Subject</strong></td>
            <td style="padding: 8px 0; border-bottom: 1px dashed #ead8d0;">${escapeHtml(topic)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b6b6b;"><strong>Sent</strong></td>
            <td style="padding: 8px 0; color: #555;">${escapeHtml(submittedAt)} IST</td>
          </tr>
        </table>

        <div style="background: #fbf5f1; border-radius: 10px; padding: 16px; font-size: 14px; line-height: 1.65; white-space: pre-wrap;">${escapeHtml(message)}</div>

        <p style="margin: 18px 0 0; font-size: 12px; color: #7a7a7a;">
          Hit <strong>Reply</strong> to respond directly to ${escapeHtml(name)} (${escapeHtml(email)}).
        </p>
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    await transporter.sendMail({
      from: emailUser,
      to: emailUser,
      replyTo: email,
      subject: mailSubject,
      text: textBody,
      html: htmlBody,
    });

    return sendJson(res, 200, {
      ok: true,
      message: 'Thanks! Your message has been sent to my inbox.',
    });
  } catch (err) {
    console.error('[api/contact] Failed to send email:', err?.code || err?.message || err);
    return sendJson(res, 502, {
      error: 'Could not send your message right now. Please try again in a moment or email me directly.',
    });
  }
}
