import Link from "next/link";
import { cn } from "@/lib/utils";
import { IconArrowRight } from "./icons";

type Variant = "primary" | "accent" | "outline" | "outlineLight";
type Size = "sm" | "md";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

const base =
  "group/btn inline-flex items-center justify-center gap-3 rounded-full font-sans text-nav uppercase font-medium transition-all duration-300 ease-luxe active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-moss text-white hover:bg-forest",
  accent: "bg-leaf text-charcoal hover:bg-sun",
  outline: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-cream",
  outlineLight:
    "border border-leaf/70 text-leaf hover:bg-leaf hover:text-charcoal hover:border-leaf",
};

const sizes: Record<Size, string> = {
  sm: "px-6 py-2.5",
  md: "px-8 py-3.5",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  disabled,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel");
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

type ArrowLinkProps = {
  children: React.ReactNode;
  href: string;
  tone?: "dark" | "light";
  className?: string;
};

export function ArrowLink({ children, href, tone = "dark", className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link inline-flex items-center gap-3 font-sans text-nav uppercase font-medium",
        tone === "dark" ? "text-ink" : "text-paper",
        className,
      )}
    >
      <span className="u-line">{children}</span>
      <IconArrowRight className="size-4 transition-transform duration-300 ease-luxe group-hover/link:translate-x-1.5" />
    </Link>
  );
}
