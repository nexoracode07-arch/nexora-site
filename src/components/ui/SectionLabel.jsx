export default function SectionLabel({ children, className = "text-brand" }) {
  return (
    <p className={`flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] ${className}`}>
      <span className="size-1.5 rounded-full bg-sun" />
      {children}
    </p>
  );
}
