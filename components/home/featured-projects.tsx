import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { getFeaturedProjects } from "@/lib/projects";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();
  const [lead, second, third, fourth] = projects;

  return (
    <section aria-labelledby="featured-heading">
      <Container className="py-section">
        <SectionHeading
          number="02"
          title="Selected Work"
          id="featured-heading"
          action={{ label: "All projects", href: "/projects" }}
        />

        <div className="grid gap-y-14 md:gap-x-gutter md:gap-y-24">
          {lead && (
            <ProjectCard
              project={lead}
              priority
              aspect="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
              sizes="(max-width: 768px) 100vw, 92vw"
            />
          )}

          <div className="grid gap-y-14 md:grid-cols-2 md:gap-x-gutter">
            {second && (
              <ProjectCard
                project={second}
                aspect="aspect-[4/3]"
                sizes="(max-width: 768px) 100vw, 46vw"
              />
            )}
            {third && (
              <ProjectCard
                project={third}
                aspect="aspect-[4/3]"
                sizes="(max-width: 768px) 100vw, 46vw"
              />
            )}
          </div>

          {fourth && (
            <ProjectCard
              project={fourth}
              aspect="aspect-[4/3] lg:aspect-[21/9]"
              sizes="(max-width: 768px) 100vw, 92vw"
            />
          )}
        </div>

        <div className="mt-14 flex justify-center md:mt-20">
          <Button href="/projects" variant="outline">
            Explore all projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
