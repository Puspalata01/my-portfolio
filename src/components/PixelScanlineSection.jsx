import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PIXEL_CHAPTERS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

/**
 * Crisp 16x16 pixel-art sprite matrices matching Reference Video 2:
 * 1. Retro Orange Ghost (Pac-Man style)
 * 2. Red Pixel Cherries
 * 3. Glowing Potion Flask
 * 4. Pixel Red Heart
 * 5. Neon Green/Pink Retro Bot
 */
const SPRITES = {
  ghost: {
    palette: {
      K: '#0d0d0d',
      O: '#ff5200',
      W: '#ffffff',
      B: '#1d4ed8',
    },
    grid: [
      '.....KKKKKK.....',
      '...KKOOOOOOKK...',
      '..KOOOOOOOOOOK..',
      '.KOOOOOOOOOOOOK.',
      '.KOOOOOOOOOOOOK.',
      'KOOOWWWOOOWWWOKO',
      'KOOWWWWOOWWWWOKO',
      'KOOWBBWOOWBBWOKO',
      'KOOWBBWOOWBBWOKO',
      'KOOOWWWOOOWWWOKO',
      'KOOOOOOOOOOOOOOK',
      'KOOOOOOOOOOOOOOK',
      'KOOOOOOOOOOOOOOK',
      'KOOKKOOKKOOKKOOK',
      'KOK..KOKK..KOK.K',
      'K......KK......K',
    ],
  },
  cherries: {
    palette: {
      K: '#0d0d0d',
      R: '#e11d48',
      D: '#9f1239',
      H: '#fecdd3',
      G: '#16a34a',
    },
    grid: [
      '........KKKKKK..',
      '......KK....GKK.',
      '.....K....KKGGK.',
      '....K...KK..KK..',
      '....K..K........',
      '...K...K..KKKK..',
      '..K...K..KRRRRK.',
      '.KKKKK..KRRHHRRK',
      'KRRRRRK.KRRHRRRK',
      'KRRHHRRK.KRRDRRK',
      'KRRHRRRK.KRRRRDK',
      'KRRDRRRK..KDDDK.',
      'KRRRRDRK...KKK..',
      '.KDDDDK.........',
      '..KKKK..........',
      '................',
    ],
  },
  potion: {
    palette: {
      K: '#0d0d0d',
      O: '#ff4500',
      L: '#fb923c',
      W: '#f8fafc',
      G: '#cbd5e1',
    },
    grid: [
      '......K..K......',
      '....K..KK...K...',
      '.....KKKKKK.....',
      '....KWWWWWWK....',
      '.....KGGGGK.....',
      '.....KWWWWK.....',
      '.....KWWWWK.....',
      '....KWWWWWWK....',
      '...KWWLLLLWWK...',
      '..KOOOLOOOOOOK..',
      '.KOOOOLOOOOOOOK.',
      '.KOOOOOOOOOOOOK.',
      '.KOOOOLOOOOOOOK.',
      '..KOOOOOOOOOOK..',
      '...KOOOOOOOOK...',
      '....KKKKKKKK....',
    ],
  },
  heart: {
    palette: {
      K: '#0d0d0d',
      R: '#ef4444',
      D: '#b91c1c',
      H: '#fee2e2',
    },
    grid: [
      '.....K....K.....',
      '...K..K..K..K...',
      '..KKKK....KKKK..',
      '.KRRRRK..KRRRRK.',
      'KRRHHRRKKRRRRRRK',
      'KRRHRRRRRRRRRRRK',
      'KRRRRRRRRRRRRRRK',
      'KRRRRRRRRRRRRDRK',
      '.KRRRRRRRRRRDDK.',
      '..KRRRRRRRRDDK..',
      '...KRRRRRRDDK...',
      '....KRRRRDDK....',
      '.....KRRDDK.....',
      '......KDDK......',
      '.......KK.......',
      '................',
    ],
  },
  bot: {
    palette: {
      K: '#0d0d0d',
      G: '#22c55e',
      P: '#ec4899',
      D: '#15803d',
      B: '#701a75',
    },
    grid: [
      '....KKKKKKKK....',
      '..KKGGGGGGGGKK..',
      '.KGGGGGGGGGGGGK.',
      '.KGGKGGGGGGKGGK.',
      'KGGKKKGGGGKKKGGK',
      'KGGKGGGGGGGGKGGK',
      'KGGGGGGGGGGGGGGK',
      'KGGGPPGGGGPPGGGK',
      'KGGPPPPPPPPPPGGK',
      'KGGGPBBPPBBPGGGK',
      '.KGGPPPPPPPPGGK.',
      '.KGGGGPPPPGGGGK.',
      '..KKGGGGGGGGKK..',
      '..KGGK.KK.KGGK..',
      '..KDDK....KDDK..',
      '..KKKK....KKKK..',
    ],
  },
};

function renderSpriteToOffscreen(spriteKey, size) {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d');
  const sprite = SPRITES[spriteKey];
  if (!sprite || !ctx) return off;

  const rows = sprite.grid.length;
  const cols = sprite.grid[0].length;
  const cellW = Math.floor(size / cols);
  const cellH = Math.floor(size / rows);
  const offsetX = Math.floor((size - cellW * cols) / 2);
  const offsetY = Math.floor((size - cellH * rows) / 2);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = sprite.grid[r][c];
      const color = sprite.palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(offsetX + c * cellW, offsetY + r * cellH, cellW, cellH);
    }
  }
  return off;
}

/**
 * Exact replica of Reference Video 2:
 * - Pinned GSAP ScrollTrigger section
 * - Crisp square graph-paper canvas in the center
 * - Numbered editorial heading scrolling cleanly on the left (`01` .. `05`)
 * - Crisp paragraph on the right
 * - Horizontal laser scanline + sliced shutter wipe transitioning between pixel sprites!
 */
export default function PixelScanlineSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scanProgress, setScanProgress] = useState(0);
  const spritesCacheRef = useRef({});
  const stateRef = useRef({ index: 0, transition: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const SIZE = 384;
    canvas.width = SIZE;
    canvas.height = SIZE;

    // Pre-render all pixel sprites cleanly
    Object.keys(SPRITES).forEach((key) => {
      spritesCacheRef.current[key] = renderSpriteToOffscreen(key, SIZE);
    });

    const ctx = canvas.getContext('2d');

    const drawFrame = (progress) => {
      const count = PIXEL_CHAPTERS.length;
      const maxSeg = count - 1;
      const scaled = Math.max(0, Math.min(maxSeg, progress * maxSeg));
      const baseIdx = Math.min(Math.floor(scaled), maxSeg - 1);
      const frac = progress >= 1 ? 1 : scaled - baseIdx;

      const currentIdx = Math.round(scaled);
      if (stateRef.current.index !== currentIdx) {
        stateRef.current.index = currentIdx;
        setActiveIndex(currentIdx);
      }

      const fromKey = PIXEL_CHAPTERS[baseIdx].iconType;
      const toKey = PIXEL_CHAPTERS[Math.min(baseIdx + 1, count - 1)].iconType;
      const fromCanvas = spritesCacheRef.current[fromKey];
      const toCanvas = spritesCacheRef.current[toKey];

      if (!fromCanvas || !toCanvas) return;

      ctx.clearRect(0, 0, SIZE, SIZE);

      // Compute wipe Y — snappy mid-segment laser wipe like Video 2
      // Holds cleanly on each icon at start/end of each segment, then sweeps!
      let wipeFrac = 0;
      if (frac < 0.16) wipeFrac = 0;
      else if (frac > 0.84) wipeFrac = 1;
      else wipeFrac = (frac - 0.16) / 0.68;

      const wipeY = Math.round(wipeFrac * SIZE);

      // 1) Draw bottom (incoming / previous below line)
      if (wipeY > 0) {
        ctx.drawImage(toCanvas, 0, 0, SIZE, wipeY, 0, 0, SIZE, wipeY);
      }
      if (wipeY < SIZE) {
        ctx.drawImage(fromCanvas, 0, wipeY, SIZE, SIZE - wipeY, 0, wipeY, SIZE, SIZE - wipeY);
      }

      // 2) Authentic horizontal slit-slice shutter band right around the scanline (exact Video 2 look!)
      if (wipeFrac > 0.02 && wipeFrac < 0.98) {
        const bandHeight = 46;
        const sliceCount = 7;
        for (let i = 0; i < sliceCount; i++) {
          const offset = (i - Math.floor(sliceCount / 2)) * 8;
          const sy = Math.max(0, Math.min(SIZE - 6, wipeY + offset));
          const sh = i % 2 === 0 ? 4 : 3;
          const src = i % 2 === 0 ? fromCanvas : toCanvas;
          const shiftX = Math.sin(wipeFrac * Math.PI * 6 + i * 1.9) * (6 - Math.abs(i - 3));
          ctx.drawImage(src, 0, sy, SIZE, sh, shiftX, sy, SIZE, sh);
        }

        // Crisp full-width black horizontal laser scanline bar
        ctx.fillStyle = '#0d0d0d';
        ctx.fillRect(0, Math.max(0, wipeY - 1), SIZE, 2);

        // Subtle white glint slit inside band
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.fillRect(0, Math.max(0, wipeY + 3), SIZE, 2);

        // Tiny second crisp horizontal line offset below
        if (wipeY + 12 < SIZE) {
          ctx.fillStyle = 'rgba(13,13,13,0.45)';
          ctx.fillRect(0, wipeY + 12, SIZE, 1);
        }
      }

      setScanProgress(wipeFrac);
    };

    drawFrame(0);

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '+=320%',
      pin: true,
      scrub: 0.4,
      onUpdate: (self) => {
        drawFrame(self.progress);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  const current = PIXEL_CHAPTERS[activeIndex] || PIXEL_CHAPTERS[0];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full h-screen min-h-[580px] sm:min-h-[640px] bg-white border-y border-black/10 overflow-hidden flex flex-col justify-between z-20"
    >
      {/* Top editorial micro bar matching Video 2 (positioned cleanly below floating navbar) */}
      <div className="w-full border-b border-black/10 px-4 sm:px-10 pt-[68px] sm:pt-[72px] pb-2.5 sm:pb-3 flex items-center justify-between gap-2 bg-white/90">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#ec4899]" />
          <span className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-black/60">
            What I Do
          </span>
        </div>
        <div className="font-mono text-[10px] sm:text-xs font-semibold tracking-widest text-black/50 uppercase">
          {current.id} / 0{PIXEL_CHAPTERS.length} · {current.tag}
        </div>
      </div>

      {/* Full-width horizontal laser line scoped strictly inside the pinned section */}
      {scanProgress > 0.02 && scanProgress < 0.98 && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute left-0 right-0 z-30 h-[1.5px] bg-[#0d0d0d]/70"
          style={{ top: `calc(24% + ${scanProgress * 52}%)` }}
        />
      )}

      {/* Main 3-Column Brutalist Editorial Stage */}
      <div className="relative flex-1 max-w-7xl w-full mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6">

        {/* LEFT COLUMN: Numbered bold title */}
        <div className="lg:col-span-4 flex flex-col justify-center order-2 lg:order-1">
          <span className="font-mono text-xs font-bold text-black/40 mb-1.5 sm:mb-3 tracking-widest">
            {current.id}
          </span>
          <h2
            key={current.id}
            className="font-sans text-2xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.06] text-[#0d0d0d] transition-all duration-300"
          >
            {current.title}
          </h2>

          {/* Mini vertical step indicator */}
          <div className="mt-4 sm:mt-7 flex items-center gap-2">
            {PIXEL_CHAPTERS.map((ch, idx) => (
              <div
                key={ch.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-10 bg-[#0d0d0d]' : 'w-2.5 bg-black/15'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CENTER COLUMN: Fine Graph-Paper Square Frame + Pixel Scanline Canvas */}
        <div className="lg:col-span-4 flex items-center justify-center order-1 lg:order-2">
          <div className="relative w-[195px] h-[195px] sm:w-[270px] sm:h-[270px] lg:w-[356px] lg:h-[356px] bg-pixel-grid border border-black/10 flex items-center justify-center shadow-[0_24px_50px_-28px_rgba(0,0,0,0.22)]">
            {/* Corner registration crosshairs */}
            <span className="absolute -top-2 -left-2 font-mono text-[11px] text-black/30">+</span>
            <span className="absolute -top-2 -right-2 font-mono text-[11px] text-black/30">+</span>
            <span className="absolute -bottom-2 -left-2 font-mono text-[11px] text-black/30">+</span>
            <span className="absolute -bottom-2 -right-2 font-mono text-[11px] text-black/30">+</span>

            <canvas
              ref={canvasRef}
              className="w-[84%] h-[84%]"
              style={{ imageRendering: 'pixelated' }}
              data-cursor="Scroll to explore"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Editorial paragraph */}
        <div className="lg:col-span-4 flex flex-col justify-center lg:pl-8 order-3">
          <div className="border-t border-black/20 pt-4 max-w-sm">
            <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-[#0d0d0d]/75">
              {current.description}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-black/45">
              <span
                className="w-2.5 h-2.5 rounded-sm"
                style={{ backgroundColor: current.accent }}
              />
              <span>Scroll to see the next one</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom divider line + subtle chapter rail */}
      <div className="w-full border-t border-black/10 px-6 sm:px-10 py-3 flex items-center justify-between bg-white/90 font-mono text-[10px] uppercase tracking-widest text-black/45">
        <span>Scroll-controlled animation</span>
        <span className="hidden sm:inline">B.Tech CS · Driems University · CGPA 8.9</span>
        <span>Keep scrolling ↓</span>
      </div>
    </section>
  );
}
