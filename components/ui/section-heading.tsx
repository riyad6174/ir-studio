import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { ArrowLink } from "./button";

type SectionHeadingProps = {
  number: string;
  title: string;
  tone?: "light" | "dark";
  action?: { label: string; href: string };
  className?: string;
  id?: string;
};

/**
 * Numbered editorial section header — serif pill badge + uppercase serif
 * title + hairline divider, following the reference design language.
 */
export function SectionHeading({
  number,
  title,
  tone = "light",
  action,
  className,
  id,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("mb-10 md:mb-14", className)} id={id}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
        <Reveal className="flex items-center gap-4 md:gap-6">
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex items-center justify-center rounded-full px-4 py-1.5 font-display text-lg leading-none md:text-xl",
              dark ? "bg-leaf text-charcoal" : "bg-leaf text-white",
            )}
          >
            {number}
          </span>
          <h2
            className={cn(
              "font-display uppercase text-h2",
              dark ? "text-cream" : "text-moss",
            )}
          >
            {title}
          </h2>
        </Reveal>
        {action ? (
          <Reveal delay={150}>
            <ArrowLink href={action.href} tone={dark ? "light" : "dark"}>
              {action.label}
            </ArrowLink>
          </Reveal>
        ) : null}
      </div>
      <Reveal
        delay={200}
        aria-hidden="true"
        className={cn("mt-6 md:mt-8 h-px w-full", dark ? "bg-sun/20" : "bg-leaf/40")}
      />
    </div>
  );
}

type KickerProps = {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function Kicker({ children, tone = "light", className }: KickerProps) {
  return (
    <p
      className={cn(
        "font-sans text-label uppercase font-semibold",
        tone === "dark" ? "text-lime" : "text-moss",
        className,
      )}
    >
      {children}
    </p>
  );
}
