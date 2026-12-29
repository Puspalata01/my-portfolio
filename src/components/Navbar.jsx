import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Music, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { subscribeAudioState, toggleMusic, toggleSfx } from '../utils/sound';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'What I Do', href: '#process' },
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Awards', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ activePage = 'home', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [audio, setAudio] = useState({ sfxEnabled: true, musicEnabled: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    const unsub = subscribeAudioState(setAudio);
    return () => {
      window.removeEventListener('scroll', onScroll);
      unsub();
    };
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(href);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-8 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Monogram stamp */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, '#hero')}
          data-cursor="Back to top"
          className={`pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full border transition-all duration-300 ${
            scrolled
              ? 'bg-white/90 backdrop-blur-md border-black/10 shadow-tactile'
              : 'bg-white/75 backdrop-blur-sm border-black/10'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#ec4899] animate-pulse" />
          <span className="font-mono text-xs font-bold tracking-wider uppercase text-[#0d0d0d]">
            {PROFILE.initials}.DEV
          </span>
        </a>

        {/* Tactile floating nav pill */}
        <nav
          className={`pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-300 ${
            scrolled
              ? 'bg-white/90 backdrop-blur-md border-black/12 shadow-tactile'
              : 'bg-white/70 backdrop-blur-sm border-black/10'
          }`}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === '#contact' && activePage === 'contact';
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                data-cursor={`Go to ${item.label}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#0d0d0d] text-white'
                    : 'text-[#0d0d0d]/75 hover:text-[#0d0d0d] hover:bg-[#fce7f3]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Audio controls + Quick contact pill */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMusic}
            data-sfx="custom"
            data-cursor={audio.musicEnabled ? 'Pause music' : 'Play music'}
            aria-label={audio.musicEnabled ? 'Pause background music' : 'Play background music'}
            title={audio.musicEnabled ? 'Pause background music' : 'Play calm background music'}
            className={`relative w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
              audio.musicEnabled
                ? 'bg-[#fce7f3] border-[#ec4899]/50 text-[#ec4899] shadow-tactile'
                : scrolled
                ? 'bg-white/90 backdrop-blur-md border-black/10 text-black/60 hover:text-[#ec4899] shadow-tactile'
                : 'bg-white/75 backdrop-blur-sm border-black/10 text-black/60 hover:text-[#ec4899]'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            {audio.musicEnabled && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#ec4899] animate-pulse" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleSfx}
            data-sfx="custom"
            data-cursor={audio.sfxEnabled ? 'Mute sounds' : 'Enable sounds'}
            aria-label={audio.sfxEnabled ? 'Mute sound effects' : 'Turn on sound effects'}
            title={audio.sfxEnabled ? 'Mute sound effects' : 'Turn on sound effects'}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
              audio.sfxEnabled
                ? scrolled
                  ? 'bg-white/90 backdrop-blur-md border-black/10 text-[#0d0d0d] hover:text-[#ec4899] shadow-tactile'
                  : 'bg-white/75 backdrop-blur-sm border-black/10 text-[#0d0d0d] hover:text-[#ec4899]'
                : 'bg-black/[0.04] border-black/10 text-black/40 hover:text-[#0d0d0d]'
            }`}
          >
            {audio.sfxEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleClick(e, '#contact')}
            data-cursor="Contact page"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0d0d0d] text-white text-xs font-semibold hover:bg-[#ec4899] transition-colors shadow-tactile"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile/tablet menu toggle (hidden on md+ where full nav pill is visible) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden w-9 h-9 rounded-full bg-[#0d0d0d] text-white flex items-center justify-center shadow-tactile transition-colors hover:bg-[#ec4899]"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {menuOpen && (
        <div className="pointer-events-auto md:hidden mt-3 mx-auto max-w-sm rounded-2xl bg-white/95 backdrop-blur-xl border border-black/10 shadow-tactile-lg p-3">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === '#contact' && activePage === 'contact';
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0d0d0d] text-white'
                      : 'text-[#0d0d0d]/80 hover:bg-[#fce7f3] hover:text-[#0d0d0d]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => handleClick(e, '#contact')}
              className="mt-1.5 inline-flex sm:hidden items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#ec4899] text-white text-sm font-bold shadow-sm"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
