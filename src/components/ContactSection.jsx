import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowLeft,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import lilyCoral from '../assets/lily-coral.png';
import { PROFILE } from '../data/portfolio';
import { playChime, playClick, playTabSwitch } from '../utils/sound';
import InteractiveButterfly from './InteractiveButterfly';

const TOPICS = [
  'Website project',
  'Internship',
  'Collaboration',
  'Just saying hi',
];

/**
 * Interactive warm halftone dot-wave background canvas.
 * Kept intact — calm linen canvas + silk waves + cursor bloom.
 */
function HalftoneWaveBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    const start = performance.now();
    const gap = 30;

    const draw = (now) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * gap;
          const y = r * gap;

          const wave =
            Math.sin(c * 0.28 + t * 0.9) * 0.5 +
            Math.cos(r * 0.24 - t * 0.7) * 0.5;
          let radius = 1.05 + (wave + 1) * 0.55;
          let alpha = 0.1 + (wave + 1) * 0.08;
          let isPink = (c + r) % 7 === 0;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 170) {
              const pull = 1 - dist / 170;
              radius += pull * 2.6;
              alpha += pull * 0.34;
              if (pull > 0.45) isPink = true;
            }
          }

          ctx.fillStyle = isPink
            ? `rgba(236, 72, 153, ${Math.min(0.55, alpha)})`
            : `rgba(201, 77, 44, ${Math.min(0.5, alpha)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

/**
 * Sparse, delicate drifting blush & warm-ivory flower petals on canvas.
 */
function DriftingPetalsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const palette = [
      'rgba(244, 178, 162, 0.52)',
      'rgba(249, 198, 214, 0.5)',
      'rgba(255, 240, 232, 0.65)',
      'rgba(232, 138, 114, 0.36)',
    ];

    const petals = Array.from({ length: 14 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 8,
      vx: 0.25 + Math.random() * 0.4,
      vy: 0.35 + Math.random() * 0.5,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.018,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.5 + Math.random() * 0.8,
      color: palette[i % palette.length],
    }));

    let rafId = 0;
    const start = performance.now();

    const draw = (now) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      petals.forEach((p) => {
        p.x += p.vx + Math.sin(t * 0.9 + p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.rot += p.rotSpeed;

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -24;
        if (p.x < -24) p.x = width + 24;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.72,
          -p.size * 0.35,
          p.size * 0.55,
          p.size * 0.85,
          0,
          p.size
        );
        ctx.bezierCurveTo(
          -p.size * 0.55,
          p.size * 0.85,
          -p.size * 0.72,
          -p.size * 0.35,
          0,
          -p.size
        );
        ctx.fill();
        ctx.restore();
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}

/**
 * Dedicated One-Screen Full-Viewport Contact Page:
 * - Fits cleanly inside one desktop screen (no scrollbar on lg+)
 * - Aurora orbs + interactive halftone dot-wave background + drifting petals
 * - True-alpha transparent coral-terracotta lily PNGs (zero rectangular box seams!)
 * - 6 interactive real-video resting butterflies (idle until touched, then fly away!)
 * - Frosted glassmorphism Contact card with interactive cursor light glint
 */
export default function ContactPage({ onBack }) {
  const pageRef = useRef(null);
  const glassCardRef = useRef(null);
  const formStartedAtRef = useRef(Date.now());
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-page-in',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'y,opacity',
        }
      );

      gsap.to('.contact-orb-1', {
        x: 36,
        y: -24,
        scale: 1.08,
        duration: 9,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
      gsap.to('.contact-orb-2', {
        x: -32,
        y: 28,
        scale: 1.1,
        duration: 11,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
      gsap.to('.contact-orb-3', {
        x: 20,
        y: 30,
        scale: 0.94,
        duration: 10,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Gentle botanical breathing sway on transparent coral lilies
      gsap.to('.contact-lily-left', {
        rotation: 2.5,
        y: -6,
        duration: 6.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        transformOrigin: 'left bottom',
      });
      gsap.to('.contact-lily-right', {
        rotation: -2.8,
        y: 6,
        duration: 7.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        transformOrigin: 'right top',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleGlassMove = (e) => {
    const el = glassCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--gy', `${e.clientY - rect.top}px`);
    el.style.setProperty('--go', '1');
  };

  const handleGlassLeave = () => {
    glassCardRef.current?.style.setProperty('--go', '0');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      playChime();
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return; // Prevent duplicate submissions while sending

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMsg = form.message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedMsg.length < 5) {
      setError('Please write a short message (at least 5 characters).');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          topic,
          message: trimmedMsg,
          website: form.website, // honeypot field
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(
          data?.error || 'Could not send your message right now. Please try again.'
        );
        return;
      }

      playChime();
      setSent(true);
    } catch {
      setError(
        'Network error while sending your message. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main
      ref={pageRef}
      className="relative min-h-screen lg:h-screen w-full pt-[76px] sm:pt-[84px] pb-8 lg:pb-5 px-4 sm:px-8 overflow-x-clip lg:overflow-hidden flex flex-col justify-center"
      style={{ backgroundColor: '#f8f2ee' }}
    >
      {/* Ambient background: soft aurora orbs + interactive halftone dot wave + sparse petals */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="contact-orb-1 absolute -top-28 -left-24 w-[460px] h-[460px] rounded-full bg-[#f5c7b8]/50 blur-[90px]" />
        <div className="contact-orb-2 absolute top-[20%] -right-28 w-[500px] h-[500px] rounded-full bg-[#f7d0de]/50 blur-[100px]" />
        <div className="contact-orb-3 absolute -bottom-32 left-[28%] w-[440px] h-[440px] rounded-full bg-[#fae2c8]/60 blur-[95px]" />
      </div>
      <HalftoneWaveBg />
      <DriftingPetalsCanvas />

      {/* TRUE transparent coral-terracotta lilies — subtle opacity on mobile/tablet, crisp full on desktop */}
      <div
        aria-hidden="true"
        className="contact-lily-left pointer-events-none select-none fixed -bottom-12 -left-16 sm:-left-10 w-[160px] sm:w-[270px] lg:w-[390px] z-[2]"
      >
        <img
          src={lilyCoral}
          alt=""
          className="w-full h-auto opacity-[0.42] sm:opacity-[0.6] lg:opacity-[0.82]"
        />
      </div>
      <div
        aria-hidden="true"
        className="contact-lily-right pointer-events-none select-none fixed -top-10 -right-16 sm:-right-10 lg:-top-6 lg:-right-12 w-[150px] sm:w-[240px] lg:w-[370px] z-[2] lg:z-30"
      >
        <img
          src={lilyCoral}
          alt=""
          className="w-full h-auto opacity-[0.42] sm:opacity-[0.6] lg:opacity-100 -scale-x-100 rotate-[18deg]"
          style={{ filter: 'drop-shadow(0 8px 16px rgba(175, 65, 38, 0.16))' }}
        />
      </div>

      {/* Ambient floating butterflies moved cleanly onto the Contact card border below */}

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        {/* Compact single-row Header so the entire Contact page fits cleanly on 1 screen */}
        <div className="contact-page-in mb-4 flex flex-wrap items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            data-cursor="Back to home"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-white/85 text-xs font-semibold text-black/70 hover:text-[#c94d2c] hover:bg-white/85 transition-all shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to portfolio</span>
          </button>

          <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0d0d0d] leading-none">
            Let&apos;s{' '}
            <span className="font-serif italic font-normal text-[#c94d2c]">
              talk
            </span>
          </h1>
        </div>

        {/* Enhanced Frosted Glass Outer Frame */}
        <div className="contact-page-in relative rounded-[30px] p-2 sm:p-2.5 bg-white/25 backdrop-blur-xl border border-white/75 shadow-[0_30px_76px_-24px_rgba(140,48,26,0.22),inset_0_1px_1px_rgba(255,255,255,0.95)]">
          {/* Static terracotta corner brackets + delicate rose diamonds */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#c94d2c]/80 rounded-tl-xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-[#c94d2c]/80 rounded-tr-xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-[#c94d2c]/80 rounded-bl-xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#c94d2c]/80 rounded-br-xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#ec4899]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#c94d2c]/55"
          />

          {/* Main Frosted Glass Contact Card (no overflow-hidden so flying butterflies soar past edges!) */}
          <div
            ref={glassCardRef}
            onMouseMove={handleGlassMove}
            onMouseLeave={handleGlassLeave}
            style={{ '--gx': '50%', '--gy': '50%', '--go': '0' }}
            className="relative rounded-[22px] bg-white/44 backdrop-blur-2xl border border-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(201,77,44,0.08)]"
          >
            {/* Rounded clipped glass sheen + cursor glint */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[22px] overflow-hidden"
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.12) 36%, rgba(255,255,255,0.0) 58%, rgba(255,235,228,0.22) 100%)',
                }}
              />
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: 'var(--go)',
                  background:
                    'radial-gradient(380px circle at var(--gx) var(--gy), rgba(255, 255, 255, 0.44), transparent 62%)',
                }}
              />
            </div>

            {/* 6 balanced, larger interactive butterflies placed ONLY in wide-open spaces inside the card (zero text overlap!) */}
            {/* 1. Left column — top open space right of "GET IN TOUCH" */}
            <div className="hidden sm:block absolute -top-[5%] left-[24%] z-30">
              <InteractiveButterfly
                size={144}
                facing="left"
                restingAngle={-10}
                startOffsetSec={0.4}
                flyDirection={{ x: -220, y: -260 }}
              />
            </div>

            {/* 5. Right column — wide open bottom-right corner (largest hero butterfly) */}
            <div className="hidden sm:block absolute -bottom-[24px] right-[0%] z-30">
              <InteractiveButterfly
                size={174}
                facing="left"
                restingAngle={-11}
                startOffsetSec={0.8}
                flyDirection={{ x: 240, y: -310 }}
              />
            </div>

            {/* 7. Middle-left border edge directly beside the Email card (exact cursor spot) */}
            <div className="hidden sm:block absolute top-[36%] -left-[70px] z-40">
              <InteractiveButterfly
                size={138}
                facing="right"
                restingAngle={-8}
                startOffsetSec={2.2}
                flyDirection={{ x: -230, y: -270 }}
              />
            </div>

            <div className="relative z-10 p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
              {/* LEFT COLUMN: Clean Intro + Frosted Mini Contact Tiles */}
              <div className="relative lg:col-span-5 flex flex-col justify-between gap-5 lg:pr-7 lg:border-r lg:border-black/[0.07]">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/65 border border-white/90 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#c94d2c] mb-3.5 shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    <span>Get in touch</span>
                  </div>

                  <h2 className="font-sans text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#0d0d0d] leading-[1.12]">
                    Have an idea?{' '}
                    <span className="font-serif italic font-normal text-[#c94d2c]">
                      Let&apos;s make it real.
                    </span>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-black/65">
                    Need a website, have an internship opportunity, or want to
                    build something together? Send a quick note anytime.
                  </p>

                  {/* Mini Frosted Glass Info Cards */}
                  <div className="mt-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/58 backdrop-blur-md border border-white/85 shadow-[0_6px_16px_-12px_rgba(140,48,26,0.2)] hover:bg-white/72 transition-colors">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-white/85 border border-[#c94d2c]/15 text-[#c94d2c] flex items-center justify-center shrink-0 shadow-sm">
                          <Mail className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-mono text-[9px] uppercase tracking-wider text-black/45">
                            Email
                          </div>
                          <a
                            href={`mailto:${PROFILE.email}`}
                            data-cursor="Send email"
                            className="text-[11px] font-semibold text-[#0d0d0d] hover:text-[#c94d2c] break-all sm:break-normal sm:whitespace-nowrap block sm:truncate"
                          >
                            {PROFILE.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        data-sfx="custom"
                        data-cursor="Copy email"
                        className="shrink-0 inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-white/85 border border-black/10 text-[10px] font-semibold text-black/75 hover:bg-[#c94d2c] hover:text-white hover:border-[#c94d2c] transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/58 backdrop-blur-md border border-white/85 shadow-[0_6px_16px_-12px_rgba(140,48,26,0.2)] hover:bg-white/72 transition-colors">
                      <span className="w-9 h-9 rounded-xl bg-white/85 border border-[#c94d2c]/15 text-[#c94d2c] flex items-center justify-center shrink-0 shadow-sm">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-wider text-black/45">
                          Based in
                        </div>
                        <div className="text-[13px] font-semibold text-[#0d0d0d]">
                          {PROFILE.location}, {PROFILE.country}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/58 backdrop-blur-md border border-white/85 shadow-[0_6px_16px_-12px_rgba(140,48,26,0.2)] hover:bg-white/72 transition-colors">
                      <span className="w-9 h-9 rounded-xl bg-white/85 border border-[#c94d2c]/15 text-[#c94d2c] flex items-center justify-center shrink-0 shadow-sm">
                        <Clock className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-wider text-black/45">
                          Reply time
                        </div>
                        <div className="text-[13px] font-semibold text-[#0d0d0d]">
                          Usually within 24 hours
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="pt-4 border-t border-black/[0.07] flex flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="LinkedIn"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/75 backdrop-blur-md border border-white/90 text-xs font-semibold text-[#0d0d0d] hover:bg-[#c94d2c] hover:text-white hover:border-[#c94d2c] transition-all shadow-sm"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="GitHub"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/75 backdrop-blur-md border border-white/90 text-xs font-semibold text-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-white hover:border-[#0d0d0d] transition-all shadow-sm"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                </div>
              </div>

              {/* RIGHT COLUMN: Clean Compact Frosted Glass Contact Form */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                {sent ? (
                  <div className="min-h-[340px] rounded-2xl bg-white/55 backdrop-blur-md border border-white/85 p-8 flex flex-col items-center justify-center text-center shadow-sm">
                    <div className="w-12 h-12 rounded-full bg-[#c94d2c] text-white flex items-center justify-center mb-4 shadow-md">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="font-sans text-2xl font-extrabold text-[#0d0d0d]">
                      Message sent!
                    </h3>
                    <p className="mt-2 text-sm text-black/65 max-w-sm leading-relaxed">
                      Thanks for reaching out! Your message has been delivered
                      straight to my inbox, and I&apos;ll reply to your email soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setSent(false);
                        setError('');
                        formStartedAtRef.current = Date.now();
                        setForm({ name: '', email: '', message: '', website: '' });
                      }}
                      data-cursor="New message"
                      className="mt-5 px-5 py-2.5 rounded-full bg-[#0d0d0d] text-white text-xs font-bold hover:bg-[#c94d2c] transition-colors"
                    >
                      Write another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5 lg:space-y-4" noValidate>
                    {/* Hidden spam honeypot field — humans never see or fill this */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[9999px] w-px h-px overflow-hidden"
                    >
                      <label>
                        Website
                        <input
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          value={form.website}
                          onChange={(e) => setForm({ ...form, website: e.target.value })}
                        />
                      </label>
                    </div>
                    <div>
                      <h3 className="relative inline-block font-sans text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#0d0d0d]">
                        Send me a message
                        {/* Resting butterfly perched right on top of the end of "message" */}
                        <div className="hidden lg:block absolute -top-[86px] -right-[46px] z-40">
                          <InteractiveButterfly
                            size={134}
                            facing="left"
                            restingAngle={-8}
                            startOffsetSec={2.4}
                            flyDirection={{ x: 180, y: -270 }}
                          />
                        </div>
                      </h3>
                      <p className="text-sm text-black/55 mt-0.5">
                        Fill out the quick form below and hit send.
                      </p>
                    </div>

                    <div>
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/50 mb-1.5">
                        What is this about?
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {TOPICS.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => {
                              playTabSwitch();
                              setTopic(item);
                            }}
                            data-sfx="custom"
                            data-cursor="Pick topic"
                            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all backdrop-blur-md ${
                              topic === item
                                ? 'bg-[#c94d2c] text-white border-[#c94d2c] shadow-sm'
                                : 'bg-white/62 text-black/75 border-white/85 hover:border-[#c94d2c]/60 hover:text-[#c94d2c]'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <label className="block">
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/50 mb-1">
                          Your name
                        </span>
                        <input
                          type="text"
                          value={form.name}
                          disabled={submitting}
                          maxLength={100}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Enter your name"
                          className="w-full rounded-xl bg-white/64 backdrop-blur-md border border-white/90 px-4 py-2.5 text-sm text-[#0d0d0d] placeholder:text-black/35 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] focus:outline-none focus:bg-white/90 focus:border-[#c94d2c] focus:ring-2 focus:ring-[#c94d2c]/15 transition-all disabled:opacity-60"
                        />
                      </label>

                      <div className="relative">
                        {/* Resting butterfly perched right on top of the Your email input box */}
                        <div className="hidden md:block absolute -top-[56px] right-0 z-40">
                          <InteractiveButterfly
                            size={128}
                            facing="left"
                            restingAngle={-8}
                            startOffsetSec={1.7}
                            flyDirection={{ x: 260, y: -270 }}
                          />
                        </div>
                        <label className="block">
                          <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/50 mb-1">
                            Your email
                          </span>
                          <input
                            type="email"
                            value={form.email}
                            disabled={submitting}
                            maxLength={254}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@example.com"
                            className="w-full rounded-xl bg-white/64 backdrop-blur-md border border-white/90 px-4 py-2.5 text-sm text-[#0d0d0d] placeholder:text-black/35 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] focus:outline-none focus:bg-white/90 focus:border-[#c94d2c] focus:ring-2 focus:ring-[#c94d2c]/15 transition-all disabled:opacity-60"
                          />
                        </label>
                      </div>
                    </div>

                    <label className="block">
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-black/50 mb-1">
                        Your message
                      </span>
                      <textarea
                        rows={4}
                        value={form.message}
                        disabled={submitting}
                        maxLength={4000}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Write your message here..."
                        className="w-full rounded-xl bg-white/64 backdrop-blur-md border border-white/90 px-4 py-2.5 text-sm text-[#0d0d0d] placeholder:text-black/35 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] focus:outline-none focus:bg-white/90 focus:border-[#c94d2c] focus:ring-2 focus:ring-[#c94d2c]/15 transition-all resize-none disabled:opacity-60"
                      />
                    </label>

                    {error && (
                      <p className="text-xs font-semibold text-[#b83f20] bg-[#fdeae3]/90 border border-[#c94d2c]/25 rounded-lg px-3 py-2">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-start gap-5 pt-0.5">
                      <div className="relative">
                        {/* Resting butterfly perched right on the top-left corner of the Send message button */}
                        <div className="hidden sm:block absolute -top-[78px] -left-[54px] z-40">
                          <InteractiveButterfly
                            size={126}
                            facing="right"
                            restingAngle={-10}
                            startOffsetSec={1.3}
                            flyDirection={{ x: -200, y: -320 }}
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={submitting}
                          aria-busy={submitting}
                          data-sfx="custom"
                          data-cursor={submitting ? 'Sending...' : 'Send message'}
                          className="relative inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0d0d0d] text-white text-sm font-bold shadow-[0_14px_26px_-10px_rgba(13,13,13,0.45)] hover:bg-[#c94d2c] hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:bg-[#0d0d0d] disabled:hover:translate-y-0"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <span>Send message</span>
                              <Send className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>

                      <span className="text-xs text-black/50">
                        I read and reply to every message.
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
