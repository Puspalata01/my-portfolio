import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-page flowing pastel-to-hot-pink ribbon stroke inspired by Video 1.
 * Draws smoothly across the page behind sections as the user scrolls down,
 * creating soft curves, depth loops, and dynamic motion tied to GSAP ScrollTrigger.
 */
export default function PinkRibbonScroll() {
  const wrapperRef = useRef(null);
  const pathMainRef = useRef(null);
  const pathGlowRef = useRef(null);
  const pathHighlightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const paths = [pathMainRef.current, pathGlowRef.current, pathHighlightRef.current].filter(
        Boolean
      );

      paths.forEach((p) => {
        const length = p.getTotalLength();
        gsap.set(p, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.15,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  // Graceful continuous S-curves weaving across the entire portfolio height
  const ribbonD =
    'M 760 80 C 1220 260, 1280 620, 740 820 C 180 1030, 80 1320, 620 1540 C 1180 1760, 1340 2120, 760 2380 C 220 2620, 140 2960, 700 3180 C 1280 3410, 1260 3780, 680 4040 C 160 4280, 120 4620, 680 4860 C 1180 5080, 1180 5460, 620 5720';

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Ambient scroll-driven pink wash glow blobs that stay soft & editorial */}
      <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-pink-200/20 blur-3xl" />
      <div className="absolute bottom-0 -left-28 w-[420px] h-[420px] rounded-full bg-pink-300/15 blur-3xl" />

      {/* Continuous vector ribbon scaled to cover scroll height via absolute wrapper */}
    </div>
  );
}

/**
 * Page-flow SVG pink ribbon placed inside the main scrollable document
 * so it physically weaves behind Projects, Experience, Credentials & into the Footer folder!
 */
export function PagePinkRibbon() {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const mainRef = useRef(null);
  const sheenRef = useRef(null);
  const tipRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const main = mainRef.current;
      const glow = glowRef.current;
      const sheen = sheenRef.current;
      if (!main || !glow || !sheen) return;

      const total = main.getTotalLength();

      [main, glow, sheen].forEach((p) => {
        gsap.set(p, {
          strokeDasharray: total,
          strokeDashoffset: total,
        });
      });

      gsap.to([glow, main, sheen], {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 88%',
          scrub: 0.9,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const d =
    'M 720 40 C 1290 190, 1340 520, 740 720 C 110 930, 80 1240, 690 1480 C 1320 1720, 1320 2060, 720 2320 C 140 2570, 90 2940, 700 3220 C 1280 3490, 1280 3880, 720 4160 C 200 4420, 180 4720, 520 4920';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 5000"
        preserveAspectRatio="none"
        className="w-full h-full opacity-90"
      >
        <defs>
          <linearGradient id="pinkRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbcfe8" />
            <stop offset="28%" stopColor="#f472b6" />
            <stop offset="56%" stopColor="#ec4899" />
            <stop offset="82%" stopColor="#f9a8d4" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
          <linearGradient id="pinkGlowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fce7f3" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#f9a8d4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.4" />
          </linearGradient>
          <filter id="ribbonSoftBlur" x="-10%" y="-5%" width="120%" height="110%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        {/* Soft ambient shadow ribbon */}
        <path
          ref={glowRef}
          d={d}
          fill="none"
          stroke="url(#pinkGlowGrad)"
          strokeWidth="150"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#ribbonSoftBlur)"
        />

        {/* Main 3D-like thick pink ribbon stroke */}
        <path
          ref={mainRef}
          d={d}
          fill="none"
          stroke="url(#pinkRibbonGrad)"
          strokeWidth="76"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.72"
        />

        {/* Specular highlight stripe inside the ribbon for tactile volume */}
        <path
          ref={sheenRef}
          d={d}
          fill="none"
          stroke="#ffffff"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.48"
        />
      </svg>
    </div>
  );
}
