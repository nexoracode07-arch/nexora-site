import SectionLabel from "../ui/SectionLabel";
import Accent from "../ui/Accent";
import ProjectCard from "./ProjectCard";
import FluxoCover from "./covers/FluxoCover";
import AlmaCover from "./covers/AlmaCover";

export default function Projects() {
  return (
    <section id="projetos" className="bg-ink px-6 py-28 md:px-[115px]">
      <div className="mx-auto max-w-[1675px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel className="text-white/70">Trabalhos recentes</SectionLabel>
            <h2 className="mt-6 text-5xl font-semibold leading-[1.02] md:text-7xl">
              Projetos que a gente <br />
              curtiu <Accent className="text-brand">criar.</Accent>
            </h2>
          </div>
          <p className="max-w-[380px] text-sm leading-7 text-white/50">
            Cada projeto é um novo desafio. Aqui estão algumas soluções que ganharam forma, função e resultado.
          </p>
        </div>
        <div className="mt-16 grid gap-[22px] lg:grid-cols-[2.08fr_1fr]">
          <ProjectCard category="Fintech · Produto digital" title="Fluxo — sua vida financeira, mais leve.">
            <FluxoCover />
          </ProjectCard>
          <ProjectCard category="Wellness · Landing page" title="Alma — bem-estar que começa na tela.">
            <AlmaCover />
          </ProjectCard>
        </div>
      </div>
    </section>
  );
}
