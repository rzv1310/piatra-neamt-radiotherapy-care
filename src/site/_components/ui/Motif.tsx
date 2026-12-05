/**
 * Precision-ring motif — concentric dose-contour rings with a crosshair.
 * A recurring brand mark evoking radiotherapy targeting. Pure SVG (server-safe);
 * pair with `.spin-slow` on a wrapper for a slow, optional rotation.
 */
export function Motif({
  className = "",
  stroke = "currentColor",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden
      className={className}
      style={{ color: stroke }}
    >
      <g stroke="currentColor" strokeWidth="1">
        <circle cx="100" cy="100" r="92" opacity="0.18" />
        <circle cx="100" cy="100" r="68" opacity="0.3" />
        <circle cx="100" cy="100" r="44" opacity="0.45" />
        <circle cx="100" cy="100" r="20" opacity="0.7" />
        <path d="M100 4v40M100 156v40M4 100h40M156 100h40" opacity="0.5" />
      </g>
      <circle cx="100" cy="100" r="4" fill="currentColor" />
    </svg>
  );
}
