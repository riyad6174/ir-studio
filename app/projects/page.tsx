import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected residential, commercial and hospitality projects by IR Interior Studio — from Gulshan courtyards to Dhanmondi renovations and boutique hotels in Sylhet's tea city.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — IR Interior Studio",
    description:
      "Selected residential, commercial and hospitality projects by IR Interior Studio across Dhaka and Sylhet.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        kicker="Portfolio"
        title="Selected works"
        description="A decade and a half of quiet rooms, honest materials and homes that hold their value in calm. Eight projects across Dhaka and Sylhet that we are proud to sign."
        image={{ src: "/images/hallway.jpg", alt: "" }}
      />

      <section aria-label="All projects" className="bg-cream">
        <div className="mx-auto w-full max-w-[90rem] px-5 py-section md:px-10 lg:px-16">
          <ProjectsExplorer />
        </div>
      </section>

      <CtaBand
        kicker="Your project"
        title="Yours could be next"
        text="Every project in this portfolio began as a conversation over coffee. Tell us about yours."
      />
    </>
  );
}
