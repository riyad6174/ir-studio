import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/home/cta-band";
import { SERVICES } from "@/lib/services";
import { PROCESS } from "@/lib/studio";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-service interior design — residential, commercial, turnkey delivery, custom furniture, lighting design and material selection by IR Interior Studio.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — IR Interior Studio",
    description:
      "Full-service interior design — residential, commercial, turnkey delivery, custom furniture, lighting design and material selection.",
    url: "/services",
  },
};

export default function ServicesPage() {
  const signature = SERVICES.filter((s) => s.signature);
  const additional = SERVICES.filter((s) => !s.signature);

  return (
    <>
      <PageHeader
        kicker="What we do"
        title="Services"
        description="Eight disciplines, one standard: every space we deliver should feel inevitable — designed with intention, built with craft, finished with care."
        image={{ src: "/images/lobby.jpg", alt: "" }}
      />

      {/* Signature services — editorial zig-zag */}
      <section aria-label="Signature services">
        <Container className="py-section">
          <SectionHeading number="01" title="Signature" />

          <div className="space-y-24 md:space-y-32 lg:space-y-40">
            {signature.map((service, i) => {
              const flip = i % 2 === 1;
              return (
                <article key={service.slug} id={service.slug} className="scroll-mt-28">
                  <div className="grid items-center gap-10 md:grid-cols-2 md:gap-gutter lg:gap-20">
                    <div className={cn(flip && "md:order-2")}>
                      <Reveal>
                        <p className="font-sans text-label uppercase font-semibold text-moss">
                          {String(i + 1).padStart(2, "0")} — Signature service
                        </p>
                        <h2 className="mt-5 font-display uppercase text-h2">{service.title}</h2>
                        <p className="mt-3 font-display italic text-h3 text-stone">
                          {service.tagline}
                        </p>
                      </Reveal>
                      <Reveal delay={120}>
                        <p className="mt-7 max-w-lg font-sans text-body text-ink-soft">
                          {service.description}
                        </p>
                      </Reveal>
                      <Reveal delay={200}>
                        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                          {service.deliverables.map((d) => (
                            <li
                              key={d}
                              className="flex items-center gap-3 border-t border-line pt-3 font-sans text-caption uppercase text-ink-soft"
                            >
                              <span aria-hidden="true" className="size-1 rounded-full bg-leaf" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </Reveal>
                      <Reveal delay={260} className="mt-10">
                        <Button href={`/contact?service=${service.slug}`} variant="outline">
                          Enquire about this service
                        </Button>
                      </Reveal>
                    </div>

                    <Reveal
                      variant="clip"
                      delay={150}
                      className={cn("relative aspect-[4/5] md:aspect-square", flip && "md:order-1")}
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
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Additional services — hairline rows */}
      <section aria-label="Additional services" className="bg-charcoal text-paper">
        <Container className="py-section">
          <SectionHeading number="02" title="Also offered" tone="dark" />

          <div className="border-t border-paper/10">
            {additional.map((service, i) => (
              <Reveal key={service.slug} delay={i * 80}>
                <article
                  id={service.slug}
                  className="group grid scroll-mt-28 items-center gap-6 border-b border-paper/10 py-10 transition-colors duration-500 hover:bg-paper/[0.03] md:grid-cols-12 md:gap-gutter md:py-12 lg:gap-16"
                >
                  <p className="font-display text-h3 text-lime md:col-span-1">
                    {String(i + 4).padStart(2, "0")}
                  </p>
                  <div className="md:col-span-5">
                    <h3 className="font-display uppercase text-h3 transition-colors duration-300 group-hover:text-lime">
                      {service.title}
                    </h3>
                    <p className="mt-2 font-display italic text-body text-paper/50">
                      {service.tagline}
                    </p>
                  </div>
                  <p className="font-sans text-body text-paper/60 md:col-span-4">
                    {service.description}
                  </p>
                  <div className="relative hidden aspect-square md:col-span-2 md:block">
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      fill
                      sizes="12vw"
                      className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.04]"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section aria-label="Our process">
        <Container className="py-section">
          <SectionHeading number="03" title="How we work" />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-gutter">
            {PROCESS.map((step, i) => (
              <Reveal key={step.number} delay={i * 100} className="border-t border-line pt-8">
                <p className="font-sans text-label uppercase font-semibold text-moss">
                  {step.number}
                </p>
                <h3 className="mt-4 font-display uppercase text-h3 text-ink">{step.title}</h3>
                <p className="mt-4 font-sans text-body text-ink-soft">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        kicker="Scoping a project?"
        title="Get a considered estimate"
        text="Send us your plans or a description of the space. We will come back with an honest read on scope, budget and timeline."
      />
    </>
  );
}
