import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { NextProjectBand, RelatedProjects } from "@/components/projects/related-projects";
import { CtaBand } from "@/components/home/cta-band";
import { PROJECTS, getProjectBySlug, getRelatedProjects } from "@/lib/projects";
import { SITE } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} — ${project.category} Project`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${SITE.name}`,
      description: project.description,
      url: `/projects/${project.slug}`,
      images: [{ url: project.heroImage.src, alt: project.heroImage.alt }],
    },
  };
}

const META_LABELS: Array<[string, (p: NonNullable<ReturnType<typeof getProjectBySlug>>) => string]> = [
  ["Location", (p) => p.location],
  ["Year", (p) => p.year],
  ["Category", (p) => p.category],
  ["Area", (p) => p.area],
];

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project, 2);

  return (
    <>
      {/* Header */}
      <section aria-labelledby="project-title" className="bg-charcoal pb-16 pt-36 text-paper md:pb-24 md:pt-52">
        <Container>
          <div className="hero-rise" style={{ "--d": "100ms" } as React.CSSProperties}>
            <span className="font-sans text-label uppercase font-semibold text-lime">
              {project.category} · {project.location}
            </span>
          </div>
          <h1
            id="project-title"
            className="hero-rise mt-5 max-w-3xl font-display uppercase text-h1"
            style={{ "--d": "220ms" } as React.CSSProperties}
          >
            <span>{project.title}</span>
          </h1>
          <p
            className="hero-rise mt-6 max-w-2xl font-sans text-body text-paper/70"
            style={{ "--d": "340ms" } as React.CSSProperties}
          >
            <span>{project.description}</span>
          </p>

          <dl
            className="hero-rise mt-12 grid grid-cols-2 gap-8 border-t border-paper/10 pt-8 md:mt-16 md:grid-cols-4"
            style={{ "--d": "440ms" } as React.CSSProperties}
          >
            {META_LABELS.map(([label, get]) => (
              <div key={label}>
                <dt className="font-sans text-caption uppercase text-paper/50">{label}</dt>
                <dd className="mt-2 font-display text-h3">{get(project)}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Hero image */}
      <section aria-label="Project hero image">
        <Container className="pt-14 md:pt-20">
          <Reveal variant="clip" className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/10]">
            <Image
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 92vw"
              className="object-cover"
            />
          </Reveal>
        </Container>
      </section>

      {/* Overview */}
      <section aria-label="Project overview">
        <Container className="grid gap-12 py-section md:grid-cols-12 md:gap-gutter lg:gap-20">
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-sans text-label uppercase font-semibold text-moss">Overview</h2>
            </Reveal>
            {project.longDescription.map((paragraph, i) => (
              <Reveal key={i} delay={i * 120}>
                <p className="mt-6 font-sans text-body text-ink-soft first:mt-8">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <aside className="md:col-span-5 lg:col-start-9">
            <Reveal delay={150}>
              <dl className="space-y-6 border-t border-line">
                {[
                  ["Client scope", project.scope],
                  ["Duration", project.duration],
                  ["Status", project.status],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-6 border-b border-line pb-5">
                    <dt className="font-sans text-caption uppercase text-stone">{label}</dt>
                    <dd className="text-right font-sans text-body text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={220} className="mt-10">
              <h3 className="font-sans text-label uppercase font-semibold text-moss">Services</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.services.map((service) => (
                  <li
                    key={service}
                    className="rounded-full border border-line px-4 py-2 font-sans text-caption uppercase text-ink-soft"
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={280} className="mt-10">
              <h3 className="font-sans text-label uppercase font-semibold text-moss">Materials</h3>
              <p className="mt-4 font-sans text-body text-ink-soft">
                {project.materials.join(" · ")}
              </p>
            </Reveal>
          </aside>
        </Container>
      </section>

      {/* Concept */}
      <section aria-label="Design concept" className="bg-charcoal text-paper">
        <Container className="grid items-center gap-12 py-section md:grid-cols-2 md:gap-gutter lg:gap-20">
          <div>
            <Reveal>
              <p className="font-sans text-label uppercase font-semibold text-lime">Design concept</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-display uppercase text-h2">{project.concept.title}</h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-lg font-sans text-body text-paper/65">
                {project.concept.text}
              </p>
            </Reveal>
          </div>
          <Reveal variant="clip" delay={150} className="relative aspect-[4/3]">
            <Image
              src={project.images[0]?.src ?? project.heroImage.src}
              alt={project.images[0]?.alt ?? project.heroImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, 46vw"
              className="object-cover"
            />
          </Reveal>
        </Container>
      </section>

      {/* Gallery */}
      <section aria-label="Project gallery">
        <Container className="py-section">
          <div className="grid gap-y-16 md:grid-cols-12 md:gap-x-gutter lg:gap-x-20">
            {project.images.map((image, i) => {
              const wide = i % 3 === 0;
              return (
                <figure
                  key={image.src + i}
                  className={wide ? "md:col-span-12" : "md:col-span-6"}
                >
                  <Reveal variant="clip" delay={i % 2 === 0 ? 0 : 120} className={wide ? "relative" : "relative md:mt-10"}>
                    <div className={`relative ${wide ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes={wide ? "(max-width: 768px) 100vw, 92vw" : "(max-width: 768px) 100vw, 45vw"}
                        className="object-cover"
                      />
                    </div>
                  </Reveal>
                  {image.caption ? (
                    <Reveal delay={100}>
                      <figcaption className="mt-4 flex items-center gap-4 font-sans text-caption uppercase text-stone">
                        <span aria-hidden="true" className="h-px w-8 bg-leaf/60" />
                        {image.caption}
                      </figcaption>
                    </Reveal>
                  ) : null}
                </figure>
              );
            })}
          </div>
        </Container>
      </section>

      <NextProjectBand project={project} />
      <RelatedProjects projects={related} />
      <CtaBand
        kicker="Inspired?"
        title="Let's talk about your space"
        text="Share a floor plan, a Pinterest board, or a single sentence about the home you imagine."
      />
    </>
  );
}
