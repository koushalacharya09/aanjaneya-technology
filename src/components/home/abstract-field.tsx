export function AbstractField({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 640"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <rect width="640" height="640" fill="#0A0F1C" />
      <g stroke="#F59E0B" strokeOpacity="0.85">
        <circle cx="320" cy="300" r="180" strokeWidth="1" />
        <circle cx="320" cy="300" r="120" strokeWidth="1" />
        <circle cx="320" cy="300" r="48" strokeWidth="1.5" />
        <path d="M80 460h480M140 140l360 320M500 120 160 500" strokeWidth="1" />
      </g>
      <g fill="#F4F1EA" fillOpacity="0.9">
        <rect x="96" y="96" width="72" height="8" />
        <rect x="96" y="116" width="140" height="4" fillOpacity="0.4" />
        <rect x="96" y="128" width="110" height="4" fillOpacity="0.25" />
      </g>
      <g fill="#F59E0B">
        <rect x="420" y="180" width="8" height="8" />
        <rect x="444" y="180" width="8" height="8" fillOpacity="0.45" />
        <rect x="468" y="180" width="8" height="8" fillOpacity="0.2" />
        <rect x="420" y="420" width="120" height="6" />
        <rect x="420" y="436" width="86" height="6" fillOpacity="0.45" />
        <rect x="420" y="452" width="64" height="6" fillOpacity="0.25" />
      </g>
    </svg>
  );
}
