import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Sparkles } from 'lucide-react';
import lilyLeft from '../assets/lily-left.jpg';
import { PROFILE } from '../data/portfolio';
import PhotoAvatar from './PhotoAvatar';
import { playSwing } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero Section faithfully inspired by Reference Image 2:
 * - Pure white editorial background
 * - Side monochrome charcoal lily artwork flanking LEFT and RIGHT edges as-is (mix-blend-multiply)
 * - Hanging animated ID card on a vertical lanyard ribbon with metal clasp & pendulum swing physics
 * - Interactive mouse-reactive tilt & gentle click-to-swing impulse
 * - Bold stacked typography: "This / is / my" on left + giant "PORT / FO / LIO" on right
 */
export default function HeroSection({ photoUrl, onPhotoUpload, onNavigate }) {
  const sectionRef = useRef(null);
  const pendulumWrapRef = useRef(null);
  const pendulumRef = useRef(null);
  const cardRef = useRef(null);
  const textRightRef = useRef(null);
  const textLeftRef = useRef(null);
  const lilyLRef = useRef(null);
  const lilyRRef = useRef(null);
  const swingTweenRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance choreography (uses inner pendulumRef so it NEVER conflicts with scroll parallax)
      gsap.fromTo(
        pendulumRef.current,
        { y: -110, rotation: -12, opacity: 0 },
        {
          y: 0,
          rotation: 0,
          opacity: 1,
          duration: 1.35,
          ease: 'elastic.out(1, 0.45)',
        }
      );

      gsap.fromTo(
        [textLeftRef.current, textRightRef.current],
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          delay: 0.18,
          ease: 'power3.out',
          clearProps: 'y,opacity',
        }
      );

      // Side lilies: entrance uses `x` & `opacity` only; scroll uses `y` & `rotation` only — zero conflict
      gsap.fromTo(
        lilyLRef.current,
        { x: -60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.05, delay: 0.1, ease: 'power3.out' }
      );

      gsap.fromTo(
        lilyRRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.05, delay: 0.15, ease: 'power3.out' }
      );

      // Continuous subtle pendulum idle sway
      swingTweenRef.current = gsap.to(pendulumRef.current, {
        rotation: 3.4,
        duration: 2.9,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        transformOrigin: 'top center',
        delay: 1.25,
      });

      // Scroll parallax on lilies (y + rotation only)
      gsap.fromTo(
        lilyLRef.current,
        { y: 0, rotation: 0 },
        {
          y: -85,
          rotation: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        lilyRRef.current,
        { y: 0, rotation: 0 },
        {
          y: -85,
          rotation: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Scroll parallax on OUTER pendulum wrapper: strictly 0 at scrollTop = 0, gentle lift as you scroll away
      gsap.fromTo(
        pendulumWrapRef.current,
        { y: 0 },
        {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse hover 3D tilt + swing impulse
  const handleCardMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 18,
      rotateX: -y * 14,
      transformPerspective: 800,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleCardLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  const triggerSwing = () => {
    if (!pendulumRef.current) return;
    playSwing();
    swingTweenRef.current?.pause();
    gsap
      .timeline({
        onComplete: () => swingTweenRef.current?.resume(),
      })
      .to(pendulumRef.current, {
        rotation: 13,
        duration: 0.28,
        ease: 'power2.out',
        transformOrigin: 'top center',
      })
      .to(pendulumRef.current, {
        rotation: -10,
        duration: 0.42,
        ease: 'sine.inOut',
      })
      .to(pendulumRef.current, {
        rotation: 6,
        duration: 0.4,
        ease: 'sine.inOut',
      })
      .to(pendulumRef.current, {
        rotation: -3,
        duration: 0.38,
        ease: 'sine.inOut',
      })
      .to(pendulumRef.current, {
        rotation: 2.8,
        duration: 0.35,
        ease: 'sine.inOut',
      });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-white overflow-hidden flex flex-col justify-between pt-20 pb-8"
    >
      {/* Left Side Monochrome Charcoal Lily (inner div holds vertical centering so GSAP y never overrides it) */}
      <div
        ref={lilyLRef}
        data-scroll
        data-scroll-speed="-0.15"
        aria-hidden="true"
        className="pointer-events-none select-none absolute -left-16 sm:-left-12 lg:-left-6 top-1/2 w-[160px] sm:w-[290px] lg:w-[490px] z-10"
      >
        <img
          src={lilyLeft}
          alt=""
          className="w-full h-auto -translate-y-1/2 mix-blend-multiply contrast-125 brightness-105 opacity-35 sm:opacity-65 lg:opacity-95"
        />
      </div>

      {/* Right Side Monochrome Charcoal Lily (exact same size & mirrored symmetry as left) */}
      <div
        ref={lilyRRef}
        data-scroll
        data-scroll-speed="-0.15"
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-16 sm:-right-12 lg:-right-6 top-1/2 w-[160px] sm:w-[290px] lg:w-[490px] z-10"
      >
        <img
          src={lilyLeft}
          alt=""
          className="w-full h-auto -translate-y-1/2 mix-blend-multiply contrast-125 brightness-105 opacity-35 sm:opacity-65 lg:opacity-95 -scale-x-100"
        />
      </div>

      {/* Center Stage: Hanging ID Card + Stacked Typography */}
      <div className="relative z-20 flex-1 flex items-center justify-center px-4 sm:px-8">
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-6 md:gap-5 -mt-2 sm:-mt-6 lg:-mt-8">
          {/* Left tiny stacked words: "This / is / my" */}
          <div
            ref={textLeftRef}
            className="order-2 md:order-1 flex md:flex-col items-baseline md:items-end gap-2 md:gap-0 self-center md:self-end md:pb-8 select-none"
          >
            <span className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-[0.88] tracking-tight text-[#0d0d0d]">
              This
            </span>
            <span className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-[0.88] tracking-tight text-[#0d0d0d]">
              is
            </span>
            <span className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-[0.88] tracking-tight text-[#0d0d0d]">
              my
            </span>
          </div>

          {/* Center Animated Hanging ID Card on Lanyard */}
          <div
            ref={pendulumWrapRef}
            className="order-1 md:order-2 relative flex flex-col items-center mt-4 sm:mt-6"
          >
            <div
              ref={pendulumRef}
              onClick={triggerSwing}
              data-sfx="custom"
              data-cursor="Swing card"
              style={{ transformOrigin: 'top center' }}
              className="flex flex-col items-center cursor-pointer select-none"
            >
              {/* Woven Lanyard Ribbon extending past top edge on every viewport height */}
              <div className="relative w-8 sm:w-9 h-[380px] sm:h-[420px] -mt-[380px] sm:-mt-[420px] bg-gradient-to-r from-[#e9e8e4] via-[#f7f6f3] to-[#dedcd7] border-x border-black/10 shadow-sm flex items-end justify-center pb-1">
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, #000 0px, #000 1px, transparent 1px, transparent 4px)',
                  }}
                />
                <span className="relative -rotate-90 mb-20 font-mono text-[8px] font-bold tracking-[0.28em] text-black/35 uppercase whitespace-nowrap">
                  PORTFOLIO · 2026
                </span>
              </div>

              {/* Metallic Clasp Hardware */}
              <div className="relative z-20 -mt-1 flex flex-col items-center">
                <div className="w-6 h-3 rounded-t-sm bg-gradient-to-b from-[#d4d4d8] via-[#f4f4f5] to-[#71717a] border border-black/25 shadow-sm" />
                <div className="w-2.5 h-3 -mt-0.5 rounded-sm bg-gradient-to-b from-[#52525b] to-[#a1a1aa] border border-black/25" />
                <svg
                  width="30"
                  height="26"
                  viewBox="0 0 30 26"
                  className="-mt-1 drop-shadow-sm"
                  aria-hidden="true"
                >
                  <path
                    d="M15 2 C9 2, 6 8, 6 13 C6 19, 10 23, 15 23 C20 23, 24 19, 24 13 C24 8, 21 2, 15 2 Z"
                    fill="none"
                    stroke="#3f3f46"
                    strokeWidth="3.2"
                  />
                  <path
                    d="M15 3 C10.5 3, 8 8, 8 13 C8 18, 11 21, 15 21"
                    fill="none"
                    stroke="#e4e4e7"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              {/* Translucent Plastic Badge Holder + Inner ID Card */}
              <div
                ref={cardRef}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className="relative -mt-3 w-[235px] sm:w-[265px] rounded-[18px] p-2.5 bg-gradient-to-br from-white/95 via-[#f4f4f2]/90 to-[#e7e5e0]/95 border border-black/15 shadow-[0_26px_45px_-16px_rgba(0,0,0,0.28),0_2px_6px_rgba(0,0,0,0.08)]"
              >
                {/* Plastic holder top clip tab */}
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-t-lg bg-[#ecebe7] border border-b-0 border-black/15 flex items-center justify-center">
                  <div className="w-6 h-1.5 rounded-full bg-white border border-black/20" />
                </div>

                {/* Inner Printed ID Card */}
                <div className="relative bg-white rounded-[12px] p-4 border border-black/10 overflow-hidden">
                  {/* Top Header: "Creative / license" matching Reference Image 2 */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-serif italic text-[30px] leading-[0.82] font-bold tracking-tight text-[#0d0d0d]">
                        Creative
                      </p>
                      <p className="font-serif text-[20px] leading-[0.95] text-[#0d0d0d] mt-0.5 flex items-center gap-1.5">
                        license
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ec4899]" />
                      </p>
                    </div>
                    <span className="font-mono text-[8px] font-semibold uppercase tracking-widest px-1.5 py-0.5 rounded bg-black text-[#c8f04a]">
                      ID·01
                    </span>
                  </div>

                  {/* Monochrome Portrait Frame */}
                  <div className="relative mx-auto w-[108px] sm:w-[116px] h-[126px] sm:h-[134px] rounded-md overflow-hidden border border-black/10 mb-3 bg-[#f5f5f3]">
                    <PhotoAvatar
                      photoUrl={photoUrl}
                      onUpload={onPhotoUpload}
                      showUploadHint={true}
                    />
                  </div>

                  {/* ID Card Metadata Lines from Puspalata's Resume */}
                  <div className="space-y-1.5 text-[10px] font-sans border-t border-black/10 pt-2.5">
                    <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-black/15 pb-1">
                      <span className="text-black/45 font-mono text-[8px] uppercase">Name:</span>
                      <span className="font-bold text-[#0d0d0d] truncate">{PROFILE.name}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-black/15 pb-1">
                      <span className="text-black/45 font-mono text-[8px] uppercase">City:</span>
                      <span className="font-semibold text-[#0d0d0d] truncate">
                        Bhubaneswar, IN
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-black/15 pb-1">
                      <span className="text-black/45 font-mono text-[8px] uppercase">Focus:</span>
                      <span className="font-semibold text-[#ec4899] truncate">
                        Web &amp; AI
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-0.5">
                      <span className="text-black/45 font-mono text-[8px] uppercase">CGPA:</span>
                      <span className="font-mono text-[9px] font-bold bg-[#fff37a] px-1.5 py-0.5 rounded-sm">
                        8.9 / 10
                      </span>
                    </div>
                  </div>
                </div>

                {/* Plastic sleeve specular glare overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[18px] id-sleeve-sheen"
                />
              </div>

              {/* Tiny hint pill under card */}
              <div className="mt-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/85 border border-black/10 text-[9px] font-mono text-black/50">
                <Sparkles className="w-2.5 h-2.5 text-[#ec4899]" />
                tap card to swing
              </div>
            </div>
          </div>

          {/* Right giant condensed typography: PORT / FO / LIO */}
          <div
            ref={textRightRef}
            className="order-3 select-none flex md:flex-col items-center md:items-start text-[#0d0d0d] font-display uppercase tracking-[-0.03em] leading-[0.83]"
          >
            <span className="text-[46px] sm:text-[74px] lg:text-[116px]">PORT</span>
            <span className="text-[46px] sm:text-[74px] lg:text-[116px]">FO</span>
            <span className="text-[46px] sm:text-[74px] lg:text-[116px] relative">
              LIO
              <span className="hidden md:inline-block w-3 h-3 rounded-full bg-[#ec4899] ml-1.5 mb-2 align-baseline" />
            </span>
          </div>
        </div>
      </div>

      {/* Bottom editorial bar matching Reference Image 2 */}
      <div className="relative z-20 max-w-6xl w-full mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <span className="font-mono text-[11px] tracking-wide text-black/60">
          {PROFILE.location} · B.Tech CS ’28
        </span>

        <p className="text-center font-serif italic text-sm sm:text-base text-black/75 max-w-xs leading-snug">
          “{PROFILE.portfolioNote}”
          <span className="block not-italic font-sans text-[10px] font-semibold tracking-wider uppercase text-black/45 mt-0.5">
            — {PROFILE.name}
          </span>
        </p>

        <button
          onClick={() => onNavigate?.('#process')}
          data-cursor="Scroll down"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-black/70 hover:text-[#ec4899] transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
