interface OrnamentLoaderProps {
  /** Outer diameter in pixels. */
  size?: number;
  /** Accessible status label announced to screen readers. */
  label?: string;
  /** Text-colour classes control the loader colour. */
  className?: string;
}

/**
 * Accessible Islamic geometric loading indicator composed of a slowly rotating
 * 8-point star inside a counter-rotating dashed ring. Stops automatically
 * under `prefers-reduced-motion`.
 */
export function OrnamentLoader({
  size = 48,
  label = 'Loading',
  className = 'text-gold-500',
}: OrnamentLoaderProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="animate-ornament-spin-reverse absolute inset-0 h-full w-full"
        fill="none"
      >
        <circle
          cx="32"
          cy="32"
          r="28"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          strokeOpacity="0.6"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="animate-ornament-spin h-[62%] w-[62%]"
        fill="none"
      >
        <rect
          x="14"
          y="14"
          width="36"
          height="36"
          rx="2"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <rect
          x="14"
          y="14"
          width="36"
          height="36"
          rx="2"
          stroke="currentColor"
          strokeWidth="2.2"
          transform="rotate(45 32 32)"
        />
        <circle cx="32" cy="32" r="4" fill="currentColor" />
      </svg>

      <span className="sr-only">{label}</span>
    </div>
  );
}
