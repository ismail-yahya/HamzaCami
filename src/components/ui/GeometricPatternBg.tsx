import { type CSSProperties, useId } from 'react';

export type GeometricPatternType =
  | 'octagram'
  | 'mashrabiya'
  | 'girih-hex'
  | 'arch-lattice';

export type PatternFade = 'none' | 'radial' | 'edges' | 'bottom';

interface GeometricPatternBgProps {
  /** Repeating Islamic geometric tile pattern. */
  pattern?: GeometricPatternType;
  /** Size of a single repeating tile in pixels. */
  tileSize?: number;
  /** Pattern opacity (0–1). Keep subtle (0.03–0.08) behind readable text. */
  opacity?: number;
  /** Optional edge-fade mask so the pattern blends seamlessly into the surface. */
  fade?: PatternFade;
  /** Text-colour classes control stroke/fill colour. */
  className?: string;
}

function getFadeMask(fade: PatternFade): CSSProperties | undefined {
  switch (fade) {
    case 'radial':
      return {
        maskImage:
          'radial-gradient(ellipse at center, black 35%, transparent 92%)',
        WebkitMaskImage:
          'radial-gradient(ellipse at center, black 35%, transparent 92%)',
      };
    case 'edges':
      return {
        maskImage:
          'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
      };
    case 'bottom':
      return {
        maskImage: 'linear-gradient(to bottom, black 25%, transparent 98%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 25%, transparent 98%)',
      };
    case 'none':
    default:
      return undefined;
  }
}

function PatternTile({ pattern }: { pattern: GeometricPatternType }) {
  switch (pattern) {
    case 'mashrabiya':
      return (
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <path d="M24 0 L48 24 L24 48 L0 24 Z" />
          <path d="M24 10 L38 24 L24 38 L10 24 Z" />
          <circle cx="24" cy="24" r="3" />
          <line x1="0" y1="0" x2="10" y2="10" />
          <line x1="48" y1="0" x2="38" y2="10" />
          <line x1="0" y1="48" x2="10" y2="38" />
          <line x1="48" y1="48" x2="38" y2="38" />
        </g>
      );
    case 'girih-hex':
      return (
        <g stroke="currentColor" strokeWidth="0.95" fill="none">
          <polygon points="24,2 43,13 43,35 24,46 5,35 5,13" />
          <polygon points="24,11 35,17.5 35,30.5 24,37 13,30.5 13,17.5" />
          <line x1="24" y1="2" x2="24" y2="11" />
          <line x1="43" y1="13" x2="35" y2="17.5" />
          <line x1="43" y1="35" x2="35" y2="30.5" />
          <line x1="24" y1="46" x2="24" y2="37" />
          <line x1="5" y1="35" x2="13" y2="30.5" />
          <line x1="5" y1="13" x2="13" y2="17.5" />
        </g>
      );
    case 'arch-lattice':
      return (
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <path d="M0 48 C0 24 12 10 24 2 C36 10 48 24 48 48" />
          <path d="M0 24 C12 24 24 14 24 0" />
          <path d="M48 24 C36 24 24 14 24 0" />
          <circle cx="24" cy="24" r="2.2" />
        </g>
      );
    case 'octagram':
    default:
      return (
        <g stroke="currentColor" strokeWidth="0.95" fill="none">
          <rect x="11" y="11" width="26" height="26" />
          <rect
            x="11"
            y="11"
            width="26"
            height="26"
            transform="rotate(45 24 24)"
          />
          <circle cx="24" cy="24" r="4.5" />
          <circle cx="0" cy="0" r="6" />
          <circle cx="48" cy="0" r="6" />
          <circle cx="0" cy="48" r="6" />
          <circle cx="48" cy="48" r="6" />
        </g>
      );
  }
}

/**
 * Subtle repeating Islamic geometric SVG background layer designed to sit
 * inside any `relative overflow-hidden` container.
 */
export function GeometricPatternBg({
  pattern = 'octagram',
  tileSize = 48,
  opacity = 0.06,
  fade = 'radial',
  className = 'text-gold-500',
}: GeometricPatternBgProps) {
  const reactId = useId();
  const patternId = `geo-pattern-${reactId.replace(/:/g, '')}`;
  const maskStyle = getFadeMask(fade);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity, ...maskStyle }}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width={tileSize}
            height={tileSize}
            patternUnits="userSpaceOnUse"
            viewBox="0 0 48 48"
          >
            <PatternTile pattern={pattern} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
