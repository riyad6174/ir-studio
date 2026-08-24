export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  image: { src: string; alt: string };
  signature?: boolean;
};

export const SERVICES: Service[] = [
  {
    slug: "residential-interior-design",
    title: "Residential Interior Design",
    tagline: "Homes composed around the way you actually live",
    description:
      "From first sketch to final styling, we design complete homes — apartments, duplexes and family houses across Dhaka and Sylhet — that balance beauty with the practical rhythms of daily life. Every project begins with how you wake, cook, gather and rest, and ends with a home that feels inevitable.",
    deliverables: [
      "Concept & spatial design",
      "Custom furniture & joinery",
      "Lighting & material palettes",
      "Full furnishing & styling",
    ],
    image: {
      src: "https://images.pexels.com/photos/35802008/pexels-photo-35802008.png",
      alt: "Bright modern living room with a comfortable sofa and natural light",
    },
    signature: true,
  },
  {
    slug: "commercial-interior-design",
    title: "Commercial Interior Design",
    tagline: "Workplaces and brands with a point of view",
    description:
      "We design offices, showrooms, restaurants and café spaces that carry a brand's character in their walls. Working alongside architects and developers, we deliver interiors that perform operationally while giving people something worth arriving to.",
    deliverables: [
      "Workplace strategy",
      "Brand-led concept design",
      "Acoustic & lighting planning",
      "Procurement & installation",
    ],
    image: {
      src: "/images/lobby.jpg",
      alt: "Warm, double-height commercial lobby with soft hospitality lighting",
    },
    signature: true,
  },
  {
    slug: "turnkey-interior-solutions",
    title: "Turnkey Interior Solutions",
    tagline: "Hand us the keys — move into the finished home",
    description:
      "Our turnkey service delivers a finished, styled and ready interior under a single contract. We coordinate contractors, vendors and installers, manage procurement and timelines, and hand over a space you can live in from day one — with a transparent, itemised budget throughout.",
    deliverables: [
      "Single-point project management",
      "Procurement & logistics",
      "Contractor & vendor coordination",
      "Final styling & handover",
    ],
    image: {
      src: "https://images.pexels.com/photos/29120629/pexels-photo-29120629.jpeg",
      alt: "Finished living room ready to move in",
    },
    signature: true,
  },
  {
    slug: "space-planning",
    title: "Space Planning",
    tagline: "Plans that make small square feet feel generous",
    description:
      "We test layouts against real life — circulation, sightlines, storage, light — before a single wall moves. The result is a plan that removes friction from the day and gives every square foot of your apartment or plot a clear purpose.",
    deliverables: ["Layout studies", "Flow & circulation analysis", "Furniture plans"],
    image: {
      src: "/images/sofa-detail.jpg",
      alt: "Tailored sofa showing precise planning of a seating area",
    },
  },
  {
    slug: "custom-furniture",
    title: "Custom Furniture",
    tagline: "Pieces designed for the room they live in",
    description:
      "When the right piece does not exist, we design it. Our own workshop and a network of trusted carpenters produce bespoke furniture — from a single reading chair to full joinery packages — in seasoned teak, cane and engineered boards, engineered for years of daily use.",
    deliverables: ["Bespoke design", "Prototyping & samples", "Workshop fabrication"],
    image: {
      src: "https://images.pexels.com/photos/20557088/pexels-photo-20557088.jpeg",
      alt: "Custom TV cabinet in a warm wood finish",
    },
  },
  {
    slug: "architectural-styling",
    title: "Architectural Styling",
    tagline: "The layer that makes a home feel finished",
    description:
      "Shelves, art, textiles and objects — composed with the same rigour as the architecture behind them. We style completed spaces so they photograph beautifully and, more importantly, feel personal rather than staged.",
    deliverables: ["Art curation", "Object & textile styling", "Seasonal refreshes"],
    image: {
      src: "/images/slat-wall.jpg",
      alt: "Warm timber slat wall with styled objects",
    },
  },
  {
    slug: "lighting-design",
    title: "Lighting Design",
    tagline: "Rooms that know what time it is",
    description:
      "Light is the one material every room is made of. We design layered lighting schemes — architectural, task and atmospheric — that keep spaces legible and beautiful from bright morning to quiet midnight, and plan them around real power conditions with sensible backup.",
    deliverables: ["Lighting concepts", "Fixture specification", "Backup-ready circuit planning"],
    image: {
      src: "/images/warm-lamp.jpg",
      alt: "Warm lamplight pooling across an evening interior",
    },
  },
  {
    slug: "material-finish-selection",
    title: "Material & Finish Selection",
    tagline: "Palettes chosen by hand, not by trend",
    description:
      "Stone, timber, tile, textile, metal — we build material palettes from physical samples, tested in the light of your actual space. Local teak and cane sit comfortably beside imported stone, giving a palette with depth and longevity that photographs as well as it ages.",
    deliverables: ["Material boards", "Sample library", "Finish schedules"],
    image: {
      src: "/images/bath-marble.jpg",
      alt: "Honed marble surfaces in a quiet bathroom",
    },
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
