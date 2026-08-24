"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { Wordmark } from "@/components/ui/icons";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 320 && !open);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const linkClasses = (href: string) =>
    cn(
      "u-line inline-flex items-center gap-2 text-nav uppercase font-medium transition-colors duration-300",
      isActive(href) ? "text-moss" : "text-ink-soft hover:text-ink",
    );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-line bg-cream/95 text-ink backdrop-blur-md transition-transform duration-500 ease-luxe",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
      <Container as="nav" aria-label="Primary" className="relative">
        <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center md:h-24">
          <div className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={linkClasses(link.href)}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1 rounded-full bg-leaf transition-opacity duration-300",
                    isActive(link.href) ? "opacity-100" : "opacity-0",
                  )}
                />
                {link.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="group flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={cn(
                "h-px w-6 bg-current transition-transform duration-300 ease-luxe",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-current transition-transform duration-300 ease-luxe",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>

          <Link href="/" className="justify-self-center px-4" aria-label="IR Interior Studio — home">
            <Wordmark />
          </Link>

          <div className="hidden items-center justify-end gap-10 md:flex">
            <Link
              href="/contact"
              className={cn(
                "rounded-full bg-leaf px-7 py-3 text-nav uppercase font-medium text-charcoal transition-all duration-300 ease-luxe hover:bg-sun active:scale-[0.97]",
              )}
            >
              Contact us
            </Link>
          </div>

          <div className="md:hidden" />
        </div>
      </Container>

      </header>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-charcoal text-cream transition-all duration-500 ease-luxe md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {[{ label: "Home", href: "/" }, ...NAV_LINKS, { label: "Contact", href: "/contact" }].map(
              (link, i) => (
                <div key={link.href} className="overflow-hidden">
                  <Link
                    href={link.href}
                    onClick={close}
                    style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                    className={cn(
                      "block py-3 font-display text-[2.6rem] uppercase leading-none transition-all duration-500 ease-luxe",
                      open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
                      isActive(link.href) && pathname !== "/" ? "text-leaf" : "text-cream",
                    )}
                  >
                    {link.label}
                  </Link>
                </div>
              ),
            )}
          </nav>

          <div
            style={{ transitionDelay: open ? "480ms" : "0ms" }}
            className={cn(
              "flex flex-col gap-6 border-t border-paper/10 pt-8 transition-all duration-500 ease-luxe",
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
            )}
          >
            <div className="flex flex-col gap-1">
              <a href={`mailto:${SITE.email}`} className="text-body-lg text-paper hover:text-lime">
                {SITE.email}
              </a>
              <a href={`tel:${SITE.phoneHref}`} className="text-body-lg text-paper hover:text-lime">
                {SITE.phone}
              </a>
            </div>
            <p className="text-caption uppercase text-paper/50">
              {SITE.address[0]} · {SITE.address[1]}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
