import type { CSSProperties } from 'react';

export type CornerPlacement = 'all' | 'top' | 'diagonal';
export type CornerVariant = 'geometric' | 'floral-knot' | 'stepped';

interface CornerFiligreeProps {
  /** Which corners of the parent `relative` container receive ornaments. */
  corners?: CornerPlacement;
  /** Built-in corner ornament style. */
  variant?: CornerVariant;
  /** Width and height of each corner ornament in pixels. */
  size?: number;
  /** Optional SVG path under `/ornaments/` (drawn as top-left, then mirrored). */
  src?: string;
  /** Text-colour classes control ornament colour. */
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
    maskPosition: 'left top',
    WebkitMaskPosition: 'left top',
  };
}

function CornerSvg({ variant }: { variant: CornerVariant }) {
  switch (variant) {
    case 'floral-knot':
      return (
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="none">
          <path
            d="M2 38 V10 C2 5.6 5.6 2 10 2 H38"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M7 24 C7 14 14 7 24 7"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M7 7 C13 7 15 9 15 15 C9 15 7 13 7 7 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="15" cy="15" r="1.8" fill="currentColor" />
        </svg>
      );
    case 'stepped':
      return (
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="none">
          <path
            d="M2 38 V2 H38"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M7 30 V16 H11 V11 H16 V7 H30"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect x="6" y="6" width="4" height="4" fill="currentColor" />
        </svg>
      );
    case 'geometric':
    default:
      return (
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="none">
          <path
            d="M2 36 V2 H36"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M7 26 V7 H26"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.8"
          />
          <g transform="translate(12 12)">
            <rect
              x="-3.5"
              y="-3.5"
              width="7"
              height="7"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <rect
              x="-3.5"
              y="-3.5"
              width="7"
              height="7"
              stroke="currentColor"
              strokeWidth="0.9"
              transform="rotate(45)"
            />
          </g>
          <circle cx="36" cy="2" r="1.4" fill="currentColor" />
          <circle cx="2" cy="36" r="1.4" fill="currentColor" />
        </svg>
      );
  }
}

const CORNER_TRANSFORMS = {
  tl: { className: 'top-1.5 left-1.5', transform: undefined },
  tr: { className: 'top-1.5 right-1.5', transform: 'scaleX(-1)' },
  bl: { className: 'bottom-1.5 left-1.5', transform: 'scaleY(-1)' },
  br: { className: 'bottom-1.5 right-1.5', transform: 'scale(-1, -1)' },
} as const;

type CornerKey = keyof typeof CORNER_TRANSFORMS;

function getActiveCorners(corners: CornerPlacement): CornerKey[] {
  if (corners === 'top') return ['tl', 'tr'];
  if (corners === 'diagonal') return ['tl', 'br'];
  return ['tl', 'tr', 'bl', 'br'];
}

/**
 * Symmetrically mirrored Islamic corner ornaments positioned inside any
 * `relative` container. Balanced automatically across RTL and LTR.
 */
export function CornerFiligree({
  corners = 'all',
  variant = 'geometric',
  size = 36,
  src,
  className = 'text-gold-500/50',
}: CornerFiligreeProps) {
  const active = getActiveCorners(corners);

  return (
    <>
      {active.map((key) => {
        const { className: posClass, transform } = CORNER_TRANSFORMS[key];
        return (
          <div
            key={key}
            aria-hidden="true"
            className={`pointer-events-none absolute ${posClass} ${className}`}
            style={{ width: size, height: size, transform }}
          >
            {src ? (
              <div className="h-full w-full bg-current" style={maskStyle(src)} />
            ) : (
              <CornerSvg variant={variant} />
            )}
          </div>
        );
      })}
    </>
  );
}
