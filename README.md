# NetVet Veterinary Hospital

A premium, production-ready website for a modern veterinary hospital. Built to
build trust, drive appointment bookings, and deliver an excellent mobile
experience — with a clean, scalable, fully typed codebase.

## Tech Stack

| Concern         | Choice                                  |
| --------------- | --------------------------------------- |
| Framework       | React 19 + TypeScript                   |
| Build tool      | Vite                                    |
| Styling         | Tailwind CSS (custom design tokens)     |
| Animation       | Framer Motion                           |
| Routing         | React Router (with code-splitting)      |
| Forms           | React Hook Form + Zod validation        |
| Carousel        | Embla Carousel                          |
| Icons           | Lucide                                  |
| SEO             | Custom head manager + JSON-LD schema    |

## Getting Started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # lint the codebase
```

The dev server runs at `http://localhost:5173`.

## Project Structure

```
src/
├── components/
│   ├── forms/        # Appointment & contact forms (RHF + Zod)
│   ├── layout/       # Header, Footer, EmergencyBar, Layout, ScrollToTop
│   ├── sections/     # Composable page sections (Hero, Services, FAQ, ...)
│   ├── seo/          # <Seo> head manager
│   └── ui/           # Reusable primitives (Button, Card, Section, fields, ...)
├── config/           # Central site/business configuration
├── data/             # Editable content (services, team, testimonials, FAQs)
├── lib/              # Utilities, motion variants, schemas, structured data
├── pages/            # Route-level pages
└── types/            # Shared TypeScript types
```

## Design System

Brand colors, typography, shadows, and animations are defined as design tokens
in `tailwind.config.js`. Components consume these tokens — there are no
hard-coded magic values, so re-theming is a single-file change.

## Editing Content

All marketing content lives in `src/data/` and `src/config/site.ts`. Update
business hours, contact details, services, team members, testimonials, and FAQs
there without touching component code.

## Forms

`AppointmentForm` and `ContactForm` are fully validated with Zod and accessible
by default. The submit handlers contain a clearly marked integration point —
replace the simulated request with your booking/messaging API call.

## SEO

Each route sets a unique title, meta description, Open Graph/Twitter tags,
canonical URL, and JSON-LD structured data (`VeterinaryCare`, `BreadcrumbList`,
`FAQPage`) via the `<Seo>` component. `robots.txt` and `sitemap.xml` live in
`public/`. Update the production domain in `src/config/site.ts`.

## Accessibility

- Semantic landmarks, skip link, and keyboard-navigable menus
- Visible focus rings and ARIA attributes throughout
- `prefers-reduced-motion` respected globally
- Accessible form labels, hints, and error messaging

## Deployment

The included `public/_redirects` enables SPA routing on static hosts (e.g.
Netlify). For other platforms, configure a catch-all rewrite to `index.html`.
```bash
npm run build   # outputs to dist/
```
