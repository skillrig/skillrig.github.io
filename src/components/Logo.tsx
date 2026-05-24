/**
 * skillrig mark — stacked layers (versioned skills) with a git branch node seated
 * in the top amber diamond. Colors come from CSS variables (--logo-chevron /
 * --logo-diamond / --logo-branch) so the single inline SVG recolors with the theme.
 */
export function Logo({
  size = 40,
  className,
  title = "skillrig",
}: {
  size?: number;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      {/* lower layers: chevron strokes */}
      <g
        stroke="var(--logo-chevron)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M26 52 L60 69 L94 52" />
        <path d="M26 66 L60 83 L94 66" />
        <path d="M26 80 L60 97 L94 80" />
      </g>
      {/* top layer: amber diamond with inset git branch */}
      <g transform="translate(0,4)" aria-hidden="true">
        <path
          d="M66.26 24.13 L87.74 34.87 Q94 38 87.74 41.13 L66.26 51.87 Q60 55 53.74 51.87 L32.26 41.13 Q26 38 32.26 34.87 L53.74 24.13 Q60 21 66.26 24.13 Z"
          fill="var(--logo-diamond)"
        />
        <g
          stroke="var(--logo-branch)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path d="M60 33 L60 50" />
          <path d="M60 46 C60 41, 49 43, 46 38" />
          <path d="M60 46 C60 41, 71 43, 74 38" />
        </g>
        <circle cx="60" cy="29" r="4" fill="var(--logo-branch)" />
        <circle cx="46" cy="38" r="3.1" fill="var(--logo-branch)" />
        <circle cx="74" cy="38" r="3.1" fill="var(--logo-branch)" />
      </g>
    </svg>
  );
}

/** Horizontal wordmark lockup: mark + "skillrig" + amber ".dev". */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Logo size={32} title="skillrig logo" />
      <span className="font-display text-2xl font-semibold tracking-tight">
        skillrig<span className="text-amber">.dev</span>
      </span>
    </span>
  );
}
