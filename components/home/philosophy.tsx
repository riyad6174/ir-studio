import { Container } from "@/components/ui/container";
import { SectionHeading, Kicker } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const PRINCIPLES = [
  {
    number: "01",
    title: "Light first",
    text: "We plan with the sun before the furniture. A room's mood is decided by how light enters, pools and leaves it.",
  },
  {
    number: "02",
    title: "Honest material",
    text: "Stone that is stone, oak that is oak. We choose materials that age with dignity and need no apology in ten years.",
  },
  {
    number: "03",
    title: "Quiet proportion",
    text: "Ceiling heights, sightlines, the pause between two objects — proportion is the part of design you feel but never see.",
  },
];

const STATS = [
  { value: "17", label: "Years of practice" },
  { value: "240", label: "Projects delivered" },
  { value: "32", label: "Design awards" },
  { value: "94%", label: "Clients who return" },
];

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-heading">
      <Container className="py-section">
        <SectionHeading number="04" title="Philosophy" id="philosophy-heading" />

        <Reveal>
          <blockquote className="max-w-3xl">
            <p className="font-display text-h2 leading-snug text-ink">
              A room is finished not when nothing more can be added, but when everything
              unnecessary has been{" "}
              <em className="italic text-moss">removed.</em>
            </p>
            <footer className="mt-6 font-sans text-caption uppercase text-stone">
              — the IR principle
            </footer>
          </blockquote>
        </Reveal>

        <div className="mt-14 grid gap-10 sm:grid-cols-3 md:mt-20 md:gap-gutter lg:gap-16">
          {PRINCIPLES.map((principle, i) => (
            <Reveal key={principle.number} delay={i * 120} className="border-t border-line pt-8">
              <p className="font-sans text-label uppercase font-semibold text-moss">
                {principle.number}
              </p>
              <h3 className="mt-4 font-display uppercase text-h3 text-ink">{principle.title}</h3>
              <p className="mt-4 font-sans text-body text-ink-soft">{principle.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>

      <div className="bg-charcoal text-paper">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:py-16 lg:grid-cols-4 lg:gap-8">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100} className="text-center lg:text-left">
              <p className="font-display text-h1 text-leaf">{stat.value}</p>
              <p className="mt-2 font-sans text-label uppercase font-medium text-paper/60">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </Container>
      </div>

      <Container>
        <Reveal className="pt-section">
          <Kicker>In detail</Kicker>
          <p className="mt-5 max-w-2xl font-display text-h2 leading-snug text-ink">
            Craft lives in the details — the grain, the shadow gap, the weight of a drawer.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
