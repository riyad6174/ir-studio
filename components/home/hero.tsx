import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      className="relative flex min-h-svh items-center justify-center px-5 pb-24 pt-28 md:px-10 md:pb-28 lg:px-16"
      aria-label="Introduction"
    >
      <div className="absolute inset-x-5 bottom-16 top-28 md:inset-x-10 md:bottom-20 md:top-32 lg:inset-x-16">
        <div
          className="hero-clip relative h-full w-full overflow-hidden border border-leaf/30"
          style={{ "--d": "150ms" } as React.CSSProperties}
        >
          <Image
            src="https://images.pexels.com/photos/2962066/pexels-photo-2962066.jpeg"
            alt="Warm modern living room with a grey sofa, layered lighting and wooden accents"
            fill
            priority
            sizes="100vw"
            className="animate-fade-in object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-charcoal/55" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-charcoal/45"
          />
          <div
            className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
          >
            <span className="font-sans text-caption uppercase text-paper/70">Scroll</span>
            <span className="scroll-hint-line block h-10 w-px bg-paper/60" />
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl px-2 text-center text-cream">
        <p className="hero-rise" style={{ "--d": "250ms" } as React.CSSProperties}>
          <span className="font-sans text-label uppercase font-semibold text-paper/85">
            Interior Design Studio — Dhaka &amp; Sylhet
          </span>
        </p>

        <h1 className="mt-6 font-display uppercase text-hero md:mt-8" aria-label="Imagination to Reality">
          <span className="block" aria-hidden="true">
            <span className="ir-reveal" style={{ "--d": "400ms" } as React.CSSProperties}>
              <span className="text-sun">I</span>
            </span>
            <span className="ir-reveal" style={{ "--d": "780ms" } as React.CSSProperties}>
              <span>magination</span>
            </span>
          </span>
          <span className="block" aria-hidden="true">
            <span className="ir-reveal" style={{ "--d": "780ms" } as React.CSSProperties}>
              <span>to&nbsp;</span>
            </span>
            <span className="ir-reveal" style={{ "--d": "400ms" } as React.CSSProperties}>
              <span className="text-sun">R</span>
            </span>
            <span className="ir-reveal" style={{ "--d": "780ms" } as React.CSSProperties}>
              <span>eality</span>
            </span>
          </span>
        </h1>

        <div className="hero-rise" style={{ "--d": "1050ms" } as React.CSSProperties}>
          <span className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-11 md:gap-4">
            <Button href="/projects" variant="accent">
              Explore our work
            </Button>
            <Button href="/contact" variant="outlineLight">
              Start a project
            </Button>
          </span>
        </div>
      </div>
    </section>
  );
}
