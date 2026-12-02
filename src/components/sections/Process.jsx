import SectionLabel from "../ui/SectionLabel";
import Accent from "../ui/Accent";
import { steps } from "../../data/content";

export default function Process() {
  return (
    <section id="processo" className="bg-cream px-6 pb-40 pt-28 text-ink md:px-[115px]">
      <div className="mx-auto grid max-w-[1675px] gap-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionLabel>Nosso jeito</SectionLabel>
          <h2 className="mt-6 text-5xl font-semibold leading-[1.02] md:text-7xl">
            Simples, próximo e <Accent className="text-brand">sem mistério.</Accent>
          </h2>
          <p className="mt-10 max-w-[450px] text-sm leading-8 text-ink/60">
            Você participa de cada etapa. A gente pergunta, escuta, testa e constrói junto — porque os melhores resultados vêm de uma boa parceria.
          </p>
          <p className="mt-24 -rotate-3 font-serif text-2xl italic text-brand">
            Nexora <span className="text-sun">Code</span>
          </p>
        </div>

        <ol className="border-t border-ink/10">
          {steps.map((s) => (
            <li key={s.id} className="grid grid-cols-[64px_1fr] gap-4 border-b border-ink/10 py-9">
              <span className="pt-1 text-[11px] font-bold text-brand">{s.id}</span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 max-w-[520px] text-sm leading-6 text-ink/60">{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
