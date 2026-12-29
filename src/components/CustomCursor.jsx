import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Code-related custom cursor:
 * - Crisp `</>` / `{ }` / `[+]` / `@()` developer reticle following pointer smoothly
 * - Live `x / y` coordinate readout + contextual `const ACTION()` pill on hover
 * - Uses `enabled` dependency so GSAP quickTo always binds AFTER refs mount!
 */
export default function CustomCursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const labelRef = useRef(null);
  const hasMovedRef = useRef(false);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [isClicking, setIsClicking] = useState(false);
  const [isHoverInteractive, setIsHoverInteractive] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [glyph, setGlyph] = useState('</>');

  // Step 1: Enable custom cursor ONLY on desktop devices with a fine mouse pointer (never on phones or tablets)
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 1024px)');
    const sync = () => {
      const allowed = mq.matches;
      setEnabled(allowed);
      if (!allowed) {
        setVisible(false);
        document.body.classList.remove('custom-cursor-active');
      }
    };
    sync();
    if (mq.addEventListener) {
      mq.addEventListener('change', sync);
      return () => mq.removeEventListener('change', sync);
    }
    mq.addListener(sync);
    return () => mq.removeListener(sync);
  }, []);

  // Step 2: Once DOM refs are mounted (`enabled === true`), bind GSAP quickTo and events
  useEffect(() => {
    if (!enabled) return;

    const outer = outerRef.current;
    const inner = innerRef.current;
    const labelEl = labelRef.current;
    if (!outer || !inner || !labelEl) return;

    document.body.classList.add('custom-cursor-active');

    const xToOuter = gsap.quickTo(outer, 'x', { duration: 0.24, ease: 'power3.out' });
    const yToOuter = gsap.quickTo(outer, 'y', { duration: 0.24, ease: 'power3.out' });
    const xToInner = gsap.quickTo(inner, 'x', { duration: 0.05, ease: 'none' });
    const yToInner = gsap.quickTo(inner, 'y', { duration: 0.05, ease: 'none' });
    const xToLabel = gsap.quickTo(labelEl, 'x', { duration: 0.18, ease: 'power3.out' });
    const yToLabel = gsap.quickTo(labelEl, 'y', { duration: 0.18, ease: 'power3.out' });

    const onMove = (e) => {
      const { clientX, clientY } = e;

      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        gsap.set(outer, { x: clientX, y: clientY });
        gsap.set(inner, { x: clientX, y: clientY });
        gsap.set(labelEl, { x: clientX + 22, y: clientY + 18 });
        setVisible(true);
      } else {
        xToOuter(clientX);
        yToOuter(clientY);
        xToInner(clientX);
        yToInner(clientY);
        xToLabel(clientX + 22);
        yToLabel(clientY + 18);
      }

      setCoords({ x: Math.round(clientX), y: Math.round(clientY) });

      const target = e.target;
      if (target && target.closest) {
        const customTarget = target.closest('[data-cursor]');
        const interactiveTarget = target.closest(
          'a, button, input, label, [role="button"], [data-cursor]'
        );

        if (customTarget) {
          const text = customTarget.getAttribute('data-cursor') || '';
          const lower = text.toLowerCase();
          setLabel(text);
          setIsHoverInteractive(true);
          if (lower.includes('drag')) setGlyph('{ }');
          else if (lower.includes('open') || lower.includes('view'))
            setGlyph('[+]');
          else if (lower.includes('copy') || lower.includes('email') || lower.includes('call'))
            setGlyph('@()');
          else if (lower.includes('swing')) setGlyph('~*~');
          else if (lower.includes('scroll')) setGlyph('↓()');
          else setGlyph('</>');
        } else if (interactiveTarget) {
          setLabel('Click');
          setIsHoverInteractive(true);
          setGlyph('( )');
        } else {
          setLabel('');
          setIsHoverInteractive(false);
          setGlyph('</>');
        }
      }
    };

    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => {
      if (hasMovedRef.current) setVisible(true);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer crisp code-bracket reticle */}
      <div
        ref={outerRef}
        style={{ opacity: visible ? 1 : 0 }}
        className="fixed top-0 left-0 z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
        aria-hidden="true"
      >
        <div
          className={`flex items-center justify-center font-mono font-extrabold rounded-full border-2 transition-all duration-150 shadow-[0_2px_10px_rgba(0,0,0,0.12)] ${
            isHoverInteractive
              ? 'w-14 h-14 bg-[#f472b6]/25 border-[#ec4899] text-[#be185d] scale-105 backdrop-blur-[2px]'
              : 'w-10 h-10 bg-white/80 border-[#0d0d0d] text-[#0d0d0d] backdrop-blur-[2px]'
          } ${isClicking ? 'scale-75 bg-[#ec4899]/35' : ''}`}
        >
          <span className="text-[11px] tracking-tighter select-none leading-none">
            {glyph}
          </span>
        </div>
      </div>

      {/* Tiny precision center dot */}
      <div
        ref={innerRef}
        style={{ opacity: visible ? 1 : 0 }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
        aria-hidden="true"
      >
        <div
          className={`w-1.5 h-1.5 rounded-full transition-colors duration-150 ${
            isHoverInteractive ? 'bg-[#ec4899]' : 'bg-[#ec4899]'
          }`}
        />
      </div>

      {/* Contextual code pill + XY coordinate readout */}
      <div
        ref={labelRef}
        style={{ opacity: visible ? 1 : 0 }}
        className="fixed top-0 left-0 z-[9998] pointer-events-none transition-opacity duration-150"
        aria-hidden="true"
      >
        {label ? (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0d0d0d] text-[#c8f04a] font-mono text-[10px] font-semibold tracking-wider shadow-lg whitespace-nowrap border border-white/15">
            {label}
          </span>
        ) : (
          <span className="inline-block px-1.5 py-0.5 rounded bg-[#0d0d0d]/85 text-[#f472b6] text-[9px] font-mono font-semibold shadow-sm whitespace-nowrap">
            x:{coords.x} y:{coords.y}
          </span>
        )}
      </div>
    </>
  );
}
