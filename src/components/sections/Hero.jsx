import { ArrowDown } from "lucide-react";
import Button from "../ui/Button";
import Accent from "../ui/Accent";
import CodeWindow from "./CodeWindow";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pb-24 pt-40 lg:pt-0">
      <div className="mx-auto grid min-h-[770px] max-w-[1730px] items-center gap-12 px-6 md:px-24 lg:grid-cols-2">
        <div>
          <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
            <span className="size-1.5 rounded-full bg-sun" />
            Código + criatividade
          </p>
          <h1 className="mt-8 text-6xl font-semibold leading-[0.98] md:text-[88px]">
            Ideias que viram <Accent className="text-sun">experiências</Accent> digitais.
          </h1>
          <p className="mt-8 max-w-[540px] text-base leading-8 text-white/60">
            A gente une design, tecnologia e estratégia para criar produtos digitais que fazem seu negócio avançar de verdade.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <Button href="#projetos">Ver nossos projetos</Button>
            <a href="#servicos" className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-sm hover:border-sun">
              O que fazemos <ArrowDown size={14} className="text-sun" />
            </a>
          </div>
        </div>
        <CodeWindow />
      </div>
      <div className="absolute bottom-0 left-0 h-[7px] w-2/3 bg-brand" />
    </section>
  );
}