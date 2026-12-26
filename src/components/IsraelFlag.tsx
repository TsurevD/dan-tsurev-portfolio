/**
 * Crisp geometric SVG Flag of Israel (official 11:8 proportions, Tekhelet #0038B8 stripes and Magen David).
 * Ensures Windows browsers display a true visual flag rather than fallback "IL" emoji letters.
 */
export function IsraelFlag({ className = 'h-4 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 160"
      role="img"
      aria-label="Flag of Israel"
      className={`inline-block shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(255,255,255,0.18)] ${className}`}
    >
      <rect width="220" height="160" fill="#F8FAFF" />
      <rect x="0" y="15" width="220" height="25" fill="#0038B8" />
      <rect x="0" y="120" width="220" height="25" fill="#0038B8" />
      {/* Magen David — two interlocked equilateral triangles */}
      <polygon
        points="110,49 136.8,95.5 83.2,95.5"
        fill="none"
        stroke="#0038B8"
        strokeWidth="5.5"
        strokeLinejoin="miter"
      />
      <polygon
        points="110,111 136.8,64.5 83.2,64.5"
        fill="none"
        stroke="#0038B8"
        strokeWidth="5.5"
        strokeLinejoin="miter"
      />
    </svg>
  )
}
