import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import butterflyVideo from '../assets/butterfly.mp4';

/**
 * Strips the cream linen background & faint pale wallpaper echoes from each frame
 * of the real uploaded butterfly.mp4 video, keeping only the crisp coral butterfly.
 */
export function keyButterflyFrame(video, workCtx, workW, workH) {
  if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
    return false;
  }

  const sx = Math.floor(video.videoWidth * 0.045);
  const sw = Math.floor(video.videoWidth * 0.955);
  workCtx.drawImage(video, sx, 0, sw, video.videoHeight, 0, 0, workW, workH);

  const frame = workCtx.getImageData(0, 0, workW, workH);
  const d = frame.data;

  const low = 66;
  const high = 98;
  const invRange = 1 / (high - low);

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];

    const lum = (r + g + b) * 0.3333;
    const score = (r - b) * 0.75 + (r - g) * 0.45 + (255 - lum) * 0.35;

    if (score <= low) {
      d[i + 3] = 0;
    } else if (score < high) {
      const a = (score - low) * invRange;
      d[i + 3] = Math.round(a * a * 255);
      d[i] = Math.min(255, Math.round(r * 0.98 + 4));
      d[i + 1] = Math.max(0, Math.round(g * 0.92));
      d[i + 2] = Math.max(0, Math.round(b * 0.88));
    } else {
      d[i + 3] = 255;
    }
  }

  workCtx.putImageData(frame, 0, 0);
  return true;
}

/**
 * Interactive resting butterfly using the EXACT real butterfly.mp4 video
 * (with background completely removed — zero cartoon SVG replacement!):
 *
 * State 1 – Idle:
 *   - Rests strictly in place (zero translation or drifting).
 *   - Plays the real butterfly video gently in place at calm speed.
 *
 * State 2 – Touch / Fly:
 *   - Triggered ONLY when the user interacts (hover / touch / click).
 *   - Speeds up wing flapping immediately, lifts off from its resting spot,
 *     flies gently upward and away along a curved path, and fades smoothly out.
 */
export default function InteractiveButterfly({
  className = '',
  size = 148,
  facing = 'left', // 'left' | 'right'
  flyDirection = { x: 260, y: -280 },
  restingAngle = -8,
  startOffsetSec = 0,
}) {
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const hasFlownRef = useRef(false);
  const [state, setState] = useState('idle'); // 'idle' | 'flying' | 'gone'

  useEffect(() => {
    if (state === 'gone') return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    video.muted = true;
    video.playbackRate = state === 'flying' ? 2.5 : 0.72;

    const handleLoaded = () => {
      if (startOffsetSec > 0 && video.duration > startOffsetSec) {
        try {
          video.currentTime = startOffsetSec;
        } catch {
          // ignore seek error before ready
        }
      }
      video.play().catch(() => {});
    };

    if (video.readyState >= 1) {
      handleLoaded();
    } else {
      video.addEventListener('loadedmetadata', handleLoaded, { once: true });
      video.play().catch(() => {});
    }

    const WORK = 240;
    const workCanvas = document.createElement('canvas');
    workCanvas.width = WORK;
    workCanvas.height = WORK;
    const workCtx = workCanvas.getContext('2d', { willReadFrequently: true });

    let rafId = 0;
    const draw = () => {
      if (keyButterflyFrame(video, workCtx, WORK, WORK)) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(workCanvas, 0, 0, WORK, WORK, 0, 0, canvas.width, canvas.height);
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', handleLoaded);
    };
  }, [state, startOffsetSec]);

  // STATE 2: Triggered ONLY when user touches / hovers / clicks
  const triggerFly = () => {
    if (hasFlownRef.current || state !== 'idle') return;
    hasFlownRef.current = true;
    setState('flying');

    const root = rootRef.current;
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 2.5;
    }
    if (!root) return;

    const { x: flyX, y: flyY } = flyDirection;

    const tl = gsap.timeline({
      onComplete: () => setState('gone'),
    });

    tl.to(root, {
      // Quick lift-off from resting spot
      x: flyX * 0.1,
      y: -30,
      rotation: facing === 'right' ? -16 : 16,
      scale: 1.08,
      duration: 0.28,
      ease: 'power2.out',
    })
      .to(root, {
        // Gentle curved upward glide away from user
        x: flyX * 0.52,
        y: flyY * 0.5,
        rotation: facing === 'right' ? -6 : 6,
        scale: 0.96,
        duration: 1.0,
        ease: 'sine.inOut',
      })
      .to(root, {
        // Continue flying away & smoothly fade out of view
        x: flyX,
        y: flyY,
        rotation: facing === 'right' ? -14 : 14,
        scale: 0.72,
        opacity: 0,
        duration: 1.35,
        ease: 'power1.in',
      });
  };

  if (state === 'gone') return null;

  const flipX = facing === 'left' ? -1 : 1;

  return (
    <div
      ref={rootRef}
      onClick={triggerFly}
      onPointerEnter={triggerFly}
      onTouchStart={triggerFly}
      role="button"
      tabIndex={0}
      aria-label="Interactive resting butterfly — touch or hover to watch it fly away"
      data-cursor="Touch me"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerFly();
        }
      }}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `rotate(${restingAngle}deg)`,
        transformOrigin: 'center center',
      }}
      className={`select-none cursor-pointer focus:outline-none ${className}`}
    >
      {/* Hidden source video for this interactive butterfly instance */}
      <video
        ref={videoRef}
        src={butterflyVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-px h-px opacity-[0.001]"
      />

      <canvas
        ref={canvasRef}
        width={240}
        height={240}
        aria-hidden="true"
        className="w-full h-full pointer-events-none"
        style={{
          transform: `scaleX(${flipX})`,
          filter: 'drop-shadow(0 12px 20px rgba(165, 52, 30, 0.22))',
        }}
      />
    </div>
  );
}
