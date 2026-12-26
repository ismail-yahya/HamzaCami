import { useId } from 'react';

export type BorderBandVariant = 'braid' | 'diamonds' | 'arches' | 'stars';

interface GeometricBorderBandProps {
  /** Repeating horizontal frieze motif. */
  variant?: BorderBandVariant;
  /** Height of the band in pixels. */
  height?: number;
  /** Text-colour classes control the frieze colour. */
  className?: string;
}

function BandTile({ variant }: { variant: BorderBandVariant }) {
  switch (variant) {
    case 'braid':
      return (
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <path d="M0 12 Q8 2 16 12 T32 12" />
          <path d="M0 4 Q8 14 16 4 T32 4" />
          <line x1="0" y1="1" x2="32" y2="1" strokeOpacity="0.4" />
          <line x1="0" y1="15" x2="32" y2="15" strokeOpacity="0.4" />
        </g>
      );
    case 'arches':
      return (
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <path d="M0 15 V9 C0 4 8 2 16 2 C24 2 32 4 32 9 V15" />
          <circle cx="16" cy="9" r="1.6" fill="currentColor" />
          <line x1="0" y1="15" x2="32" y2="15" strokeOpacity="0.5" />
        </g>
      );
    case 'stars':
      return (
        <g stroke="currentColor" strokeWidth="0.9" fill="none">
          <line x1="0" y1="1" x2="32" y2="1" strokeOpacity="0.4" />
          <line x1="0" y1="15" x2="32" y2="15" strokeOpacity="0.4" />
          <rect x="12.5" y="4.5" width="7" height="7" />
          <rect
            x="12.5"
            y="4.5"
            width="7"
            height="7"
            transform="rotate(45 16 8)"
          />
          <circle cx="16" cy="8" r="1.2" fill="currentColor" />
        </g>
      );
    case 'diamonds':
    default:
      return (
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <line x1="0" y1="1" x2="32" y2="1" strokeOpacity="0.45" />
          <line x1="0" y1="15" x2="32" y2="15" strokeOpacity="0.45" />
          <path d="M0 8 L16 3 L32 8 L16 13 Z" />
          <circle cx="16" cy="8" r="1.5" fill="currentColor" />
        </g>
      );
  }
}

/**
 * Full-width repeating horizontal Islamic geometric frieze band for framing
 * hero sections, footers, or legal trust bars.
 */
export function GeometricBorderBand({
  variant = 'diamonds',
  height = 16,
  className = 'text-gold-500/50',
}: GeometricBorderBandProps) {
  const reactId = useId();
  const patternId = `geo-band-${reactId.replace(/:/g, '')}`;
  const tileWidth = height * 2;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden ${className}`}
      style={{ height }}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width={tileWidth}
            height={height}
            patternUnits="userSpaceOnUse"
            viewBox="0 0 32 16"
          >
            <BandTile variant={variant} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
