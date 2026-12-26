import type { CSSProperties } from 'react';

export type DividerMotif =
  | 'rub-el-hizb'
  | 'rosette'
  | 'crescent-star'
  | 'diamond-chain';

interface OrnamentDividerProps {
  /** Built-in Islamic geometric motif displayed at the center. */
  motif?: DividerMotif;
  /** Optional SVG path under `/ornaments/` applied as a CSS mask. */
  iconSrc?: string;
  /** Optional centered label (e.g. a section title or date). */
  label?: string;
  /** Text-colour classes control both lines and motif colour. */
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

function RubElHizbIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none">
      <rect
        x="8"
        y="8"
        width="16"
        height="16"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="8"
        y="8"
        width="16"
        height="16"
        stroke="currentColor"
        strokeWidth="1.2"
        transform="rotate(45 16 16)"
      />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
    </svg>
  );
}

function MotifGraphic({ motif }: { motif: DividerMotif }) {
  switch (motif) {
    case 'rosette': {
      const petals = Array.from({ length: 8 }, (_, i) => i * 45);
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          {petals.map((angle) => (
            <ellipse
              key={angle}
              cx="18"
              cy="9"
              rx="2.6"
              ry="5.5"
              stroke="currentColor"
              strokeWidth="1"
              transform={`rotate(${angle} 18 18)`}
            />
          ))}
          <circle cx="18" cy="18" r="3" fill="currentColor" />
        </svg>
      );
    }
    case 'crescent-star':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <path
            d="M19.5 6.5a9.5 9.5 0 1 0 5.5 16.6A8 8 0 1 1 19.5 6.5Z"
            fill="currentColor"
          />
          <polygon
            points="23.5,11 24.4,13.6 27.1,13.6 24.9,15.2 25.8,17.8 23.5,16.2 21.2,17.8 22.1,15.2 19.9,13.6 22.6,13.6"
            fill="currentColor"
          />
        </svg>
      );
    case 'diamond-chain':
      return (
        <svg viewBox="0 0 48 16" className="h-4 w-12" fill="none">
          <rect
            x="6"
            y="5.5"
            width="5"
            height="5"
            transform="rotate(45 8.5 8)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <rect
            x="20"
            y="4"
            width="8"
            height="8"
            transform="rotate(45 24 8)"
            fill="currentColor"
          />
          <rect
            x="37"
            y="5.5"
            width="5"
            height="5"
            transform="rotate(45 39.5 8)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </svg>
      );
    case 'rub-el-hizb':
    default:
      return <RubElHizbIcon />;
  }
}

/**
 * Horizontal section divider with fading hairlines flanking a centered
 * Islamic geometric motif or optional section label.
 */
export function OrnamentDivider({
  motif = 'rub-el-hizb',
  iconSrc,
  label,
  className = 'text-gold-500',
}: OrnamentDividerProps) {
  return (
    <div
      aria-hidden={label ? undefined : true}
      role={label ? 'separator' : undefined}
      className={`flex w-full items-center gap-3 ${className}`}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-current/40 to-current/70" />

      {label ? (
        <div className="flex shrink-0 items-center gap-2 text-xs font-semibold tracking-wider">
          <RubElHizbIcon className="h-3.5 w-3.5 opacity-80" />
          <span>{label}</span>
          <RubElHizbIcon className="h-3.5 w-3.5 opacity-80" />
        </div>
      ) : iconSrc ? (
        <div
          className="h-6 w-6 shrink-0 bg-current"
          style={maskStyle(iconSrc)}
        />
      ) : (
        <div className="shrink-0">
          <MotifGraphic motif={motif} />
        </div>
      )}

      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-current/40 to-current/70" />
    </div>
  );
}
