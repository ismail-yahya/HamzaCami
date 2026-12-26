import { type ReactNode, useId } from 'react';

export type MihrabVariant = 'pointed' | 'ottoman' | 'horseshoe';

interface MihrabFrameProps {
  /** Content clipped inside the Islamic arch silhouette (image, card, etc.). */
  children: ReactNode;
  /** Arch silhouette style. Defaults to `pointed`. */
  variant?: MihrabVariant;
  /** Renders a secondary hairline arch border inset inside the main arch. */
  showInnerBorder?: boolean;
  /** Classes applied to the outer container (set width/height or aspect ratio here). */
  className?: string;
  /** Text-colour classes controlling the arch border colour. */
  accentClassName?: string;
}

/** Normalized [0..1] arch path for `<clipPath clipPathUnits="objectBoundingBox">`. */
const CLIP_PATHS: Record<MihrabVariant, string> = {
  pointed:
    'M 0,1 L 0,0.42 C 0,0.20 0.24,0.08 0.5,0 C 0.76,0.08 1,0.20 1,0.42 L 1,1 Z',
  ottoman:
    'M 0,1 L 0,0.48 C 0,0.34 0.14,0.24 0.30,0.16 C 0.41,0.11 0.46,0.05 0.5,0 C 0.54,0.05 0.59,0.11 0.70,0.16 C 0.86,0.24 1,0.34 1,0.48 L 1,1 Z',
  horseshoe:
    'M 0.08,1 L 0.08,0.52 C -0.02,0.34 0.06,0.12 0.30,0.04 C 0.40,0.01 0.46,0.005 0.5,0 C 0.54,0.005 0.60,0.01 0.70,0.04 C 0.94,0.12 1.02,0.34 0.92,0.52 L 0.92,1 Z',
};

/** Matching border paths in a 100×120 viewBox for crisp non-distorting strokes. */
const BORDER_PATHS: Record<MihrabVariant, string> = {
  pointed:
    'M 1,119 L 1,50 C 1,24 24.5,10 50,1 C 75.5,10 99,24 99,50 L 99,119 Z',
  ottoman:
    'M 1,119 L 1,57 C 1,40.5 14.5,28.5 30,19 C 41,13 46,6 50,1 C 54,6 59,13 70,19 C 85.5,28.5 99,40.5 99,57 L 99,119 Z',
  horseshoe:
    'M 9,119 L 9,62 C -1,41 6.5,14.5 30,5 C 40,1.5 46,1 50,1 C 54,1 60,1.5 70,5 C 93.5,14.5 101,41 91,62 L 91,119 Z',
};

/**
 * Wraps any image or panel inside an Islamic/Ottoman Mihrab arch silhouette
 * with optional double hairline borders in `currentColor`.
 */
export function MihrabFrame({
  children,
  variant = 'pointed',
  showInnerBorder = true,
  className = '',
  accentClassName = 'text-gold-500/70',
}: MihrabFrameProps) {
  const reactId = useId();
  const clipId = `mihrab-clip-${reactId.replace(/:/g, '')}`;
  const borderPath = BORDER_PATHS[variant];

  return (
    <div className={`relative ${className}`}>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        width="0"
        height="0"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={CLIP_PATHS[variant]} />
          </clipPath>
        </defs>
      </svg>

      <div
        className="relative h-full w-full overflow-hidden"
        style={{ clipPath: `url(#${clipId})` }}
      >
        {children}
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 100 120"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-0 h-full w-full ${accentClassName}`}
        fill="none"
      >
        <path
          d={borderPath}
          stroke="currentColor"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        {showInnerBorder && (
          <path
            d={borderPath}
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.65"
            transform="translate(50 60) scale(0.92 0.94) translate(-50 -60)"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  );
}
