export type ProjectCategory = "Residential" | "Commercial" | "Hospitality";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: ProjectCategory;
  scope: string;
  area: string;
  duration: string;
  status: string;
  services: string[];
  materials: string[];
  description: string;
  longDescription: string[];
  concept: { title: string; text: string };
  heroImage: ProjectImage;
  images: ProjectImage[];
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "the-courtyard-house",
    title: "The Courtyard House",
    location: "Gulshan, Dhaka",
    year: "2025",
    category: "Residential",
    scope: "Full interior architecture & furnishing",
    area: "4,400 sq ft",
    duration: "14 months",
    status: "Completed",
    services: ["Interior architecture", "Custom furniture", "Lighting design"],
    materials: ["Burma teak", "Lime plaster", "Honed marble", "Blackened steel"],
    description:
      "A family home organised around a quiet internal courtyard, where every room borrows light and calm from the garden at its centre.",
    longDescription: [
      "The Courtyard House sits on a densely planted corner plot in Gulshan's residential quarter. The original layout was dark and cellular; our brief was to open the ground floor into one continuous living landscape while giving a joint family places to retreat. We reorganised the plan around a new internal courtyard, so that every principal room faces greenery rather than the street.",
      "A restrained palette of Burma teak, lime plaster and honed marble carries the architecture. Custom joinery was designed and fabricated in our own workshop — including a twelve-metre storage wall that conceals service spaces and lets the living areas remain visually silent. Layered lighting keeps the house legible from bright mornings to late evenings, planned around the city's real power conditions rather than against them.",
    ],
    concept: {
      title: "A garden as the centre of gravity",
      text: "Rather than pushing the building to the edges of the plot, we pulled the garden into its heart. Circulation wraps the courtyard in a slow promenade — glimpses of leaves and moving light replace corridors, and the boundary between inside and out dissolves at the threshold of every room.",
    },
    heroImage: {
      src: "https://images.pexels.com/photos/32177974/pexels-photo-32177974.png",
      alt: "Modern living room with layered lighting and a calm, neutral palette",
    },
    images: [
      {
        src: "/images/kitchen-white.jpg",
        alt: "Bright kitchen with white cabinetry and a central island",
        caption: "Kitchen — teak & composite stone",
      },
      {
        src: "/images/loft-kitchen.jpg",
        alt: "Open-plan kitchen and dining space with warm wood tones",
        caption: "Dining area facing the courtyard",
      },
      {
        src: "/images/apt-bright.jpg",
        alt: "Airy living space with pale upholstery and natural light",
        caption: "Garden living room",
      },
    ],
    featured: true,
  },
  {
    slug: "casa-verde",
    title: "The Brick House",
    location: "Dhanmondi, Dhaka",
    year: "2024",
    category: "Residential",
    scope: "Renovation & interior design",
    area: "2,600 sq ft",
    duration: "9 months",
    status: "Completed",
    services: ["Renovation", "Space planning", "Furnishing"],
    materials: ["Exposed brick", "Cane", "Teak", "Terracotta"],
    description:
      "A 1980s family home reimagined for slow city living — exposed brick, woven cane and rooms that breathe with the garden outside.",
    longDescription: [
      "The Brick House occupies two floors of a 1980s family building in Dhanmondi, with balconies opening toward old mango trees. The renovation protected the building's bones — original floors, high ceilings and the brick that gives the house its name — while rewiring the plan for a family that lives between Dhaka and Sylhet.",
      "Our approach paired restoration with light intervention. New elements are legible but quiet: a cane-lined study inserted behind the staircase, rattan screens that filter the afternoon sun, and a custom dining table in local teak. Nearly all furniture was made in our own workshop, keeping the project's footprint — and its character — firmly local.",
    ],
    concept: {
      title: "Restraint between old and new",
      text: "Every intervention had to earn its place against forty years of family history. We worked with a simple rule: original fabric stays, new fabric whispers. The result reads less like a renovation and more like the house simply exhaling after decades of holding its breath.",
    },
    heroImage: {
      src: "https://images.pexels.com/photos/8146336/pexels-photo-8146336.jpeg",
      alt: "Brick house living interior with warm textures and a cream sofa",
    },
    images: [
      {
        src: "/images/plant-shadow.jpg",
        alt: "Plant shadows falling across a soft white wall",
        caption: "Afternoon light, west sitting room",
      },
      {
        src: "/images/nook.jpg",
        alt: "Cosy reading corner with layered textiles",
        caption: "Reading nook off the study",
      },
      {
        src: "/images/armchair.jpg",
        alt: "Sculptural armchair in a quiet plaster room",
        caption: "Entrance hall",
      },
    ],
    featured: true,
  },
  {
    slug: "the-atelier-residence",
    title: "The Painter's Loft",
    location: "Uposhohor, Sylhet",
    year: "2024",
    category: "Residential",
    scope: "Interior architecture & custom furniture",
    area: "2,000 sq ft",
    duration: "8 months",
    status: "Completed",
    services: ["Interior architecture", "Custom furniture", "Lighting design"],
    materials: ["Garjan wood", "Patinated brass", "Wool bouclé", "Micro-cement"],
    description:
      "A painter's studio and living space where a double-height workroom, a sculptural stair and brass light studies turn daily life into a work in progress.",
    longDescription: [
      "Our client is a painter who needed her home and studio to share air without sharing noise. The Painter's Loft stacks these worlds vertically: a calm, panelled lower floor for living, and a north-lit double-height workroom above, connected by a new open stair in garjan wood and patinated brass.",
      "Light was treated as a material. A continuous brass track system draws a fine line through both levels, while movable floor lamps pool warmth exactly where work happens. Furniture was designed around the painting cycle — deep bouclé seating that survives pigment, washable micro-cement floors, and a dining table that doubles as a stretching bench on opening days.",
    ],
    concept: {
      title: "Living inside the work",
      text: "The home had to behave like a studio first and a residence second — but without ever feeling like a workplace. We let the studio's logic set the geometry, then softened it with wool, warm timber and a palette drawn directly from the client's own pigments.",
    },
    heroImage: {
      src: "/images/stair-living.jpg",
      alt: "Double-height living space with a sculptural staircase and tall windows",
    },
    images: [
      {
        src: "/images/hallway.jpg",
        alt: "Minimal hallway with warm wood and soft light",
        caption: "Gallery corridor",
      },
      {
        src: "/images/chair-art.jpg",
        alt: "Single chair and framed artwork against a quiet wall",
        caption: "Study corner",
      },
      {
        src: "/images/bed-neutral.jpg",
        alt: "Serene bedroom in layered neutral textiles",
        caption: "Main bedroom",
      },
    ],
  },
  {
    slug: "oak-and-stone",
    title: "Teak & Stone",
    location: "Uttara, Dhaka",
    year: "2023",
    category: "Residential",
    scope: "Ground-up interior for new duplex",
    area: "3,450 sq ft",
    duration: "11 months",
    status: "Completed",
    services: ["Interior architecture", "Material selection", "Furnishing"],
    materials: ["Quarter-sawn teak", "Granite", "Bronze", "Linen"],
    description:
      "A duplex new-build composed from two honest materials — quarter-sawn teak and granite — balanced by soft linen and quiet bronze details.",
    longDescription: [
      "Teak & Stone was designed in parallel with the architecture, allowing interiors and structure to be developed as one gesture. The duplex steps down a gentle slope in Uttara Sector 7, and the interior follows: ceilings drop at entries, lift at living spaces, and frame the sky through full-height glazing.",
      "We kept the material count deliberately low so light could do the decorating. Teak runs unbroken from floor to ceiling across two levels; granite anchors the hearths and wet areas. Bronze — the only metal in the house — appears only where hands touch: pulls, rails, and the edge of the kitchen island.",
    ],
    concept: {
      title: "Two materials, one atmosphere",
      text: "Limiting ourselves to teak and stone forced every decision through a single lens. The discipline produced rooms that feel inevitable — as if the house could not have been made of anything else.",
    },
    heroImage: {
      src: "https://images.pexels.com/photos/38195492/pexels-photo-38195492.jpeg",
      alt: "Living space with teak furniture and stone textures in soft daylight",
    },
    images: [
      {
        src: "/images/sofa-modern.jpg",
        alt: "Modern sofa in a light-filled living room",
        caption: "Double-height living room",
      },
      {
        src: "/images/warm-lamp.jpg",
        alt: "Warm lamplight across an evening living space",
        caption: "Evening, library corner",
      },
      {
        src: "/images/dining.jpg",
        alt: "Dining table set for a meal in soft daylight",
        caption: "Teak dining room",
      },
    ],
    featured: true,
  },
  {
    slug: "the-minimalist-apartment",
    title: "The Minimalist Apartment",
    location: "Bashundhara R/A, Dhaka",
    year: "2023",
    category: "Residential",
    scope: "Full renovation & furnishing",
    area: "1,300 sq ft",
    duration: "6 months",
    status: "Completed",
    services: ["Renovation", "Space planning", "Custom furniture"],
    materials: ["Plaster", "White ash", "Alabaster", "Wool"],
    description:
      "A compact three-bedroom apartment edited down to essentials — one moving wall, three storage volumes, and rooms that feel twice their size.",
    longDescription: [
      "The brief was radical simplicity for a 1,300 sq ft apartment in Bashundhara. Rather than adding, we removed: a partition wall came out to join kitchen and living into one enfilade, and three full-height storage volumes now absorb everything that used to clutter the plan.",
      "Surfaces are almost entirely plaster and white ash, detailed with shadow gaps so the volumes appear to float. Alabaster pendants glow like paper lanterns at dusk. The apartment proves that minimalism is not about absence — it is about giving a small number of good things enough room to be seen.",
    ],
    concept: {
      title: "Edited, not emptied",
      text: "We treated the apartment as an editing exercise. Each object that remained had to justify its footprint; everything else was designed a hidden home behind flush ash doors.",
    },
    heroImage: {
      src: "/images/bed-minimal.jpg",
      alt: "Minimal bedroom with a low bed and soft neutral bedding",
    },
    images: [
      {
        src: "/images/bed-white.jpg",
        alt: "Crisp white bed linens in morning light",
        caption: "Master bedroom",
      },
      {
        src: "/images/bath-marble.jpg",
        alt: "Bathroom in pale marble with a freestanding basin",
        caption: "Bathroom — honed marble",
      },
      {
        src: "/images/chair-art.jpg",
        alt: "Chair and artwork in a minimal corner",
        caption: "Reading corner",
      },
    ],
  },
  {
    slug: "heritage-residence",
    title: "Heritage Residence",
    location: "Amberkhana, Sylhet",
    year: "2022",
    category: "Residential",
    scope: "Heritage restoration & interior design",
    area: "4,950 sq ft",
    duration: "16 months",
    status: "Completed",
    services: ["Restoration", "Interior design", "Custom furniture"],
    materials: ["Sal wood", "Marble", "Silk damask", "Antique brass"],
    description:
      "A 1930s family home brought gently into the present — restored sal wood, museum-grade colour, and rooms that honour a century of gatherings.",
    longDescription: [
      "Heritage Residence is a protected family home in Sylhet's old quarter, and the project moved at the speed of conservation. Original sal-wood floors were repaired plank by plank, plaster cornices recast from surviving fragments, and the courtyard pavilion rebuilt using the same brick bonds as the main house.",
      "Inside, we layered the rooms the way they had been used for generations — formal front rooms for receiving guests, a deep verandah for living, and a jewel-box dining room in oxblood silk. New furniture was designed only where antiques could not answer: a marble-topped kitchen island and a family of brass lamps cast from a surviving original.",
    ],
    concept: {
      title: "Continuity, not costume",
      text: "The goal was never to freeze the house in 1930, nor to modernise it into anonymity. Each room answers its own era while speaking quietly to the next — a conversation a century long.",
    },
    heroImage: {
      src: "/images/moody-bed.jpg",
      alt: "Bedroom with navy upholstered bed, orange accents and large artwork",
    },
    images: [
      {
        src: "/images/apt-warm.jpg",
        alt: "Warm living room with wood floors and layered textiles",
        caption: "Verandah drawing room",
      },
      {
        src: "/images/gold-bed.jpg",
        alt: "Guest bedroom with brass accents and layered lighting",
        caption: "Garden guest suite",
      },
      {
        src: "/images/bright-living.jpg",
        alt: "Bright sitting room with tall windows",
        caption: "Morning room",
      },
    ],
  },
  {
    slug: "the-glass-house",
    title: "The Glass House",
    location: "Banani, Dhaka",
    year: "2022",
    category: "Commercial",
    scope: "Workplace concept & interior design",
    area: "12,400 sq ft",
    duration: "10 months",
    status: "Completed",
    services: ["Workplace design", "Lighting design", "Furnishing"],
    materials: ["Glass", "Powder-coated steel", "Sisal", "Recycled teak"],
    description:
      "A software company's headquarters inside a glass-fronted tower — 12,400 sq ft of workspace that behaves like a garden, not an office.",
    longDescription: [
      "The Glass House is the Banani headquarters of a growing software company, set on two glazed floors above the city. Our task was to make twelve thousand square feet of transparency feel calm, private where it matters, and unmistakably not an office.",
      "We organised the floor as a landscape of islands — acoustically rated pods in recycled teak, sisal-lined focus rooms, and a 30-metre library spine that doubles as the main circulation route. Lighting follows the sun: a tunable system shifts colour temperature through the day, backed by a full inverter plan so the office never breaks stride during load-shedding.",
    ],
    concept: {
      title: "An office that behaves like a garden",
      text: "Transparency was the building's given, so we designed for edges instead of walls. Every island has a sunny side and a shaded side, and people move through the plan the way they would through a park — along paths, past landmarks, toward light.",
    },
    heroImage: {
      src: "/images/hallway.jpg",
      alt: "Long minimal corridor with glass and warm wood",
    },
    images: [
      {
        src: "/images/lobby.jpg",
        alt: "Double-height lobby with warm hospitality feel",
        caption: "Arrival lobby",
      },
      {
        src: "/images/sofa-grey.jpg",
        alt: "Grey modular seating in an open workspace",
        caption: "Collaboration island",
      },
      {
        src: "/images/bed-rattan.jpg",
        alt: "Quiet room with rattan headboard and soft light",
        caption: "Rest room",
      },
    ],
  },
  {
    slug: "urban-calm",
    title: "Urban Calm",
    location: "Khadimnagar, Sylhet",
    year: "2021",
    category: "Hospitality",
    scope: "Boutique hotel concept & interiors",
    area: "24,700 sq ft",
    duration: "18 months",
    status: "Completed",
    services: ["Hospitality design", "Custom furniture", "Material selection"],
    materials: ["Terrazzo", "Teak", "Bouclé", "Smoked glass"],
    description:
      "A 42-key boutique hotel beside Sylhet's tea gardens, where terrazzo, teak and smoked glass turn the noise of the city down to a murmur.",
    longDescription: [
      "Urban Calm is a 42-key boutique hotel developed with a Sylhet operator who wanted hospitality without theatre. The concept — calm as a luxury — shapes everything from the acoustic ceiling in the lobby to the weight of the door pulls, and from the tea-court courtyard to the views toward the gardens.",
      "Guest rooms are composed like small apartments around a teak bed wall, with terrazzo vanities and smoked-glass bathrooms that borrow daylight from the bedrooms. Custom furniture was fabricated for all public areas, including a 14-metre reception counter cast as a single terrazzo monolith.",
    ],
    concept: {
      title: "Calm as a luxury",
      text: "In a city of loud lobbies, we designed a hotel that whispers. Muted materials, low horizontal lines and acoustic softness lower the pulse from street to suite — the quietest room in Sylhet, 42 times over.",
    },
    heroImage: {
      src: "/images/sofa-grey.jpg",
      alt: "Grey tailored sofa in a calm hotel lounge",
    },
    images: [
      {
        src: "/images/bed-rattan.jpg",
        alt: "Hotel guest room with woven headboard and soft textiles",
        caption: "King suite",
      },
      {
        src: "/images/bed-white.jpg",
        alt: "White bed linens in a serene guest room",
        caption: "Corner room",
      },
      {
        src: "/images/warm-lamp.jpg",
        alt: "Lamplit lounge corner in the evening",
        caption: "Library bar",
      },
    ],
    featured: true,
  },
];

export const PROJECT_CATEGORIES: Array<ProjectCategory | "All"> = [
  "All",
  "Residential",
  "Commercial",
  "Hospitality",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((project) => project.featured);
}

export function getRelatedProjects(current: Project, count = 2): Project[] {
  const sameCategory = PROJECTS.filter(
    (project) => project.slug !== current.slug && project.category === current.category,
  );
  const others = PROJECTS.filter(
    (project) => project.slug !== current.slug && project.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, count);
}
