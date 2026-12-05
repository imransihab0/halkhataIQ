/**
 * Mark: a ledger page's ruled lines rising into a score curve - the whole
 * product in one glyph (paper in, signal out).
 */
export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#0f1613" />
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="none"
        stroke="#1e2a24"
        strokeWidth="1"
      />
      <g stroke="#2a3a32" strokeWidth="1.5" strokeLinecap="round">
        <path d="M8 11h7" />
        <path d="M8 16h5" />
        <path d="M8 21h9" />
      </g>
      <path
        d="M9 22.5c3.6 0 5.2-3.2 7-6.4C17.8 12.9 19.6 9.5 23 9.5"
        fill="none"
        stroke="#16a77a"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <circle cx="23" cy="9.5" r="2.6" fill="#16a77a" />
    </svg>
  );
}
