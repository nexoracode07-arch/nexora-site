export default function Logo() {
  return (
    <a href="#" className="flex items-center gap-3" aria-label="Nexora Code">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="3" y="3" width="34" height="34" rx="9" fill="#ffc84a" transform="rotate(-6 20 20)" />
        <path d="M37 15v13a9 9 0 0 1-9 9H6z" fill="#7c3fe4" transform="rotate(-6 20 20)" />
        <text x="20" y="26" textAnchor="middle" fontSize="16" fontWeight="800" fill="#130f1e">N</text>
      </svg>
      <span className="leading-none">
        <span className="block text-lg font-bold tracking-[0.18em]">NEXORA</span>
        <span className="mt-1 block text-[9px] font-bold tracking-[0.5em] text-brand">CODE</span>
      </span>
    </a>
  );
}
