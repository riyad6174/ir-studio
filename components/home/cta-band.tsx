import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

type CtaBandProps = {
  kicker?: string;
  title?: string;
  text?: string;
};

export function CtaBand({
  kicker = "Next step",
  title = "Begin your project",
  text = "Tell us about your space, your timeline, and the way you want to live. We reply to every enquiry within two business days.",
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-heading" className="bg-charcoal text-paper">
      <Container className="py-section text-center">
        <Reveal>
          <p className="font-sans text-label uppercase font-semibold text-lime">{kicker}</p>
        </Reveal>
        <Reveal delay={120}>
          <h2 id="cta-heading" className="mt-6 font-display uppercase text-h2 md:text-h1 md:mt-8">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={220}>
          <p className="mx-auto mt-6 max-w-lg font-sans text-body text-paper/65 md:mt-8">{text}</p>
        </Reveal>
        <Reveal delay={320}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-12 md:gap-4">
            <Button href="/contact" variant="accent">
              Start a conversation
            </Button>
            <Button href={`mailto:${SITE.email}`} variant="outlineLight">
              {SITE.email}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
