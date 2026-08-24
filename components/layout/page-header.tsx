import Image from "next/image";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  kicker: string;
  title: string;
  description?: string;
  image?: { src: string; alt: string };
  children?: React.ReactNode;
  className?: string;
};

/**
 * Dark editorial header band used at the top of every inner page.
 * The fixed navbar sits transparently over it.
 */
export function PageHeader({ kicker, title, description, image, children, className }: PageHeaderProps) {
  return (
    <section
      className={cn("relative overflow-hidden bg-charcoal text-paper", className)}
      aria-labelledby="page-title"
    >
      {image ? (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal" />
        </>
      ) : null}

      <Container className="relative pb-16 pt-36 md:pb-24 md:pt-52">
        <p className="hero-rise" style={{ "--d": "100ms" } as React.CSSProperties}>
          <span className="font-sans text-label uppercase font-semibold text-lime">{kicker}</span>
        </p>
        <h1
          id="page-title"
          className="hero-rise mt-5 max-w-3xl font-display uppercase text-h1"
          style={{ "--d": "220ms" } as React.CSSProperties}
        >
          <span>{title}</span>
        </h1>
        {description ? (
          <p
            className="hero-rise mt-6 max-w-xl font-sans text-body text-paper/70"
            style={{ "--d": "340ms" } as React.CSSProperties}
          >
            <span>{description}</span>
          </p>
        ) : null}
        {children ? (
          <div className="hero-rise mt-12" style={{ "--d": "440ms" } as React.CSSProperties}>
            <span>{children}</span>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
