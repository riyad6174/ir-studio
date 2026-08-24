import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const DETAILS = [
  {
    src: "/images/sofa-detail.jpg",
    alt: "Close detail of tailored upholstery stitching on a sofa",
    caption: "Bouclé · hand-tailored seam",
  },
  {
    src: "/images/bath-marble.jpg",
    alt: "Honed marble surface in a bathroom",
    caption: "Marble · honed, unfilled",
  },
  {
    src: "/images/chair-art.jpg",
    alt: "Sculptural chair beside a framed work",
    caption: "Oak · steam-bent frame",
  },
  {
    src: "/images/plant-shadow.jpg",
    alt: "Plant shadow falling on a plaster wall",
    caption: "Plaster · lime wash",
  },
];

export function GalleryStrip() {
  return (
    <section aria-label="Material and craft details">
      <Container className="pb-section">
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4 lg:gap-8">
          {DETAILS.map((detail, i) => (
            <Reveal key={detail.src} variant="clip" delay={i * 120} className="group">
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={detail.src}
                    alt={detail.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="mt-4 font-sans text-caption uppercase text-stone transition-colors duration-300 group-hover:text-moss">
                  {detail.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
