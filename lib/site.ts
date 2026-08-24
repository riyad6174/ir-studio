export const SITE = {
  name: "IR Interior Studio",
  shortName: "IR",
  url: "https://ir-interior.studio",
  tagline: "Spaces shaped by light, material & intention.",
  description:
    "IR Interior Studio is a Dhaka-based interior design studio working across Dhaka and Sylhet — crafting calm, considered residential, commercial and hospitality spaces. Full-service design, custom furniture and turnkey delivery from concept to installation.",
  email: "studio@ir-interior.studio",
  phone: "+880 1712-345678",
  phoneHref: "+8801712345678",
  address: ["House 12, Road 5, Gulshan-1", "Dhaka 1212, Bangladesh"],
  hours: [
    { days: "Saturday — Wednesday", time: "10:00 — 19:00" },
    { days: "Thursday", time: "10:00 — 17:00" },
    { days: "Friday", time: "Closed" },
  ],
  founded: 2009,
  socials: [
    { label: "Facebook", href: "https://facebook.com/irinteriorbd" },
    { label: "Instagram", href: "https://instagram.com/irinteriorbd" },
    { label: "LinkedIn", href: "https://linkedin.com/company/ir-interior-studio" },
    { label: "YouTube", href: "https://youtube.com/@irinteriorbd" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/about" },
] as const;
