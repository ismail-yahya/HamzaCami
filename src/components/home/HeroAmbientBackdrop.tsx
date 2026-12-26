'use client';

import { useEffect, useState } from 'react';

/**
 * Architectural ambient backdrop inspired by owais.media's HeroBackdrop:
 * subtle grid overlay + mouse-tracking soft radial glow orbs in Hamza Mosque's
 * gold and navy palette. Respects `prefers-reduced-motion`.
 */
export function HeroAmbientBackdrop() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    let animationFrameId = 0;
    const handleMouseMove = (event: MouseEvent): void => {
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
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Architectural Grid Lines Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,22,40,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,22,40,0.06)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Primary Ambient Gold Orb */}
      <div
        className="absolute top-1/4 -end-16 h-[32rem] w-[32rem] rounded-full opacity-35 blur-3xl transition-transform duration-700 ease-out"
        style={{
          background:
            'radial-gradient(circle, rgba(201,155,59,0.5) 0%, rgba(221,184,97,0.18) 50%, transparent 72%)',
          transform: `translate3d(${mousePos.x * -1.1}px, ${mousePos.y * -1.1}px, 0)`,
        }}
      />

      {/* Secondary Ambient Navy Orb */}
      <div
        className="animate-ornament-pulse absolute bottom-8 -start-24 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl transition-transform duration-1000 ease-out"
        style={{
          background:
            'radial-gradient(circle, rgba(15,33,61,0.32) 0%, rgba(201,155,59,0.14) 58%, transparent 78%)',
          transform: `translate3d(${mousePos.x * 0.8}px, ${mousePos.y * 0.8}px, 0)`,
        }}
      />
    </div>
  );
}
