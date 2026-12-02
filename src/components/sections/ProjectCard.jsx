import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ category, title, children }) {
  return (
    <a href="#" className="group block border-b border-white/10 pb-8">
      <div className="h-[430px] overflow-hidden">{children}</div>
      <div className="mt-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/40">{category}</p>
          <h3 className="mt-3 text-xl font-normal tracking-normal text-white">{title}</h3>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-sun group-hover:text-sun">
          <ArrowUpRight size={16} />
        </span>
      </div>
    </a>
  );
}
