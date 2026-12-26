import type { CSSProperties } from 'react';

export type RosetteVariant = 'shamsa-12' | 'shamsa-16' | 'khatam-layered';
export type RosetteAnimation = 'none' | 'spin' | 'pulse';

interface RosetteMedallionProps {
  /** Built-in Islamic sunburst/khatam rosette pattern. */
  variant?: RosetteVariant;
  /** Width and height in pixels. */
  size?: number;
  /** Optional gentle ambient animation (stops under `prefers-reduced-motion`). */
  animate?: RosetteAnimation;
  /** Optional SVG path under `/ornaments/` applied as a CSS mask. */
  src?: string;
  /** Text-colour classes control the rosette colour. */
  className?: string;
}

function maskStyle(src: string): CSSProperties {
  const url = `url('${src}')`;
  return {
    maskImage: url,
    WebkitMaskImage: url,
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
  };
}

function ShamsaSvg({ rays }: { rays: 12 | 16 }) {
  const step = 360 / rays;
  const angles = Array.from({ length: rays }, (_, i) => i * step);

  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
      <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="0.7" />
      <circle
        cx="100"
        cy="100"
        r="86"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeDasharray="2 3"
      />
      {angles.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 100 100)`}>
          <path
            d="M100 14 L108 46 L100 62 L92 46 Z"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="100" cy="24" r="1.4" fill="currentColor" />
        </g>
      ))}
      <circle cx="100" cy="100" r="34" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="100" cy="100" r="14" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="100" cy="100" r="4" fill="currentColor" />
    </svg>
  );
}

function KhatamLayeredSvg() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
      <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="0.7" />
      {[0, 30, 60].map((angle) => (
        <rect
          key={angle}
          x="36"
          y="36"
          width="128"
          height="128"
          stroke="currentColor"
          strokeWidth="0.85"
          transform={`rotate(${angle} 100 100)`}
        />
      ))}
      {[0, 45].map((angle) => (
        <rect
          key={`inner-${angle}`}
          x="60"
          y="60"
          width="80"
          height="80"
          stroke="currentColor"
          strokeWidth="1"
          transform={`rotate(${angle} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="24" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="100" cy="100" r="5" fill="currentColor" />
    </svg>
  );
}

const ANIMATION_CLASS: Record<RosetteAnimation, string> = {
  none: '',
  spin: 'animate-ornament-spin-slow',
  pulse: 'animate-ornament-pulse',
};

/**
 * Standalone Islamic Shamsa (sunburst) or layered Khatam medallion for hero
 * watermarks, footer seals, or empty-state accents.
 */
export function RosetteMedallion({
  variant = 'shamsa-12',
  size = 160,
  animate = 'none',
  src,
  className = 'text-gold-500/30',
}: RosetteMedallionProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none shrink-0 ${ANIMATION_CLASS[animate]} ${className}`}
      style={{ width: size, height: size }}
    >
      {src ? (
        <div className="h-full w-full bg-current" style={maskStyle(src)} />
      ) : variant === 'khatam-layered' ? (
        <KhatamLayeredSvg />
      ) : (
        <ShamsaSvg rays={variant === 'shamsa-16' ? 16 : 12} />
      )}
    </div>
  );
}
