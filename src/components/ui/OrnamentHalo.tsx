import type { CSSProperties, ReactNode } from 'react';

interface OrnamentHaloProps {
  /** Total diameter of the halo in pixels (the rings fill this box). */
  size: number;
  /** Content placed in the center (avatar, image, icon). Optional for purely decorative use. */
  children?: ReactNode;
  /**
   * Optional path to a single-colour SVG inside `/public/ornaments/`
   * (e.g. one downloaded from svgfind's Islamic Geometric Ornament collection).
   * It is applied as a CSS mask, so it inherits the current text colour.
   * When omitted, the built-in geometric rosette is used.
   */
  outerSrc?: string;
  innerSrc?: string;
  /** Inner ring diameter as a fraction of `size` (0–1). */
  innerScale?: number;
  /** Text-colour classes control the ornament colour, e.g. `text-gold-500/60`. */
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

/** Ring of small 8-point stars (khatam) with thin guide circles. */
function StarRing() {
  const stars = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
      <circle cx="100" cy="100" r="97" stroke="currentColor" strokeWidth="0.6" />
      <circle
        cx="100"
        cy="100"
        r="83"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeDasharray="1.5 4"
      />
      {stars.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 100 100) translate(100 10)`}>
          <rect x="-3.5" y="-3.5" width="7" height="7" fill="currentColor" />
          <rect
            x="-3.5"
            y="-3.5"
            width="7"
            height="7"
            fill="currentColor"
            transform="rotate(45)"
          />
        </g>
      ))}
    </svg>
  );
}

/** Large outlined 8-point star (two interlaced squares) inside a circle. */
function KhatamRing() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
      <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="0.8" />
      <rect
        x="32"
        y="32"
        width="136"
        height="136"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <rect
        x="32"
        y="32"
        width="136"
        height="136"
        stroke="currentColor"
        strokeWidth="0.8"
        transform="rotate(45 100 100)"
      />
    </svg>
  );
}

/**
 * Decorative Islamic-geometric halo: two ornament rings slowly rotating in
 * opposite directions behind centered content. Purely decorative (aria-hidden)
 * and motion stops automatically under `prefers-reduced-motion`.
 */
export function OrnamentHalo({
  size,
  children,
  outerSrc,
  innerSrc,
  innerScale = 0.78,
  className = 'text-gold-500/60',
}: OrnamentHaloProps) {
  const innerSize = Math.round(size * innerScale);

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <div
        aria-hidden="true"
        className="animate-ornament-spin pointer-events-none absolute inset-0"
      >
        {outerSrc ? (
          <div className="h-full w-full bg-current" style={maskStyle(outerSrc)} />
        ) : (
          <StarRing />
        )}
      </div>

      <div
        aria-hidden="true"
        className="animate-ornament-spin-reverse pointer-events-none absolute"
        style={{ width: innerSize, height: innerSize }}
      >
        {innerSrc ? (
          <div className="h-full w-full bg-current" style={maskStyle(innerSrc)} />
        ) : (
          <KhatamRing />
        )}
      </div>

      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}
