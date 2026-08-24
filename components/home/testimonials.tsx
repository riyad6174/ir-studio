import { Container } from "@/components/ui/container";
import { Kicker } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TESTIMONIALS } from "@/lib/testimonials";

export function Testimonials() {
  const [lead, ...rest] = TESTIMONIALS;

  return (
    <section aria-labelledby="testimonials-heading" className="bg-parchment">
      <Container className="py-section">
        <h2 id="testimonials-heading" className="sr-only">
          Kind words from clients
        </h2>
        <Reveal className="text-center">
          <Kicker>Kind words</Kicker>
        </Reveal>

        {lead && (
          <Reveal delay={120}>
            <blockquote className="mx-auto mt-12 max-w-4xl text-center md:mt-16">
              <p className="font-display text-h2 leading-snug text-ink">“{lead.quote}”</p>
              <footer className="mt-8">
                <p className="font-sans text-label uppercase font-semibold text-moss">{lead.name}</p>
                <p className="mt-2 font-sans text-caption uppercase text-stone">
                  {lead.role} · {lead.project}
                </p>
              </footer>
            </blockquote>
          </Reveal>
        )}

        <div className="mt-16 grid gap-10 border-t border-line pt-12 sm:grid-cols-2 md:mt-24 md:pt-16 lg:gap-16">
          {rest.slice(0, 2).map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <blockquote>
                <p className="font-sans text-body text-ink-soft">“{t.quote}”</p>
                <footer className="mt-6 font-sans text-caption uppercase text-stone">
                  <span className="font-semibold text-ink">{t.name}</span> · {t.role}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
