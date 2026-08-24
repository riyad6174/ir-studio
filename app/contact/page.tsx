import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/ui/reveal";
import { Kicker } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/contact/contact-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with IR Interior Studio — apartment, home, office and hospitality enquiries welcome. Studio in Gulshan, Dhaka; projects across Dhaka and Sylhet.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — IR Interior Studio",
    description:
      "Start a conversation with IR Interior Studio — residential, commercial and hospitality enquiries welcome across Dhaka and Sylhet.",
    url: "/contact",
  },
};

const CONTACT_BLOCKS = [
  {
    title: "Visit",
    lines: SITE.address,
  },
  {
    title: "Write",
    lines: [SITE.email],
    href: `mailto:${SITE.email}`,
  },
  {
    title: "Call",
    lines: [SITE.phone],
    href: `tel:${SITE.phoneHref}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Say hello"
        description="Whether it is a floor plan, a rough idea, or a single image you cannot stop thinking about — we would love to hear it."
        image={{ src: "/images/console-dark.jpg", alt: "" }}
      />

      <section aria-label="Contact details and enquiry form">
        <Container className="grid gap-16 py-section md:grid-cols-12 md:gap-gutter lg:gap-20">
          <div className="md:col-span-5">
            <Reveal>
              <Kicker>The studio</Kicker>
            </Reveal>

            <div className="mt-8 space-y-10">
              {CONTACT_BLOCKS.map((block, i) => (
                <Reveal key={block.title} delay={i * 100}>
                  <div className="border-t border-line pt-6">
                    <h2 className="font-sans text-label uppercase font-semibold text-moss">
                      {block.title}
                    </h2>
                    {block.href ? (
                      <a
                        href={block.href}
                        className="u-line mt-3 inline-block font-display text-h3 text-ink"
                      >
                        {block.lines[0]}
                      </a>
                    ) : (
                      block.lines.map((line) => (
                        <p key={line} className="mt-1 font-sans text-body text-ink-soft">
                          {line}
                        </p>
                      ))
                    )}
                  </div>
                </Reveal>
              ))}

              <Reveal delay={300}>
                <div className="border-t border-line pt-6">
                  <h2 className="font-sans text-label uppercase font-semibold text-moss">Hours</h2>
                  {SITE.hours.map((h) => (
                    <p key={h.days} className="mt-3 flex justify-between gap-6 font-sans text-body text-ink-soft">
                      <span>{h.days}</span>
                      <span className="text-ink">{h.time}</span>
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={360}>
                <div className="border-t border-line pt-6">
                  <h2 className="font-sans text-label uppercase font-semibold text-moss">Follow</h2>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {SITE.socials.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="u-line font-sans text-body uppercase text-ink-soft transition-colors hover:text-moss"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
            <Reveal delay={150} className="border border-line bg-parchment p-7 md:p-12">
              <h2 className="font-display uppercase text-h2 text-ink">Project enquiry</h2>
              <p className="mt-3 font-sans text-body text-ink-soft">
                A few lines are enough to begin. All enquiries reach the studio directly — no
                assistants, no forms disappearing into the void.
              </p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
