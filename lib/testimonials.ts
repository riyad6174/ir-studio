export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  project: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "IR understood our house better than we did. They gave us back rooms we thought were lost to darkness — and somehow the finished home feels calmer than the day we first viewed it.",
    name: "Farhana & Tanvir Rahman",
    role: "Private clients",
    project: "The Courtyard House",
  },
  {
    quote:
      "Every decision came with a reason. Nothing in this apartment is decorative for its own sake, yet guests always ask who designed it.",
    name: "Nusrat Jahan",
    role: "Homeowner",
    project: "The Minimalist Apartment",
  },
  {
    quote:
      "They translated ‘calm as a luxury’ into 42 rooms without repeating themselves once. Our guests notice the quiet before they notice the design — exactly the brief.",
    name: "Shahidul Alam",
    role: "Managing Director, Sylhet Hospitality Group",
    project: "Urban Calm",
  },
  {
    quote:
      "The team ran a sixteen-month restoration with the precision of a watchmaker and the patience of a craftsman. My grandfather's house simply feels like itself again.",
    name: "Rezwana Karim",
    role: "Private client",
    project: "Heritage Residence",
  },
];
