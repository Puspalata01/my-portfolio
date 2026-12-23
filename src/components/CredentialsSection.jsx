import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  BadgeCheck,
  GraduationCap,
  ShieldCheck,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, LEADERSHIP, PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function CredentialsSection() {
  const sectionRef = useRef(null);
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cred-card',
        { y: 36, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="credentials"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="relative bg-white/95 backdrop-blur-sm border border-black/10 rounded-2xl px-6 py-5 shadow-tactile inline-block">
            <div className="washi-tape absolute -top-3.5 left-6 w-20 h-5 bg-[#f472b6]/70 -rotate-3" />
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#ec4899] mb-1.5">
              <BadgeCheck className="w-3.5 h-3.5" />
              <span>Academic · Wins · Certificates</span>
            </div>
            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0d0d0d]">
              Proof of <span className="font-serif italic font-normal text-[#ec4899]">craft</span>
            </h2>
          </div>

          <p className="font-hand text-2xl text-black/70 rotate-1">
            stamped, verified &amp; earned in the arena ✨
          </p>
        </div>

        {/* Top Row: Education Transcript Sheet + Leadership Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Education Transcript Layered Card */}
          <div className="cred-card lg:col-span-7 relative bg-white rounded-2xl border border-black/12 p-6 sm:p-8 shadow-tactile-lg -rotate-[0.6deg] hover:rotate-0 transition-transform">
            <div className="washi-tape absolute -top-3 right-10 w-24 h-5 bg-[#c8f04a]/85 rotate-2" />
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#fce7f3] border border-[#f472b6]/40 flex items-center justify-center text-[#ec4899]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-black/45">
                    Education · {PROFILE.education.period}
                  </span>
                  <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#0d0d0d]">
                    {PROFILE.education.degree}
                  </h3>
                </div>
              </div>
              <div className="shrink-0 text-right px-3 py-1.5 rounded-xl bg-[#fff37a] border border-black/10 shadow-sm rotate-2">
                <div className="font-mono text-[9px] font-bold uppercase text-black/50">
                  CGPA
                </div>
                <div className="font-sans text-lg font-extrabold text-[#0d0d0d] leading-none">
                  {PROFILE.education.cgpa}
                </div>
              </div>
            </div>

            <p className="font-serif italic text-lg text-black/65 mb-4">
              {PROFILE.education.school}
            </p>

            <div className="pt-4 border-t border-dashed border-black/15">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/45 mb-2.5">
                Relevant Coursework
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.education.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1 rounded-lg bg-[#f6f5f2] border border-black/8 text-xs font-semibold text-[#0d0d0d]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Leadership Badge Card */}
          <div className="cred-card lg:col-span-5 relative bg-[#0d0d0d] text-white rounded-2xl border border-black/20 p-6 sm:p-8 shadow-tactile-lg rotate-[0.8deg] hover:rotate-0 transition-transform flex flex-col justify-between overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-[#ec4899]/25 blur-2xl"
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c8f04a] text-[#0d0d0d] font-mono text-[10px] font-bold uppercase tracking-wider">
                  <Users className="w-3.5 h-3.5" />
                  Leadership
                </span>
                <span className="font-mono text-[10px] text-white/50">SIH · LEAD</span>
              </div>

              <h3 className="font-sans text-2xl font-extrabold tracking-tight">
                {LEADERSHIP.role}
              </h3>
              <p className="font-serif italic text-xl text-[#f472b6] mt-0.5 mb-4">
                {LEADERSHIP.org}
              </p>
              <p className="text-sm leading-relaxed text-white/75">
                {LEADERSHIP.detail}
              </p>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-white/15 font-mono text-[10px] uppercase tracking-widest text-white/50 flex items-center justify-between">
              <span>{LEADERSHIP.subtitle}</span>
              <span className="text-[#c8f04a]">● Active</span>
            </div>
          </div>
        </div>

        {/* Middle Row: Hackathon Wins (Trophy Sticky Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {ACHIEVEMENTS.map((ach, idx) => (
            <div
              key={ach.id}
              style={{
                backgroundColor: ach.color,
                transform: `rotate(${idx === 0 ? -1.2 : 1.1}deg)`,
              }}
              className="cred-card relative rounded-2xl border border-black/12 p-6 sm:p-7 shadow-sticky hover:!rotate-0 transition-transform"
            >
              <div className="washi-tape absolute -top-3 left-8 w-20 h-5 bg-white/70 rotate-1" />
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-black/10 font-mono text-xs font-extrabold text-[#0d0d0d] shadow-sm">
                  <Trophy className="w-3.5 h-3.5 text-[#ec4899]" />
                  <span>{ach.award}</span>
                </div>
                <span className="font-mono text-xs font-bold text-black/60">
                  {ach.date}
                </span>
              </div>

              <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#0d0d0d] tracking-tight">
                {ach.title}
              </h3>
              <p className="font-serif italic text-base text-black/70 mb-2">
                {ach.subtitle}
              </p>
              <p className="text-sm leading-relaxed text-black/75">
                {ach.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Row: Certifications Folder Rack */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#0d0d0d] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#ec4899]" />
              <span>Verified Certifications</span>
            </h3>
            <span className="font-mono text-[11px] uppercase tracking-widest text-black/45">
              Click to inspect certificate slip
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert, i) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveCert(cert)}
                data-cursor="INSPECT_CERT()"
                style={{
                  backgroundColor: cert.bg,
                  transform: `rotate(${i === 0 ? -0.9 : i === 1 ? 0.8 : -0.5}deg)`,
                }}
                className="cred-card text-left relative rounded-2xl border border-black/12 p-5 shadow-tactile hover:!rotate-0 hover:-translate-y-1.5 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold text-white uppercase tracking-wider"
                    style={{ backgroundColor: cert.accent }}
                  >
                    {cert.tag}
                  </span>
                  <Award className="w-5 h-5 text-black/40 group-hover:text-[#ec4899] transition-colors" />
                </div>

                <h4 className="font-sans text-base font-extrabold text-[#0d0d0d] leading-snug mb-1">
                  {cert.title}
                </h4>
                <p className="font-serif italic text-sm text-black/60 mb-4">
                  Issued by {cert.issuer}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-dashed border-black/15 font-mono text-[10px] text-black/50">
                  <span>{cert.serial}</span>
                  <span className="font-bold text-[#0d0d0d] group-hover:text-[#ec4899]">
                    View →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Slip Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[9000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveCert(null)}
          data-lenis-prevent
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-graph-paper rounded-2xl border-2 border-[#0d0d0d] p-6 sm:p-8 shadow-2xl"
          >
            <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#f472b6]/80 -rotate-1" />
            <button
              onClick={() => setActiveCert(null)}
              data-cursor="CLOSE()"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 hover:bg-[#ec4899] hover:text-white flex items-center justify-center transition-colors"
              aria-label="Close certificate preview"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="border-2 border-dashed border-black/20 rounded-xl bg-white p-6 text-center">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-widest text-white mb-4"
                style={{ backgroundColor: activeCert.accent }}
              >
                <BadgeCheck className="w-3.5 h-3.5" />
                Verified Credential
              </span>

              <h3 className="font-serif italic text-3xl text-[#0d0d0d] leading-tight mb-2">
                {activeCert.title}
              </h3>
              <p className="font-mono text-xs uppercase tracking-widest text-black/50 mb-5">
                Awarded to {PROFILE.name} · {activeCert.issuer}
              </p>

              <p className="text-sm leading-relaxed text-black/75 mb-6">
                {activeCert.summary}
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#fff37a] border border-black/10 font-mono text-[10px] font-bold text-[#0d0d0d]">
                <span>REF: {activeCert.serial}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
