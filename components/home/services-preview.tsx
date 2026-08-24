import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/utils";

export function ServicesPreview() {
  const featured = SERVICES.filter((s) => s.signature);

  return (
    <section aria-labelledby="services-heading" className="bg-charcoal text-paper">
      <Container className="py-section">
        <SectionHeading number="03" title="Our Services" tone="dark" id="services-heading" />

        <div className="space-y-16 md:space-y-24">
          {featured.map((service, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={service.slug} id={service.slug}>
                <div className="grid items-center gap-8 md:grid-cols-2 md:gap-gutter lg:gap-20">
                  <div className={cn(flip ? "md:order-2" : "md:order-1")}>
                    <Reveal>
                      <div className="flex items-center gap-4">
                        <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-sun" />
                        <h3 className="font-display uppercase text-h2">{service.title}</h3>
                      </div>
                    </Reveal>
                    <Reveal delay={120}>
                      <p className="mt-5 max-w-md font-sans text-body text-paper/65">
                        {service.description}
                      </p>
                    </Reveal>
                    <Reveal delay={200} className="mt-8">
                      <Button href={`/services#${service.slug}`} variant="outlineLight">
                        Learn more
                      </Button>
                    </Reveal>
                  </div>

                  <Reveal
                    variant="clip"
                    delay={150}
                    className={cn(
                      "relative aspect-[4/3]",
                      flip ? "md:order-1" : "md:order-2",
                    )}
                  >
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 46vw"
                      className="object-cover"
                    />
                  </Reveal>
                </div>

                {i < featured.length - 1 && (
                  <Reveal aria-hidden="true" className="mt-16 h-px w-full bg-sun/15 md:mt-24" />
                )}
              </div>
            );
          })}
        </div>

        <Reveal className="mt-16 text-center md:mt-24">
          <Button href="/services" variant="accent">
            View all services
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
