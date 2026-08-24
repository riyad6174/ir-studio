# IR Interior Studio

A production-quality marketing website for a premium interior design studio, built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4** and **React 19**.

The visual system follows the in-repo design references (`DESIGN.md`, `code.html`): an "Organic Minimalist Editorial" language — warm cream canvas, deep charcoal immersive sections, vibrant green accents, Playfair Display headlines with Inter body copy, sharp architectural blocks with pill-shaped interactive elements, and numbered editorial section badges.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (Turbopack)
npm run start   # serve production build
npx eslint .    # lint
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero, studio intro, selected work, services, philosophy + stats, craft details, testimonials, CTA |
| `/projects` | Filterable editorial project grid (Residential / Commercial / Hospitality) |
| `/projects/[slug]` | Project detail — overview, concept, gallery, next project, related work (SSG) |
| `/services` | Signature services, additional services, process |
| `/about` | Story, values, team, recognition |
| `/contact` | Contact details + validated enquiry form |

## Architecture

```
app/                  # routes, layout, metadata, sitemap, robots, icon
components/
  layout/             # navbar (client), footer, page header
  ui/                 # container, button, reveal, section heading, icons
  home/               # hero, intro, featured projects, services preview, …
  projects/           # project card, explorer (filter), related projects
  contact/            # enquiry form (client)
lib/                  # site config, projects, services, testimonials, studio data
public/images/        # local imagery (swap with client assets when available)
```

### Notes

- Only four components ship JavaScript (`navbar`, `newsletter form`, `contact form`, `reveal`); everything else is a server component.
- Scroll animations use a dependency-free `IntersectionObserver` `Reveal` primitive and respect `prefers-reduced-motion`; a `<noscript>` fallback keeps content visible without JS.
- Project content lives in `lib/projects.ts` — add a new object there and the listing, detail route, sitemap and navigation update automatically.
- All imagery is local under `public/images` and served through `next/image` with explicit `sizes`.
