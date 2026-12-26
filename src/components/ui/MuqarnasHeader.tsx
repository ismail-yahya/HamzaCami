import { useId } from 'react';

interface MuqarnasHeaderProps {
  /** Edge placement inside a `relative` banner or card. */
  position?: 'top' | 'bottom';
  /** Height of the frieze in pixels. */
  height?: number;
  /** Text-colour classes control the stepped-niche colour. */
  className?: string;
}

/**
 * Minimalist geometric Muqarnas (stepped-niche) frieze along the top or
 * bottom edge of dark navy banners. Flips vertically when `position="bottom"`.
 */
export function MuqarnasHeader({
  position = 'top',
  height = 24,
  className = 'text-gold-400/30',
}: MuqarnasHeaderProps) {
  const reactId = useId();
  const patternId = `muqarnas-${reactId.replace(/:/g, '')}`;
  const tileWidth = height * 2;
  const edgeClass = position === 'bottom' ? 'bottom-0' : 'top-0';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 ${edgeClass} w-full overflow-hidden ${className}`}
      style={{
        height,
        transform: position === 'bottom' ? 'scaleY(-1)' : undefined,
      }}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width={tileWidth}
            height={height}
            patternUnits="userSpaceOnUse"
            viewBox="0 0 48 24"
          >
            <path
              d="M0 0 H48 V8 H40 V14 H32 V20 H24 V24 L24 20 H16 V14 H8 V8 H0 Z"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <path
              d="M24 0 L34 10 L24 20 L14 10 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
