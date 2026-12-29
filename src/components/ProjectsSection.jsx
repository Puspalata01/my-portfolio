import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  ExternalLink,
  FolderOpen,
  Github,
  Layers,
  Paperclip,
  X,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { playFolderOpen, playTabSwitch } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-folder-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 52, opacity: 0.92, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            delay: i * 0.08,
            ease: 'power3.out',
            clearProps: 'opacity,scale',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openCaseStudy = (project) => {
    playFolderOpen();
    setSelectedProject(project);
    setActiveTab('overview');
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-24 lg:py-32 px-4 sm:px-8 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        {/* Layered Section Header Sheet */}
        <div className="relative mb-16 sm:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="relative inline-block">
            {/* Background tilted highlighter tape */}
            <div className="washi-tape absolute -top-4 -left-3 w-24 h-6 bg-[#f472b6]/70 -rotate-6 z-10" />
            <div className="relative bg-white/95 backdrop-blur-sm border border-black/10 rounded-2xl px-6 py-5 shadow-tactile">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#ec4899] mb-2">
                <FolderOpen className="w-3.5 h-3.5" />
                <span>My Projects</span>
              </div>
              <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0d0d0d] leading-[1.02]">
                Projects{' '}
                <span className="font-serif italic font-normal text-[#ec4899]">organized</span>{' '}
                in folders
              </h2>
            </div>
          </div>

          {/* Playful Sticky Note Header Annotation */}
          <div
            data-scroll
            data-scroll-speed="0.08"
            className="self-start md:self-auto bg-[#fff37a] border border-black/10 rounded-sm px-5 py-3.5 max-w-[260px] shadow-sticky rotate-2 hover:rotate-0 transition-transform duration-300"
          >
            <div className="washi-tape mx-auto -mt-6 mb-2 w-14 h-4 bg-[#f472b6]/65 -rotate-2" />
            <p className="font-hand text-xl leading-snug text-[#0d0d0d]">
              Click any folder to see what I built and how it works →
            </p>
          </div>
        </div>

        {/* Stacked Tactile Folder Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => openCaseStudy(project)}
              data-cursor="Open project"
              style={{
                transform: `rotate(${idx === 0 ? -1.4 : idx === 1 ? 1.1 : -0.9}deg)`,
              }}
              className="project-folder-card group relative cursor-pointer transition-all duration-300 sm:hover:!rotate-0 hover:-translate-y-2 sm:hover:-translate-y-3"
            >
              {/* Back Folder Layer + Index Tab */}
              <div
                className="relative rounded-t-xl rounded-b-2xl border border-black/15 shadow-tactile-lg pt-10 px-3 pb-3 transition-shadow duration-300 group-hover:shadow-[0_32px_60px_-20px_rgba(0,0,0,0.28)]"
                style={{ backgroundColor: project.folderColor }}
              >
                {/* Raised Folder Index Tab */}
                <div
                  className="absolute -top-6 left-4 px-4 py-1.5 rounded-t-xl border border-b-0 border-black/15 font-mono text-[10px] font-bold tracking-widest uppercase text-white flex items-center gap-2 shadow-sm"
                  style={{ backgroundColor: project.tabColor }}
                >
                  <span>{project.folderNo}</span>
                  <span className="opacity-70">·</span>
                  <span>{project.tabLabel}</span>
                </div>

                {/* Paperclip Accent */}
                <div className="absolute -top-3 right-6 text-black/50 rotate-12 group-hover:rotate-6 transition-transform">
                  <Paperclip className="w-6 h-6" strokeWidth={2.2} />
                </div>

                {/* Stacked Peeking Sheet #2 (angled subtly inside folder) */}
                <div
                  aria-hidden="true"
                  className="absolute top-3 left-5 right-5 h-20 rounded-xl bg-white/80 border border-black/10 shadow-sm transition-transform duration-300 -rotate-2 group-hover:-translate-y-5 group-hover:-rotate-3"
                >
                  <div className="p-2.5 flex items-center justify-between">
                    <span className="font-mono text-[9px] text-black/35 uppercase">
                      project_notes
                    </span>
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: project.sheetAccent }}
                    />
                  </div>
                </div>

                {/* Stacked Peeking Sheet #1 (grid card) */}
                <div
                  aria-hidden="true"
                  className="absolute top-5 left-4 right-4 h-20 rounded-xl bg-graph-paper border border-black/10 shadow-sm transition-transform duration-300 rotate-1 group-hover:-translate-y-3 group-hover:rotate-2"
                />

                {/* Main Front Tactile Card Panel */}
                <div className="relative z-10 bg-white rounded-xl border border-black/12 p-5 shadow-tactile flex flex-col min-h-[340px]">
                  {/* Top Badge Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border border-black/10"
                      style={{ backgroundColor: project.folderColor }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: project.sheetAccent }}
                      />
                      {project.badge}
                    </span>
                    <span className="font-mono text-[10px] text-black/45">
                      {project.period}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-sans text-2xl font-extrabold tracking-tight text-[#0d0d0d] group-hover:text-[#ec4899] transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-serif italic text-base text-black/60 mb-3">
                    {project.subtitle}
                  </p>

                  <p className="text-sm leading-relaxed text-black/70 mb-5 flex-1">
                    {project.summary}
                  </p>

                  {/* Mini Metric Chips */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-4">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg bg-[#f9f8f5] border border-black/8 px-2 py-2 text-center"
                      >
                        <div className="font-mono text-xs font-bold text-[#0d0d0d] truncate">
                          {m.value}
                        </div>
                        <div className="font-mono text-[8px] uppercase tracking-wider text-black/45 truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills (preview) */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-dashed border-black/15">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-black/[0.04] font-mono text-[10px] font-medium text-black/70"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-2 py-0.5 rounded-md bg-[#fce7f3] font-mono text-[10px] font-bold text-[#ec4899]">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Bottom open affordance */}
                  <div className="mt-4 flex items-center justify-between text-xs font-bold text-[#0d0d0d]">
                    <span className="inline-flex items-center gap-1.5 group-hover:text-[#ec4899] transition-colors">
                      <Layers className="w-3.5 h-3.5" />
                      View project details
                    </span>
                    <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-[#ec4899] group-hover:rotate-45 transition-all">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Corner Sticky Note Sticker attached to Folder */}
                <div
                  className="hidden sm:block absolute -bottom-4 -right-2 z-20 px-3 py-1.5 rounded-sm border border-black/10 shadow-sticky font-hand text-base font-bold text-[#0d0d0d] rotate-[-4deg] group-hover:rotate-2 transition-transform"
                  style={{ backgroundColor: project.stickyColor }}
                >
                  {project.stickyText}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Layered Case Study Modal Drawer */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[9000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
          data-lenis-prevent
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-black/15 shadow-2xl p-3 sm:p-4"
            style={{ backgroundColor: selectedProject.folderColor }}
          >
            {/* Washi Tape on modal corner */}
            <div className="washi-tape absolute top-2 left-10 w-24 h-5 bg-white/75 -rotate-6 z-20 pointer-events-none" />

            <div className="relative bg-white rounded-xl border border-black/12 p-5 sm:p-8 shadow-tactile">
              {/* Top Bar */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-dashed border-black/15">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase text-white"
                      style={{ backgroundColor: selectedProject.tabColor }}
                    >
                      {selectedProject.folderNo} · {selectedProject.tabLabel}
                    </span>
                    <span className="font-mono text-xs text-black/50">
                      {selectedProject.period}
                    </span>
                  </div>
                  <h3 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0d0d0d]">
                    {selectedProject.title}
                  </h3>
                  <p className="font-serif italic text-lg text-black/60">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  data-cursor="Close"
                  className="w-9 h-9 rounded-full bg-black/5 hover:bg-[#ec4899] hover:text-white flex items-center justify-center transition-colors shrink-0"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Layered File Sheet Tabs */}
              <div className="flex flex-wrap items-center gap-2 mt-5 mb-6">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'architecture', label: 'How it works' },
                  { id: 'stack', label: 'Tools used' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      playTabSwitch();
                      setActiveTab(tab.id);
                    }}
                    data-sfx="custom"
                    data-cursor="Switch tab"
                    className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#0d0d0d] text-[#c8f04a] border-[#0d0d0d] shadow-sm -translate-y-0.5'
                        : 'bg-[#f8f7f4] text-black/65 border-black/10 hover:bg-[#fce7f3]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content Panel */}
              <div className="min-h-[200px] rounded-xl bg-dot-paper border border-black/10 p-5">
                {activeTab === 'overview' && (
                  <div className="space-y-4">
                    <p className="text-sm sm:text-base leading-relaxed text-black/80">
                      {selectedProject.summary}
                    </p>
                    <ul className="space-y-2.5 pt-2">
                      {selectedProject.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-black/80"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: selectedProject.sheetAccent }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === 'architecture' && (
                  <div className="space-y-3">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-black/45 mb-2">
                      How the pieces fit together
                    </p>
                    {selectedProject.architecture.map((line, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-black/10 shadow-sm"
                      >
                        <span
                          className="w-7 h-7 rounded-lg font-mono text-xs font-bold text-white flex items-center justify-center shrink-0"
                          style={{ backgroundColor: selectedProject.sheetAccent }}
                        >
                          0{i + 1}
                        </span>
                        <span className="font-mono text-xs sm:text-sm text-[#0d0d0d]">
                          {line}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'stack' && (
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-black/45 mb-3">
                      Tools &amp; technologies
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-lg bg-white border border-black/12 font-mono text-xs font-semibold text-[#0d0d0d] shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                      {selectedProject.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-white border border-black/10 p-3 text-center"
                        >
                          <div
                            className="font-sans text-lg sm:text-xl font-extrabold"
                            style={{ color: selectedProject.sheetAccent }}
                          >
                            {m.value}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-black/45">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="Open live site"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2543f5] text-white text-xs font-bold hover:bg-[#ec4899] transition-colors shadow-tactile"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Visit live site
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="View code"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0d0d0d] text-white text-xs font-bold hover:bg-[#ec4899] transition-colors shadow-tactile"
                    >
                      <Github className="w-3.5 h-3.5" />
                      View on GitHub
                    </a>
                  )}
                </div>

                <span
                  className="px-3 py-1 rounded-sm font-hand text-lg text-[#0d0d0d] border border-black/10 rotate-1"
                  style={{ backgroundColor: selectedProject.stickyColor }}
                >
                  {selectedProject.stickyText}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
