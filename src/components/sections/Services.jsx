import { ArrowUpRight } from "lucide-react";
import SectionLabel from "../ui/SectionLabel";
import Accent from "../ui/Accent";
import { services } from "../../data/content";

function ServiceCard({ id, title, description, icon: Icon, tone }) {
  const iconBg = tone === "brand" ? "bg-violet-100 text-brand" : "bg-amber-50 text-amber-500";
  return (
    <article className="group flex min-h-[355px] flex-col border border-ink/10 bg-white p-8 transition-colors hover:border-brand/40">
      <div className="flex items-start justify-between">
        <span className="text-[11px] font-bold tracking-widest text-ink/50">{id}</span>
        <span className={`grid size-14 place-items-center rounded-full ${iconBg}`}>
          <Icon size={22} />
        </span>
      </div>
      <h3 className="mt-auto text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-sun">{title}</h3>
      <p className="mt-4 max-w-[300px] text-sm leading-7 text-ink/60">{description}</p>
      <span className="mt-6 grid size-9 place-items-center self-end rounded-full border border-ink/10 text-ink transition-colors group-hover:border-sun group-hover:text-sun">
        <ArrowUpRight size={14} />
      </span>
    </article>
  );
}

export default function Services() {
  return (
    <section id="servicos" className="bg-cream px-6 py-28 text-ink md:px-[115px]">
      <div className="mx-auto max-w-[1675px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>O que a gente faz</SectionLabel>
            <h2 className="mt-6 text-5xl font-semibold leading-[1.02] md:text-7xl">
              Da primeira ideia ao <br />
              <Accent className="text-brand">produto no ar.</Accent>
            </h2>
          </div>
          <p className="max-w-[380px] text-sm leading-7 text-ink/60">
            Sem complicação e sem enrolação. Criamos soluções digitais bonitas por fora, poderosas por dentro.
          </p>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.id} {...s} />)}
        </div>
      </div>
    </section>
  );
}
