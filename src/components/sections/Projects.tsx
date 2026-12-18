import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="proyectos" className="bg-ink py-24 text-bone md:py-40">
      <Container>
        <SectionLabel>Proyectos</SectionLabel>

        <h2 className="mt-6 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Lo que ya construí
        </h2>

        <ul className="mt-14 grid gap-16 md:mt-20 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <li key={project.name} className={index === 0 ? "md:col-span-2" : undefined}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}