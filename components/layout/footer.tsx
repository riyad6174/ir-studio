import Link from "next/link";
import { Container } from "@/components/ui/container";
import { NewsletterForm } from "./newsletter-form";
import { IconArrowRight, IconArrowUp, Logo } from "@/components/ui/icons";
import { NAV_LINKS, SITE } from "@/lib/site";

const explore = [...NAV_LINKS, { label: "Contact", href: "/contact" }];

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream text-ink">
      <Container className="py-20 md:py-28">
        <Link href="/contact" className="group mb-16 block text-center md:mb-24" aria-label="Contact us">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-3 font-display uppercase text-h2 text-moss md:gap-x-6 md:text-h1">
            Contact
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full bg-leaf text-charcoal transition-colors duration-300 group-hover:bg-sun md:size-14"
            >
              <IconArrowRight className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1 md:size-5" />
            </span>
            Us
          </span>
        </Link>

        <div className="grid gap-12 md:grid-cols-12 md:gap-gutter">
          <div className="md:col-span-4">
            <Logo className="h-16 w-auto md:h-20" />
            <p className="mt-5 max-w-xs font-sans text-body text-ink-soft">
              {SITE.tagline} An interior design and fabrication studio based in Dhaka, working
              across Dhaka &amp; Sylhet since {SITE.founded}.
            </p>
            <address className="mt-8 not-italic font-sans text-caption uppercase leading-loose text-stone">
              {SITE.address[0]}
              <br />
              {SITE.address[1]}
            </address>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h3 className="font-sans text-label uppercase font-semibold text-ink-soft">Explore</h3>
            <ul className="mt-6 space-y-3.5">
              {explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="u-line font-sans text-body uppercase text-ink-soft transition-colors duration-300 hover:text-moss"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h3 className="font-sans text-label uppercase font-semibold text-ink-soft">Follow</h3>
            <ul className="mt-6 space-y-3.5">
              {SITE.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="u-line font-sans text-body uppercase text-ink-soft transition-colors duration-300 hover:text-moss"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-line pt-8 md:mt-24">
          <p className="font-sans text-caption uppercase text-stone">
            © 2026 {SITE.name}. All rights reserved.
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid size-12 place-items-center rounded-full border border-leaf/60 text-moss transition-colors duration-300 hover:border-sun hover:bg-sun hover:text-charcoal md:size-14"
          >
            <IconArrowUp className="size-5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
