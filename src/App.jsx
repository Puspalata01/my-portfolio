import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PixelScanlineSection from './components/PixelScanlineSection';
import { PagePinkRibbon } from './components/PinkRibbonScroll';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CredentialsSection from './components/CredentialsSection';
import ContactPage from './components/ContactSection';
import EndToEndFooter from './components/EndToEndFooter';
import { PROFILE } from './data/portfolio';
import {
  playClick,
  playHover,
  stopAmbientMusic,
  unlockAudio,
} from './utils/sound';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [photoUrl, setPhotoUrl] = useState(PROFILE.photoUrl);
  const [activePage, setActivePage] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#contact'
      ? 'contact'
      : 'home'
  );
  const lenisRef = useRef(null);
  const pendingScrollRef = useRef(null);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#contact') {
        setActivePage('contact');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    // Initialize one clean Lenis smooth-scroll instance across BOTH Home & Contact pages
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
      autoResize: true,
    });
    lenisRef.current = lenis;

    // Reset smoothly to top when changing pages
    lenis.scrollTo(0, { immediate: true });

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger & Lenis synced when images/fonts finish loading or viewport resizes
    const ro = new ResizeObserver(() => {
      lenis.resize();
      if (activePage === 'home') {
        ScrollTrigger.refresh();
      }
    });
    ro.observe(document.body);

    const refreshTimer = setTimeout(() => {
      lenis.resize();
      if (activePage === 'home') {
        ScrollTrigger.refresh();
        if (pendingScrollRef.current) {
          const target = pendingScrollRef.current;
          pendingScrollRef.current = null;
          const el = document.querySelector(target);
          if (el) {
            lenis.scrollTo(el, { offset: 0, duration: 1.0 });
          }
        }
      }
    }, 200);

    return () => {
      clearTimeout(refreshTimer);
      ro.disconnect();
      lenis.off('scroll', onScroll);
      lenisRef.current = null;
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [activePage]);

  useEffect(() => {
    // Unlock Web Audio cleanly on first user gesture & add subtle global UI foley
    const handleFirstGesture = () => {
      unlockAudio();
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    let lastHoverTarget = null;
    const INTERACTIVE_SEL = 'a, button, [role="button"]';
    const handlePointerOver = (e) => {
      const target = e.target.closest?.(INTERACTIVE_SEL);
      if (!target || target === lastHoverTarget) return;
      lastHoverTarget = target;
      if (target.dataset.sfx === 'none') return;
      playHover();
    };
    const handlePointerOut = (e) => {
      if (!e.relatedTarget || !lastHoverTarget?.contains?.(e.relatedTarget)) {
        lastHoverTarget = null;
      }
    };
    const handleGlobalClick = (e) => {
      const target = e.target.closest?.(INTERACTIVE_SEL);
      if (!target) return;
      if (target.dataset.sfx === 'custom' || target.dataset.sfx === 'none') return;
      playClick();
    };
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.addEventListener('pointerout', handlePointerOut, { passive: true });
    document.addEventListener('click', handleGlobalClick, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
      document.removeEventListener('click', handleGlobalClick);
      stopAmbientMusic();
    };
  }, []);

  const handleNavigate = useCallback(
    (selector) => {
      if (selector === '#contact') {
        if (window.location.hash !== '#contact') {
          window.history.pushState(null, '', '#contact');
        }
        setActivePage('contact');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (activePage !== 'home') {
        pendingScrollRef.current = selector === '#hero' ? null : selector;
        if (window.location.hash === '#contact') {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
        setActivePage('home');
        return;
      }

      const el = document.querySelector(selector);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: 0, duration: 1.3 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activePage]
  );

  return (
    <div className="relative min-h-screen bg-white text-[#0d0d0d] paper-grain">
      {/* Code-themed Custom Cursor */}
      <CustomCursor />

      {/* Minimal Tactile Floating Navbar */}
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      {activePage === 'contact' ? (
        <ContactPage onBack={() => handleNavigate('#hero')} />
      ) : (
        <main className="relative">
          {/* 1. Landing Hero — Animated Swinging ID Card + Side Monochrome Lilies */}
          <HeroSection
            photoUrl={photoUrl}
            onPhotoUpload={setPhotoUrl}
            onNavigate={handleNavigate}
          />

          {/* 2. Exact Pixel Scanline / Slice-Wipe Section (Reference Video 2) */}
          <PixelScanlineSection />

          {/* 3. Layered Tactile Body wrapped with Scrolling Pink Ribbon (Reference Video 1) */}
          <div className="relative bg-white overflow-x-clip">
            {/* Continuous Pink Brush Ribbon drawing as you scroll down */}
            <PagePinkRibbon />

            {/* Stacked Folder Cards Projects Showcase */}
            <ProjectsSection />

            {/* Layered Experience Timeline + Draggable Skills Sticky Notes */}
            <ExperienceSection />

            {/* Education, SIH & HackFest Wins, Leadership & Verified Certificates */}
            <CredentialsSection />
          </div>

          {/* 4. Footer Section — kept completely separate from Contact page */}
          <EndToEndFooter
            photoUrl={photoUrl}
            onPhotoUpload={setPhotoUrl}
            onNavigate={handleNavigate}
          />
        </main>
      )}
    </div>
  );
}
