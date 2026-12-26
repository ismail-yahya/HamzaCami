'use client';

import { useEffect, useState } from 'react';
import { GeometricPatternBg } from '@/components/ui/ornaments';

/**
 * Daylight ambient backdrop adapted from owais.media's HeroBackdrop:
 * architectural grid lines, subtle Islamic geometric texture, and soft
 * pointer-tracking radial glow orbs (disabled under `prefers-reduced-motion`).
 */
export function HeroBackdrop() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) {
      return;
    }

    let animationFrameId = 0;
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 40;
      const y = (event.clientY / window.innerHeight - 0.5) * 40;

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      animationFrameId = window.requestAnimationFrame(() => {
        setMousePos({ x, y });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Architectural Grid Lines Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-45" />

      {/* Subtle Islamic Geometric Layer */}
      <GeometricPatternBg
        pattern="octagram"
        opacity={0.035}
        fade="radial"
        className="text-gold-600"
      />

      {/* Primary Ambient Glowing Orb */}
      <div
        className="absolute top-1/4 -end-10 h-[34rem] w-[34rem] rounded-full opacity-20 blur-3xl transition-transform duration-700 ease-out"
        style={{
          background:
            'radial-gradient(circle, rgba(10,22,40,0.55) 0%, rgba(201,155,59,0.35) 50%, transparent 70%)',
          transform: `translate3d(${mousePos.x * -1.2}px, ${mousePos.y * -1.2}px, 0)`,
        }}
      />

      {/* Secondary Ambient Warm Gold Orb */}
      <div
        className="animate-ornament-pulse absolute bottom-10 -start-20 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl transition-transform duration-1000 ease-out"
        style={{
          background:
            'radial-gradient(circle, rgba(221,184,97,0.85) 0%, rgba(10,22,40,0.12) 60%, transparent 80%)',
          transform: `translate3d(${mousePos.x * 0.8}px, ${mousePos.y * 0.8}px, 0)`,
        }}
      />
    </div>
  );
}
