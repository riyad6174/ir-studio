import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { ServicesPreview } from "@/components/home/services-preview";
import { Philosophy } from "@/components/home/philosophy";
import { GalleryStrip } from "@/components/home/gallery-strip";
import { Testimonials } from "@/components/home/testimonials";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <FeaturedProjects />
      <ServicesPreview />
      <Philosophy />
      <GalleryStrip />
      <Testimonials />
      <CtaBand />
    </>
  );
}
