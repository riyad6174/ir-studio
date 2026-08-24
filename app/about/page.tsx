import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";
import { SectionHeading, Kicker } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/home/cta-band";
import { TEAM, VALUES, MILESTONES, AWARDS } from "@/lib/studio";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "IR Interior Studio is a Dhaka-based interior design and fabrication practice founded in 2009 by Imtiaz Rahman and Rezaul Karim — 240 projects across Dhaka, Sylhet, residential, commercial and hospitality.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Studio — IR Interior Studio",
    description:
      "A Dhaka-based interior design and fabrication practice founded in 2009, working across Dhaka and Sylhet.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="The studio"
        title="Design, made calm"
        description="We are a small studio with a long attention span — designers, makers and project leads who prefer rooms that whisper to rooms that shout."
        image={{ src: "/images/slat-wall.jpg", alt: "" }}
      />

      {/* Manifesto */}
      <section aria-label="Manifesto">
        <Container className="py-section">
          <Reveal>
            <p className="max-w-3xl font-display text-h2 leading-snug text-ink">
              Our name is our promise — <em className="italic text-moss">I</em>magination to{" "}
              <em className="italic text-moss">R</em>eality — and the two questions behind every
              project: <em className="italic text-moss">Is</em> it honest?{" "}
              <em className="italic text-moss">R</em>ightly made?
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Story */}
      <section aria-label="Our story" className="bg-parchment">
        <Container className="grid gap-12 py-section md:grid-cols-12 md:gap-gutter lg:gap-20">
          <div className="md:col-span-5">
            <Reveal variant="clip" className="relative aspect-[4/5]">
              <Image
                src="/images/apt-bright.jpg"
                alt="Bright, calm living space designed by the studio"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal variant="clip" delay={150} className="relative mt-6 aspect-[16/10] lg:ml-16">
              <Image
                src="/images/bright-living.jpg"
                alt="Sitting room with tall windows and soft morning light"
                fill
                sizes="(max-width: 768px) 100vw, 30vw"
                className="object-cover"
              />
            </Reveal>
          </div>

          <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Kicker>Our story</Kicker>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 font-sans text-body text-ink-soft">
                IR Interior Studio began in 2009 at a single drafting table in Dhaka — two friends,
                an architect and a furniture maker, with a simple frustration: interiors were being
                styled, not designed. Imtiaz, the architect, and Rezaul, the maker, founded the
                studio to close the gap between the drawing and the object.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 font-sans text-body text-ink-soft">
                Seventeen years later the studio is a team of fourteen, with an in-house workshop in
                Tejgaon and projects across Dhaka and Sylhet. The method has not changed: listen
                first, draw slowly, prototype honestly, and deliver spaces that need no explanation.
              </p>
            </Reveal>

            <div className="mt-12 space-y-0 border-t border-line">
              {MILESTONES.map((m, i) => (
                <Reveal key={m.year} delay={i * 90}>
                  <div className="flex items-baseline gap-8 border-b border-line py-5">
                    <p className="w-16 shrink-0 font-display text-h3 text-moss">{m.year}</p>
                    <p className="font-sans text-body text-ink-soft">{m.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section aria-label="Values">
        <Container className="py-section">
          <SectionHeading number="01" title="What we hold to" />
          <div className="grid gap-10 md:grid-cols-3 md:gap-gutter lg:gap-16">
            {VALUES.map((value, i) => (
              <Reveal key={value.number} delay={i * 120} className="border-t border-line pt-8">
                <p className="font-sans text-label uppercase font-semibold text-moss">
                  {value.number}
                </p>
                <h3 className="mt-4 font-display uppercase text-h3 text-ink">{value.title}</h3>
                <p className="mt-4 font-sans text-body text-ink-soft">
                  {value.text}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section aria-label="Team" className="bg-charcoal text-paper">
        <Container className="py-section">
          <SectionHeading number="02" title="The people" tone="dark" />
          <div className="grid gap-x-gutter gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={i * 100} className="group">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover grayscale transition-all duration-700 ease-luxe group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-5 font-display uppercase text-h3">{member.name}</h3>
                <p className="mt-2 font-sans text-caption uppercase text-lime">{member.role}</p>
                <p className="mt-4 font-sans text-body text-paper/60">
                  {member.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Awards */}
      <section aria-label="Awards and recognition">
        <Container className="py-section">
          <SectionHeading number="03" title="Recognition" />
          <div className="border-t border-line">
            {AWARDS.map((award, i) => (
              <Reveal key={award.name} delay={i * 80}>
                <div className="grid items-baseline gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-gutter">
                  <p className="font-display text-h3 text-moss md:col-span-2">{award.year}</p>
                  <p className="font-sans text-body text-ink md:col-span-6">{award.name}</p>
                  <p className="font-sans text-caption uppercase text-stone md:col-span-4 md:text-right">
                    {award.project}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <p className="font-sans text-caption uppercase text-stone">
              Full press list available on request — write to {SITE.email}
            </p>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        kicker="Work with us"
        title="Meet the studio"
        text="We take on a limited number of projects each year so every one gets the studio's full attention. The calendar for next season is open now."
      />
    </>
  );
}
