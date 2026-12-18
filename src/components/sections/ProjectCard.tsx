import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { name, category, madeFor, description, isConcept, desktopImage, mobileImage } =
    project;

  return (
    <article>
      <div className="relative mb-12 md:mb-14">
        <div className="overflow-hidden rounded-2xl border border-bone/10">
          <Image
            src={desktopImage.src}
            alt={desktopImage.alt}
            width={desktopImage.width}
            height={desktopImage.height}
            sizes="(min-width: 1280px) 1100px, 100vw"
            className="h-auto w-full"
          />
        </div>

        {mobileImage && (
          <div className="absolute -bottom-8 right-4 w-[22%] overflow-hidden rounded-xl border border-bone/20 ring-4 ring-ink md:right-8 md:w-[18%]">
            <Image
              src={mobileImage.src}
              alt={mobileImage.alt}
              width={mobileImage.width}
              height={mobileImage.height}
              sizes="25vw"
              className="h-auto w-full"
            />
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-bone/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-bone/80">
          {category}
        </span>
        {isConcept && (
          <span className="rounded-full bg-gold px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-ink">
            Boceto
          </span>
        )}
      </div>

      <h3 className="mt-5 text-2xl font-extrabold tracking-tight md:text-3xl">
        {name}
      </h3>
      <p className="mt-2 text-sm font-semibold text-gold">{madeFor}</p>
      <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-bone/70 md:text-lg">
        {description}
      </p>
    </article>
  );
}