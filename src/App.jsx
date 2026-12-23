import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import LocomotiveScroll from 'locomotive-scroll';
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
  const lenisRef = useRef(null);

  useEffect(() => {
    // 1. Initialize Lenis for silky-smooth inertia scrolling synced to GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // 2. Initialize Locomotive Scroll (v5 powers data-scroll / data-scroll-speed parallax attributes)
    let loco = null;
    try {
      loco = new LocomotiveScroll({
        autoStart: false, // Lenis drives RAF cleanly above so there's zero double-scroll conflict
        lenisOptions: {
          wrapper: window,
          content: document.documentElement,
        },
      });
    } catch {
      // Safe fallback if Locomotive initializes in headless/strict environment
    }

    // Refresh ScrollTrigger after fonts & images paint
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 300);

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
      clearTimeout(refreshTimer);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
      document.removeEventListener('click', handleGlobalClick);
      stopAmbientMusic();
      gsap.ticker.remove(raf);
      lenis.destroy();
      if (loco && typeof loco.destroy === 'function') {
        try {
          loco.destroy();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const handleNavigate = useCallback((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.3 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-white text-[#0d0d0d] paper-grain">
      {/* Code-themed Custom Cursor */}
      <CustomCursor />

      {/* Minimal Tactile Floating Navbar */}
      <Navbar onNavigate={handleNavigate} />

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

        {/* 4. Last Footer Section — "I build software, end to end." (Reference Image 1) */}
        <EndToEndFooter
          photoUrl={photoUrl}
          onPhotoUpload={setPhotoUrl}
          onNavigate={handleNavigate}
        />
      </main>
    </div>
  );
}
