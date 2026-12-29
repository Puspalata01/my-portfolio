import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { Award, Briefcase, CheckCircle2, GripHorizontal } from 'lucide-react';
import { EXPERIENCE, SKILL_NOTES } from '../data/portfolio';
import { playDrop, playGrab } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger, Draggable);

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const notesBoardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-sheet',
        { y: 40, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: '.exp-grid',
            start: 'top 92%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.skill-sticky',
        { y: 28, scale: 0.94, opacity: 0.92 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'back.out(1.2)',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: notesBoardRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );

      // Make sticky notes draggable on tablet/desktop only so mobile touch scrolling stays effortless!
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        Draggable.create('.skill-sticky', {
          bounds: notesBoardRef.current,
          inertia: false,
          onPress() {
            playGrab();
            gsap.to(this.target, {
              scale: 1.05,
              zIndex: 40,
              boxShadow: '0 24px 36px -12px rgba(0,0,0,0.26)',
              duration: 0.18,
            });
          },
          onRelease() {
            playDrop();
            gsap.to(this.target, {
              scale: 1,
              zIndex: 10,
              boxShadow: '0 14px 20px -10px rgba(15,23,42,0.22)',
              duration: 0.25,
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-24">
        {/* Experience Timeline Panels */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="relative bg-white/95 backdrop-blur-sm border border-black/10 rounded-2xl px-6 py-5 shadow-tactile inline-block">
              <div className="washi-tape absolute -top-3.5 right-6 w-20 h-5 bg-[#c8f04a]/85 rotate-3" />
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#ec4899] mb-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Work Experience</span>
              </div>
              <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0d0d0d]">
                Hands-on <span className="font-serif italic font-normal text-[#2543f5]">experience</span>
              </h2>
            </div>

            <span className="font-hand text-2xl text-[#0d0d0d]/75 -rotate-2">
              freelance work &amp; internship ↓
            </span>
          </div>

          <div className="exp-grid grid grid-cols-1 md:grid-cols-2 gap-8">
            {EXPERIENCE.map((exp) => (
              <article
                key={exp.id}
                style={{ transform: `rotate(${exp.rotate})` }}
                className="exp-sheet relative bg-white rounded-2xl border border-black/12 p-6 sm:p-8 shadow-tactile-lg hover:!rotate-0 transition-transform duration-300"
              >
                {/* Layered backing card */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-2xl border border-black/10 translate-x-2.5 translate-y-2.5"
                  style={{ backgroundColor: exp.noteColor }}
                />

                {/* Top Washi Tape Strip */}
                <div
                  className="washi-tape mx-auto -mt-10 mb-5 w-24 h-6"
                  style={{ backgroundColor: exp.tapeColor }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider bg-black text-[#c8f04a]">
                    {exp.type}
                  </span>
                  <span className="font-mono text-xs font-semibold text-black/55">
                    {exp.period}
                  </span>
                </div>

                <h3 className="font-sans text-2xl font-extrabold text-[#0d0d0d] tracking-tight">
                  {exp.role}
                </h3>
                <p className="font-serif italic text-lg text-[#ec4899] mb-5">
                  {exp.company}
                </p>

                <ul className="space-y-3 mb-6">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-black/75">
                      <CheckCircle2 className="w-4 h-4 text-[#0d0d0d] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-dashed border-black/15">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-[#f6f5f2] border border-black/8 font-mono text-[10px] font-semibold text-black/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {exp.hasCertificate && (
                  <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f7fee7] border border-[#84cc16]/40 font-mono text-[11px] font-bold text-[#3f6212]">
                    <Award className="w-4 h-4" />
                    <span>{exp.certificateNote}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Interactive Draggable Sticky Notes Skills Board */}
        <div className="relative bg-dot-paper rounded-3xl border border-black/12 p-6 sm:p-10 shadow-tactile-lg overflow-hidden">
          <div className="washi-tape absolute -top-2.5 left-12 w-28 h-6 bg-[#f472b6]/75 -rotate-3" />
          <div className="washi-tape absolute -top-2.5 right-14 w-24 h-6 bg-[#c8f04a]/85 rotate-2" />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-black/50">
                Skills &amp; Tools
              </span>
              <h3 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0d0d0d] mt-1">
                What I <span className="font-serif italic font-normal text-[#ec4899]">work with</span>
              </h3>
            </div>
            <div className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 font-mono text-[11px] font-semibold text-black/60 shadow-sm">
              <GripHorizontal className="w-4 h-4 text-[#ec4899]" />
              <span>Drag the notes around!</span>
            </div>
          </div>

          <div
            ref={notesBoardRef}
            className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[280px] py-2"
          >
            {SKILL_NOTES.map((note) => (
              <div
                key={note.id}
                data-cursor="Drag note"
                style={{
                  backgroundColor: note.color,
                  transform: `rotate(${note.rotate})`,
                }}
                className="skill-sticky relative rounded-sm p-5 border border-black/10 shadow-sticky cursor-grab active:cursor-grabbing select-none"
              >
                {/* Thumbtack dot */}
                <div className="w-3.5 h-3.5 rounded-full bg-[#ec4899] border-2 border-white shadow-sm mx-auto -mt-7 mb-3" />

                <h4 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#0d0d0d] border-b border-black/15 pb-2 mb-3">
                  {note.title}
                </h4>

                <div className="flex flex-wrap gap-1.5">
                  {note.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md bg-white/75 border border-black/10 text-xs font-semibold text-[#0d0d0d]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
