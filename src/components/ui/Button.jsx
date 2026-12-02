import { ArrowUpRight } from "lucide-react";

const variants = {
  primary: { button: "bg-brand text-white hover:bg-brand-dark", circle: "bg-white text-ink" },
  light: { button: "bg-white text-ink hover:bg-cream", circle: "bg-ink text-white" },
};

export default function Button({ href = "#", children, variant = "primary", className = "" }) {
  const v = variants[variant];
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-4 rounded-full py-2 pl-6 pr-2 text-sm font-semibold transition-colors ${v.button} ${className}`}
    >
      {children}
      <span className={`grid size-10 place-items-center rounded-full transition-transform group-hover:rotate-45 ${v.circle}`}>
        <ArrowUpRight size={16} />
      </span>
    </a>
  );
}
