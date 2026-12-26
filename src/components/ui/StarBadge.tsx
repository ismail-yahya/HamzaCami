import type { ReactNode } from 'react';

export type StarBadgeVariant = 'filled' | 'outline' | 'double-ring';

interface StarBadgeProps {
  /** Number, icon, or initials rendered upright in the center. */
  children?: ReactNode;
  /** Number of star points (8 = Rub el Hizb, 12 = Shamsa). */
  points?: 8 | 12;
  /** Outer diameter in pixels. */
  size?: number;
  /** Visual fill/stroke treatment. */
  variant?: StarBadgeVariant;
  /** Slowly rotates only the outer star frame while keeping content upright. */
  spin?: boolean;
  /** Text-colour classes control the star colour. */
  className?: string;
  /** Classes applied to the centered content slot. */
  contentClassName?: string;
}

function StarShape({
  points,
  variant,
}: {
  points: 8 | 12;
  variant: StarBadgeVariant;
}) {
  const isFilled = variant === 'filled';
  const angles =
    points === 12 ? [0, 30, 60] : [0, 45];

  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
      {variant === 'double-ring' && (
        <circle
          cx="50"
          cy="50"
          r="46"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
      )}
      {angles.map((angle) => (
        <rect
          key={angle}
          x="21"
          y="21"
          width="58"
          height="58"
          rx="2"
          fill={isFilled ? 'currentColor' : 'none'}
          stroke={isFilled ? 'none' : 'currentColor'}
          strokeWidth={variant === 'double-ring' ? '1.8' : '2.2'}
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      {variant === 'double-ring' && (
        <circle
          cx="50"
          cy="50"
          r="27"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
      )}
    </svg>
  );
}

/**
 * 8-point (Rub el Hizb) or 12-point Islamic star badge that frames numbers,
 * icons, or short labels. Ideal for step indicators and stat highlights.
 */
export function StarBadge({
  children,
  points = 8,
  size = 48,
  variant = 'double-ring',
  spin = false,
  className = 'text-gold-500',
  contentClassName = 'text-navy-950 font-bold',
}: StarBadgeProps) {
  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          spin ? 'animate-ornament-spin-slow' : ''
        }`}
      >
        <StarShape points={points} variant={variant} />
      </div>
      {children !== undefined && (
        <span className={`relative z-10 text-sm leading-none ${contentClassName}`}>
          {children}
        </span>
      )}
    </div>
  );
}
