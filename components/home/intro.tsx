import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ArrowLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/icons";

export function Intro() {
  return (
    <section aria-labelledby="intro-heading">
      <Container className="py-section">
        <SectionHeading number="01" title="The Studio" id="intro-heading" />

        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-gutter lg:gap-20">
          <div className="md:col-span-7 lg:col-span-6">
            <Reveal>
              <p className="font-display text-h2 leading-snug text-ink">
                IR is an interior design and fabrication studio. We design and build calm,
                considered spaces — and the furniture that completes them.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-8 max-w-lg font-sans text-body text-ink-soft">
                From a single chair to a full residence, every project is drawn, prototyped and
                finished under one roof — so nothing is left to chance, and everything is left to
                last.
              </p>
            </Reveal>

            <Reveal delay={200} className="mt-10">
              <ArrowLink href="/about">More about the studio</ArrowLink>
            </Reveal>

            <Reveal delay={260} className="mt-12">
              <Logo className="h-20 w-auto md:h-24" />
            </Reveal>
          </div>

          <Reveal
            variant="clip"
            delay={100}
            className="relative aspect-square md:col-span-5 lg:col-span-6"
          >
            <Image
              src="https://images.pexels.com/photos/20557234/pexels-photo-20557234.jpeg"
              alt="Calm contemporary interior composed by the studio"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <Reveal variant="clip" delay={150} className="relative mt-14 aspect-[16/9] md:mt-20 lg:aspect-[21/9]">
          <Image
            src="https://images.pexels.com/photos/27604128/pexels-photo-27604128.png"
            alt="Wide view of a finished living space with layered warm lighting"
            fill
            sizes="(max-width: 768px) 100vw, 92vw"
            className="object-cover"
          />
        </Reveal>
      </Container>
    </section>
  );
}
