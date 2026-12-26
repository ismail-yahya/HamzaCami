export type ArchAccentVariant = 'crown' | 'dome' | 'crest';

interface ArchAccentProps {
  /** Silhouette of the decorative top ornament. */
  variant?: ArchAccentVariant;
  /** Enables a subtle pulsing radial glow behind the central peak. */
  glow?: boolean;
  /** Text-colour classes control the stroke and glow colour. */
  className?: string;
}

function ArchSvg({ variant }: { variant: ArchAccentVariant }) {
  switch (variant) {
    case 'dome':
      return (
        <svg viewBox="0 0 240 28" className="h-7 w-60 max-w-full" fill="none">
          <path
            d="M4 24 H84 C96 24 104 16 112 9 C116 5 118.5 3 120 2 C121.5 3 124 5 128 9 C136 16 144 24 156 24 H236"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="120" cy="14" r="2.2" fill="currentColor" />
          <circle cx="4" cy="24" r="1.4" fill="currentColor" />
          <circle cx="236" cy="24" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'crest':
      return (
        <svg viewBox="0 0 240 28" className="h-7 w-60 max-w-full" fill="none">
          <line
            x1="4"
            y1="14"
            x2="96"
            y2="14"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <line
            x1="144"
            y1="14"
            x2="236"
            y2="14"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <path
            d="M104 14 L120 3 L136 14 L120 25 Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect
            x="116"
            y="10"
            width="8"
            height="8"
            fill="currentColor"
            transform="rotate(45 120 14)"
          />
        </svg>
      );
    case 'crown':
    default:
      return (
        <svg viewBox="0 0 240 28" className="h-7 w-60 max-w-full" fill="none">
          <path
            d="M4 22 H92 L104 14 L120 4 L136 14 L148 22 H236"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M112 22 L120 11 L128 22"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.7"
          />
          <circle cx="120" cy="4" r="1.8" fill="currentColor" />
          <circle cx="4" cy="22" r="1.4" fill="currentColor" />
          <circle cx="236" cy="22" r="1.4" fill="currentColor" />
        </svg>
      );
  }
}

/**
 * Centered top crown/arch accent bar for featured cards (e.g. upcoming guest
 * scholar events or hero highlights) with an optional gentle ambient glow.
 */
export function ArchAccent({
  variant = 'crown',
  glow = true,
  className = 'text-gold-500',
}: ArchAccentProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex w-full items-center justify-center ${className}`}
    >
      {glow && (
        <div className="animate-ornament-pulse absolute h-6 w-28 rounded-full bg-current/25 blur-md" />
      )}
      <div className="relative">
        <ArchSvg variant={variant} />
      </div>
    </div>
  );
}
