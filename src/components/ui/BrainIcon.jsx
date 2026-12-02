export default function BrainIcon({ className = "" }) {
  const stroke = { fill: "none", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg viewBox="0 0 160 180" className={className} aria-hidden="true">
      <g stroke="#ffc84a" {...stroke}>
        <path d="M78 10c-18-8-40 2-42 22-16 4-24 22-14 36-8 12-4 30 10 36-2 18 12 34 30 32 8 6 16 4 16 4z" fill="#ffc84a" fillOpacity=".25" />
        <path d="M36 32c10 0 18 8 16 18M22 68c10-2 20 4 22 14M32 104c8-6 20-2 24 8M60 40c6 8 4 20-6 24M56 130c6-6 6-16 0-22" />
      </g>
      <g stroke="#7c3fe4" {...stroke}>
        <path d="M82 10c20-6 42 4 46 24 14 6 20 24 12 38 8 12 2 30-12 34 0 18-16 32-32 28-6 4-12 4-14 4z" fill="#7c3fe4" fillOpacity=".18" />
        <path d="M100 40h20v20M96 78h26M100 110h18v-14M92 140h22" strokeWidth="4" />
      </g>
      <g fill="#7c3fe4">
        <circle cx="122" cy="62" r="5" /><circle cx="124" cy="78" r="5" />
        <circle cx="120" cy="96" r="5" /><circle cx="116" cy="140" r="5" />
      </g>
    </svg>
  );
}
