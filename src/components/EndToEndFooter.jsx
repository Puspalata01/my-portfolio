import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { GIT_LOG_LINES, PROFILE } from '../data/portfolio';
import PhotoAvatar from './PhotoAvatar';
import { playChime, playDrop, playGrab } from '../utils/sound';

gsap.registerPlugin(Draggable, ScrollTrigger);

/**
 * Last Footer Section — faithfully recreates Reference Image 1 ("I build software, end to end."):
 * - Graph-paper notebook background with torn top paper edge
 * - Colorful washi tape strips & playful handwritten annotations
 * - Cobalt "See my work" pill + Lime "Contact me" pill
 * - Right side: Fully draggable tactile desk collage!
 *   (hello.js macOS window, pink git log terminal, Sprint Board, portrait cutout sticker,
 *    yellow sticky note, mini retro monitor with pink heart sticker)
 * - Bottom signature bar echoing Video 1's cute pink folder icon + direct links
 */
export default function EndToEndFooter({ photoUrl, onPhotoUpload, onNavigate }) {
  const footerRef = useRef(null);
  const deskRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle entrance (never trapped at opacity: 0 under StrictMode / fast scroll)
      gsap.fromTo(
        '.desk-draggable',
        { y: 34, scale: 0.96, opacity: 0.94 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'back.out(1.2)',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );

      // Make desk items genuinely draggable on tablet/desktop only so phone scrolling never gets hijacked!
      const mm = gsap.matchMedia();
      mm.add('(min-width: 640px)', () => {
        Draggable.create('.desk-draggable', {
          bounds: deskRef.current,
          onPress() {
            playGrab();
            gsap.to(this.target, {
              scale: 1.04,
              zIndex: 50,
              duration: 0.16,
            });
          },
          onRelease() {
            playDrop();
            gsap.to(this.target, {
              scale: 1,
              duration: 0.22,
            });
          },
        });
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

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

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative z-20 torn-top-edge bg-graph-paper border-t border-black/10 pt-14 pb-10 overflow-hidden"
    >
      {/* Decorative top-right pink & lime washi tape strips like Reference Image 1 */}
      <div
        aria-hidden="true"
        className="washi-tape absolute -top-2 right-12 w-28 h-6 bg-[#f472b6]/80 rotate-12 z-20"
      />
      <div
        aria-hidden="true"
        className="washi-tape absolute top-4 right-[38%] w-16 h-5 bg-[#c8f04a]/80 -rotate-3 z-20 hidden sm:block"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Mini top footer bar echoing Reference Image 1 */}
        <div className="flex items-center justify-between pb-10 mb-8 border-b border-black/10">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#38bdf8] to-[#2543f5] border border-black/10 flex items-center justify-center text-white font-mono text-[10px] font-bold">
              PP
            </span>
            <span className="font-mono text-xs font-bold text-black/60">
              {PROFILE.shortName}’s Portfolio
            </span>
          </div>
          <div className="flex items-center gap-5 text-xs font-semibold text-black/75">
            <button
              onClick={() => onNavigate?.('#projects')}
              data-cursor="View work"
              className="hover:text-[#ec4899] transition-colors"
            >
              Work
            </button>
            <button
              onClick={() => onNavigate?.('#experience')}
              data-cursor="View skills"
              className="hover:text-[#ec4899] transition-colors"
            >
              Skills
            </button>
            <button
              onClick={() => onNavigate?.('#contact')}
              data-cursor="Contact page"
              className="hover:text-[#ec4899] transition-colors"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Main 2-Column Stage matching Reference Image 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* LEFT COLUMN: "I build software, end to end." */}
          <div className="lg:col-span-5 relative z-20">
            <p className="font-sans text-xs sm:text-sm font-medium text-black/55 mb-3">
              {PROFILE.name} · Web &amp; AI Developer · {PROFILE.country}
            </p>

            <h2 className="font-sans text-[44px] sm:text-[62px] lg:text-[66px] font-extrabold tracking-[-0.04em] leading-[0.94] text-[#0d0d0d]">
              Turning ideas into
              <span className="block text-[#ec4899]">
                real products<span className="text-[#0d0d0d]">.</span>
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-black/65 leading-relaxed max-w-md">
              I build websites, reliable back-end systems, and privacy-safe AI tools that are fast, clean, and easy to use.
            </p>

            {/* Exact Cobalt + Lime Pill CTA Buttons from Reference Image 1 */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate?.('#projects')}
                data-cursor="See work"
                className="relative group px-6 py-3 rounded-full bg-[#2543f5] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(37,67,245,0.65)] hover:-translate-y-0.5 hover:bg-[#1e35d1] transition-all"
              >
                See my work
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-3.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#ec4899] text-white font-mono text-[9px] font-bold shadow-sm whitespace-nowrap">
                  Scroll up ↑
                </span>
              </button>

              <button
                onClick={handleCopyEmail}
                data-sfx="custom"
                data-cursor="Copy email"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#c8f04a] text-[#0d0d0d] text-sm font-bold border border-black/10 shadow-[0_10px_24px_-8px_rgba(163,230,53,0.7)] hover:-translate-y-0.5 hover:bg-[#b8e635] transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Email copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Contact me
                  </>
                )}
              </button>
            </div>

            {/* Direct Contact Strip from Resume */}
            <div className="mt-8 pt-6 border-t border-dashed border-black/15 flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-semibold text-black/75">
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="Send email"
                className="inline-flex items-center gap-1.5 hover:text-[#ec4899] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#ec4899]" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="LinkedIn"
                className="inline-flex items-center gap-1.5 hover:text-[#ec4899] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#2543f5]" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GitHub"
                className="inline-flex items-center gap-1.5 hover:text-[#ec4899] transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#0d0d0d]" />
                GitHub
              </a>
            </div>

            {/* Handwritten note bottom left matching Reference Image 1 */}
            <p className="mt-7 font-hand text-xl text-[#2543f5] -rotate-2 inline-block">
              check out my work above ↑
            </p>
          </div>

          {/* RIGHT COLUMN: Interactive Draggable Tactile Desk Collage (clean 2-col grid on phones, draggable collage on sm+/lg+) */}
          <div
            ref={deskRef}
            className="lg:col-span-7 relative grid grid-cols-2 gap-3.5 items-start sm:block sm:min-h-[500px] w-full"
          >
            {/* 1. macOS mini hello.js window */}
            <div
              data-cursor="Drag me"
              className="desk-draggable col-span-1 sm:absolute sm:top-0 sm:left-[22%] w-full sm:w-[235px] bg-white rounded-xl border border-black/15 shadow-tactile sm:cursor-grab sm:active:cursor-grabbing sm:-rotate-1 z-10 overflow-hidden"
            >
              <div className="flex items-center justify-between px-3 py-1.5 bg-[#f7f7f7] border-b border-black/10">
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#fb7185]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#fbbf24]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4ade80]" />
                </div>
                <span className="font-mono text-[10px] text-black/45">hello.js</span>
              </div>
              <div className="p-3 font-mono text-[11px] leading-relaxed">
                <div className="text-[#2543f5]">console.log(&quot;Hello!&quot;)</div>
                <div className="text-black/45 mt-0.5">// Let&apos;s build something good :)</div>
              </div>
            </div>

            {/* 2. Pink Retro Terminal Card (recent highlights) */}
            <div
              data-cursor="Drag me"
              className="desk-draggable col-span-2 sm:col-span-1 order-3 sm:order-none sm:absolute sm:top-[82px] sm:left-[4%] w-full sm:w-[265px] bg-[#ffd1ea] rounded-xl border border-[#ec4899]/45 shadow-tactile sm:cursor-grab sm:active:cursor-grabbing sm:rotate-[-2deg] z-20 overflow-hidden"
            >
              <div className="flex items-center justify-between px-3 py-1.5 bg-[#fbcfe8] border-b border-[#ec4899]/25">
                <span className="font-mono text-[10px] font-bold text-[#9d174d]">
                  recent highlights
                </span>
                <span className="font-mono text-[10px] text-[#9d174d]/70">log</span>
              </div>
              <div className="p-3 font-mono text-[10px] leading-[1.6] text-[#831843]">
                <div className="font-bold text-[#be185d] mb-1">Latest updates</div>
                {GIT_LOG_LINES.map((line) => (
                  <div key={line.hash} className="truncate">
                    <span className="text-[#ec4899] font-semibold">•</span>{' '}
                    <span>{line.msg}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Mini Task Board Card with pink tape */}
            <div
              data-cursor="Drag me"
              className="desk-draggable hidden sm:block absolute top-[18px] right-[4%] w-[210px] bg-white rounded-xl border border-black/15 shadow-tactile cursor-grab active:cursor-grabbing rotate-[3.5deg] z-10 p-3"
            >
              <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-[#f472b6]/80 -rotate-2" />
              <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-black/10">
                <span className="font-sans text-[11px] font-extrabold text-[#0d0d0d]">
                  Task board
                </span>
                <span className="font-mono text-[9px] text-black/45">3 items</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[9px]">
                <div className="space-y-1">
                  <div className="font-mono font-bold text-black/50">To do</div>
                  <div className="p-1.5 rounded bg-[#fff37a] border border-black/10 leading-tight font-medium">
                    Next idea
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="font-mono font-bold text-black/50">Doing</div>
                  <div className="p-1.5 rounded bg-[#e0f2fe] border border-black/10 leading-tight font-medium">
                    Coding &amp; AI
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="font-mono font-bold text-black/50">Done</div>
                  <div className="p-1.5 rounded bg-[#dcfce7] border border-black/10 leading-tight font-medium">
                    AURAA 3D
                  </div>
                  <div className="p-1.5 rounded bg-[#fce7f3] border border-black/10 leading-tight font-medium">
                    SIH #1
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Cutout Sticker Portrait Badge with Lime Tape + "that's me!" */}
            <div
              data-cursor="Drag me"
              className="desk-draggable col-span-1 row-span-2 sm:row-span-1 order-2 sm:order-none sm:absolute sm:top-[155px] sm:right-[19%] w-full sm:w-[178px] sm:cursor-grab sm:active:cursor-grabbing sm:rotate-[-3deg] z-30"
            >
              <div className="washi-tape mx-auto -mb-2.5 w-14 h-5 bg-[#c8f04a]/90 rotate-[-4deg] relative z-20" />
              <div className="sticker-cutout rounded-2xl overflow-hidden bg-white p-1.5 border border-black/10">
                <div className="w-full h-[185px] sm:h-[205px] rounded-xl overflow-hidden bg-[#f4f4f2]">
                  <PhotoAvatar
                    photoUrl={photoUrl}
                    onUpload={onPhotoUpload}
                    showUploadHint={true}
                  />
                </div>
              </div>
              <span className="block text-right font-hand text-xl text-[#2543f5] font-bold mt-1 -rotate-2">
                that&apos;s me!
              </span>
            </div>

            {/* 5. Yellow Sticky Note: "open to new projects!" */}
            <div
              data-cursor="Drag me"
              className="desk-draggable col-span-1 order-1 sm:order-none sm:absolute sm:bottom-[52px] sm:right-0 w-full sm:w-[155px] bg-[#fff37a] border border-black/10 rounded-sm p-3.5 sm:p-4 shadow-sticky sm:cursor-grab sm:active:cursor-grabbing sm:rotate-[3deg] z-20"
            >
              <p className="font-mono text-xs font-extrabold text-[#0d0d0d] leading-snug">
                open to new
                <br />
                projects &amp;
                <br />
                internships!
              </p>
              <div className="mt-3 sm:mt-4 flex justify-end text-[#ea580c]">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>

            {/* 6. Mini Retro Monitor Widget with pink sticker */}
            <div
              data-cursor="Drag me"
              className="desk-draggable col-span-2 order-4 sm:order-none sm:absolute sm:bottom-[22px] sm:left-[12%] w-full sm:w-[205px] sm:cursor-grab sm:active:cursor-grabbing z-20"
            >
              <div className="bg-[#f4f4f5] rounded-2xl p-2.5 border-2 border-[#0d0d0d] shadow-tactile-lg">
                <div className="bg-white rounded-lg border border-black/15 p-3">
                  <div className="flex items-center justify-between text-[9px] font-mono text-black/45 mb-2">
                    <span>status</span>
                    <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="px-2 py-1 rounded bg-[#dcfce7] text-[9px] font-mono font-bold text-[#166534]">
                      ● Open to work
                    </div>
                    <div className="px-2 py-1 rounded bg-[#fce7f3] text-[9px] font-mono font-semibold text-[#9d174d]">
                      ♥ React · Node · AI
                    </div>
                  </div>
                </div>
                {/* Cute pink smiley sticker on bezel like Reference Image 1 */}
                <div className="mx-auto mt-1.5 w-6 h-6 rounded-full bg-[#f472b6] border border-[#0d0d0d]/20 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                  ✿
                </div>
              </div>
              <div className="mx-auto w-12 h-3 bg-[#d4d4d8] border-x border-black/20" />
              <div className="mx-auto w-24 h-2 rounded-full bg-[#a1a1aa]" />
            </div>

            {/* Handwritten note bottom right matching Reference Image 1 */}
            <span className="hidden sm:block absolute bottom-0 right-[8%] font-hand text-xl text-[#2543f5] -rotate-2 select-none">
              go on, drag things around!
            </span>
          </div>
        </div>

        {/* Bottom signature bar */}
        <div className="mt-14 pt-6 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-black/55 text-center sm:text-left">
            © 2026 {PROFILE.name} · Thanks for visiting
          </p>

          <button
            onClick={() => onNavigate?.('#hero')}
            data-cursor="Back to top"
            className="font-mono text-[11px] font-bold uppercase tracking-wider text-black/65 hover:text-[#ec4899] transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
