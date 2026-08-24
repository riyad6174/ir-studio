export type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Imtiaz Rahman",
    role: "Founding Partner · Creative Director",
    image: "/images/team-1.jpg",
    bio: "Trained in architecture at BUET, Imtiaz leads the studio's design language and every concept review.",
  },
  {
    name: "Rezaul Karim",
    role: "Founding Partner · Head of Workshop",
    image: "/images/team-2.jpg",
    bio: "Rezaul runs the studio's own workshop in Tejgaon, where every custom piece is prototyped before it reaches a client's home.",
  },
  {
    name: "Tasnim Haque",
    role: "Director of Interiors",
    image: "/images/team-3.jpg",
    bio: "Tasnim guides residential projects from concept to installation, with a particular eye for textile and colour.",
  },
  {
    name: "Arif Chowdhury",
    role: "Director of Projects",
    image: "/images/team-4.jpg",
    bio: "Arif keeps our commercial and hospitality work on time and on budget across Dhaka and Sylhet — calmly.",
  },
];

export const VALUES = [
  {
    number: "01",
    title: "Craft",
    text: "We prototype before we promise. Every custom piece is built, tested and refined in our own workshop before it is specified for a client.",
  },
  {
    number: "02",
    title: "Candour",
    text: "Honest advice, itemised budgets, and the discipline to say no — including to ourselves — when a detail does not serve the whole.",
  },
  {
    number: "03",
    title: "Care",
    text: "Homes are private places. We design with the discretion of a guest and the attention of a host, from first meeting to final handover.",
  },
];

export const PROCESS = [
  {
    number: "01",
    title: "Discover",
    text: "We listen before we draw — mapping how you live, what you keep, and what the space must solve.",
  },
  {
    number: "02",
    title: "Define",
    text: "Concepts, plans and a fixed budget are agreed together, so there are no surprises later.",
  },
  {
    number: "03",
    title: "Design",
    text: "Detailed drawings, material palettes and prototypes are refined with you in the workshop.",
  },
  {
    number: "04",
    title: "Deliver",
    text: "We manage fabrication and installation to the last hinge, then style the space for handover.",
  },
];

export const MILESTONES = [
  { year: "2009", text: "Studio founded in Dhaka by Imtiaz Rahman & Rezaul Karim." },
  { year: "2014", text: "First commission outside the capital — a Sylhet tea-garden bungalow." },
  { year: "2019", text: "Workshop expanded to full in-house furniture fabrication in Tejgaon." },
  { year: "2026", text: "240 completed projects across Dhaka, Sylhet and beyond." },
];

export const AWARDS = [
  { year: "2025", name: "Bangladesh Design Awards — Residential Interior", project: "The Courtyard House" },
  { year: "2024", name: "Dhaka Design Week — House Interior, Longlist", project: "The Brick House" },
  { year: "2023", name: "IAB Interior Award — Honourable Mention", project: "Teak & Stone" },
  { year: "2022", name: "Bangladesh Hospitality Summit — Boutique Hotel Interior", project: "Urban Calm" },
];
