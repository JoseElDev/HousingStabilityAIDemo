/**
 * Opportunity Home San Antonio icon mark — a gold house beside a staggered
 * grid of bars, redrawn as vector from the supplied artwork.
 *
 * Brand colors are hard-coded rather than themed: a logo keeps its own colors
 * in both light and dark mode. Legibility in dark mode comes from the white
 * tile it sits on (see `Brand` in app-shell), not from recoloring the mark.
 */
const GOLD = "#f9c440";
const NAVY = "#1b4e9b";
const SKY = "#56c1e8";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 96"
      className={className}
      role="presentation"
      aria-hidden
    >
      <path d="M6 30 L26 12 L46 30 L46 88 L6 88 Z" fill={GOLD} />

      <rect x="42" y="14" width="30" height="13" fill={SKY} />
      <rect x="78" y="14" width="46" height="13" fill={NAVY} />

      <rect x="52" y="33" width="40" height="13" fill={NAVY} />
      <rect x="98" y="33" width="26" height="13" fill={GOLD} />

      <rect x="52" y="52" width="28" height="13" fill={GOLD} />
      <rect x="86" y="52" width="16" height="13" fill={NAVY} />
      <rect x="108" y="52" width="16" height="13" fill={SKY} />

      <rect x="52" y="71" width="12" height="13" fill={SKY} />
      <rect x="70" y="71" width="38" height="13" fill={NAVY} />
      <rect x="114" y="71" width="10" height="13" fill={GOLD} />
    </svg>
  );
}
