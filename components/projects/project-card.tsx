import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { IconArrowUpRight } from "@/components/ui/icons";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  delay?: number;
};

export function ProjectCard({
  project,
  aspect = "aspect-[4/3]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 40vw",
  priority,
  className,
  delay = 0,
}: ProjectCardProps) {
  return (
    <article className={cn("group", className)}>
      <Link
        href={`/projects/${project.slug}`}
        className="block focus-visible:outline-offset-8"
        aria-label={`${project.title} — ${project.location}, ${project.year}`}
      >
        <Reveal variant="clip" delay={delay} className={cn("relative", aspect)}>
          <Image
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.045]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/10"
          />
        </Reveal>

        <Reveal delay={delay + 120} className="mt-4 flex items-start justify-between gap-6 md:mt-6">
          <div>
            <p className="font-sans text-label uppercase font-semibold text-moss">
              {project.category}
            </p>
            <h3 className="mt-2 font-display uppercase text-h3 text-ink transition-colors duration-300 group-hover:text-moss">
              {project.title}
            </h3>
            <p className="mt-1.5 font-sans text-caption uppercase text-stone">
              {project.location} · {project.year}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink-soft transition-all duration-500 ease-luxe group-hover:border-leaf group-hover:bg-leaf group-hover:text-charcoal"
          >
            <IconArrowUpRight className="size-4 transition-transform duration-500 ease-luxe group-hover:rotate-45" />
          </span>
        </Reveal>
      </Link>
    </article>
  );
}
