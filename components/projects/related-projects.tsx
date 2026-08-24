import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Kicker } from "@/components/ui/section-heading";
import { IconArrowRight } from "@/components/ui/icons";
import type { Project } from "@/lib/projects";
import { getRelatedProjects } from "@/lib/projects";

export function NextProjectBand({ project }: { project: Project }) {
  const next = getRelatedProjects(project, 1)[0];
  if (!next) return null;

  return (
    <section aria-label="Next project" className="bg-cream">
      <Container className="pb-section">
        <Link href={`/projects/${next.slug}`} className="group block" aria-label={`Next project: ${next.title}`}>
          <Reveal variant="clip" className="relative aspect-[16/10] overflow-hidden md:aspect-[21/9]">
            <Image
              src={next.heroImage.src}
              alt={next.heroImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, 92vw"
              className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-charcoal/45 transition-colors duration-500 group-hover:bg-charcoal/55"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-cream">
              <p className="font-sans text-label uppercase font-semibold text-lime">Next project</p>
              <p className="mt-3 font-display uppercase text-h2 md:text-h1">{next.title}</p>
              <p className="mt-4 font-sans text-caption uppercase text-paper/70">
                {next.location} · {next.year}
              </p>
              <span className="mt-8 grid size-14 place-items-center rounded-full border border-paper/40 transition-all duration-500 ease-luxe group-hover:border-leaf group-hover:bg-leaf group-hover:text-charcoal">
                <IconArrowRight className="size-5 transition-transform duration-500 ease-luxe group-hover:translate-x-1" />
              </span>
            </div>
          </Reveal>
        </Link>
      </Container>
    </section>
  );
}

export function RelatedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section aria-label="Related projects" className="bg-parchment">
      <Container className="py-section">
        <Reveal>
          <Kicker>More to explore</Kicker>
        </Reveal>
        <div className="mt-10 grid gap-y-14 md:grid-cols-2 md:gap-x-gutter lg:gap-x-20">
          {projects.map((project, i) => (
            <ProjectTeaser key={project.slug} project={project} delay={i * 120} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectTeaser({ project, delay }: { project: Project; delay: number }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block" aria-label={project.title}>
      <Reveal variant="clip" delay={delay} className="relative aspect-[4/3]">
        <Image
          src={project.heroImage.src}
          alt={project.heroImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, 45vw"
          className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.045]"
        />
      </Reveal>
      <Reveal delay={delay + 100} className="mt-5">
        <p className="font-sans text-label uppercase font-semibold text-moss">{project.category}</p>
        <h3 className="mt-2 font-display uppercase text-h3 text-ink transition-colors duration-300 group-hover:text-moss">
          {project.title}
        </h3>
        <p className="mt-2 font-sans text-caption uppercase text-stone">
          {project.location} · {project.year}
        </p>
      </Reveal>
    </Link>
  );
}
