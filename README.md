# Beyond The School Wall — Homepage

The BTSW marketing homepage, built from the approved BTSW design (palette,
typography, layout and copy), with a cinematic layer of moving imagery, reveals
and scroll-driven galleries.

## Stack

| | Version |
| --- | --- |
| Next.js (App Router, Turbopack, Cache Components) | 16.5 |
| React | 19.3 |
| TypeScript | 5 (strict) |
| Tailwind CSS | 4.3 (CSS-first config in `globals.css`) |
| Framer Motion | 14 |
| Lucide React | 1.x |
| ESLint | 10 + `eslint-config-next` |

Node.js 20.9+ is required (developed on Node 22).

## Run locally

```bash
npm install
```

```bash
cp .env.example .env.local   # optional — every variable has a default
```

```bash
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run lint                 # ESLint
```

```bash
npm run build && npm start   # production build + server
```

## Environment variables

All optional and **public** (`NEXT_PUBLIC_*` is bundled into the browser — never
put secrets here). See `.env.example`.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata / Open Graph | `http://localhost:3000` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp CTAs (`wa.me` links) | `2349016498377` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `mailto:` CTAs | `beyondtheschoolwallng@gmail.com` |
| `NEXT_PUBLIC_YOUTUBE_URL` | "Watch Live Classes" + footer | `https://www.youtube.com/@beyondtheschoolwall` |
| `NEXT_PUBLIC_TELEGRAM_URL` | Footer Telegram link — hidden until set | — |
| `NEXT_PUBLIC_PORTAL_URL` | "Portal" / "Login" header links — hidden until set | — |

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # fonts (Poppins + Inter), metadata, skip link, MotionProvider
│   ├── page.tsx              # composes the homepage sections
│   ├── globals.css           # Tailwind v4 @theme design tokens
│   └── icon.svg              # favicon (BTSW mark)
├── components/
│   ├── layout/               # Navbar, Footer, MotionProvider
│   ├── sections/             # one file per homepage section
│   │   ├── HeroSection.tsx         # headline + 3 auto-scrolling image columns, parallax
│   │   ├── StatsBar.tsx            # count-up stats
│   │   ├── FeaturedSection.tsx     # "Our Programs" — four pillar cards
│   │   ├── PhilosophySection.tsx   # parallax photo collage + values
│   │   ├── CompetitionSection.tsx  # tabbed tracks driving a cross-fading Ken Burns stage
│   │   ├── SimulationsSection.tsx  # featured simulation + auto-moving games carousel
│   │   ├── GallerySection.tsx      # pinned, scroll-driven horizontal cinematic gallery
│   │   ├── SchoolsSection.tsx      # tabbed school programmes + partner marquee
│   │   ├── TestimonialsSection.tsx
│   │   └── CTASection.tsx
│   └── ui/                   # reusable primitives
│       ├── AnimatedImage.tsx       # next/image or placeholder + reveal / Ken Burns / hover zoom
│       ├── ImageCarousel.tsx       # seamless auto-moving carousel with pause control
│       ├── MediaArt.tsx            # branded photography placeholder
│       ├── ContentCard.tsx, ButtonLink.tsx, SectionHeading.tsx, Reveal.tsx,
│       └── Container.tsx, ColorBar.tsx, CountUp.tsx, Logo.tsx
├── hooks/                    # useAutoAdvance, useMediaQuery, useScrolled
├── lib/
│   ├── content.ts            # all homepage copy + image slots
│   ├── site.ts               # nav, contact config, link helpers
│   └── utils.ts
├── styles/animations.css     # compositor-only marquee loops, masks, film grain
└── types/index.ts
public/
├── images/                   # photography goes here — see images/README.md
├── icons/
└── fonts/
```

## Editing content

- **Copy** lives in `src/lib/content.ts`; navigation and contact details in `src/lib/site.ts`.
- **Photography:** see `public/images/README.md`. Until a slot has a `src`, it renders a
  branded placeholder in its brand colour.
- **Colours / fonts** are tokens in `src/app/globals.css` (`bg-forest`, `text-mint`,
  `bg-coral`, `font-display`, …).

## Design notes

- **Palette (from the design):** forest `#0E2A21`, night `#0A1F18`, brand green `#1A7A52`,
  mint `#4FD08B`, mist `#F4F7F5`; logo accents coral `#F25A5A`, sun `#FFC93C`,
  sky `#1DB4EE`, leaf `#2DBE6C`, sage `#8FD3B6`.
- **Type:** Poppins (display, 500–700) over Inter (body), self-hosted via `next/font`.
- **Motion:** infinite loops (hero columns, marquees) are CSS transform animations so they
  run on the compositor; entrance, scroll-linked, tab and gallery motion use Framer Motion.
  All auto-moving content has a pause control and stops for `prefers-reduced-motion`
  (the pinned gallery becomes a swipeable strip, tracks stop auto-advancing).

## Links and CTAs

There are no dead links: nav items go to sections on the page; enquiry CTAs open
WhatsApp with a pre-filled message or an email with a subject line; "Watch Live Classes"
opens the YouTube channel. The Portal/Login and Telegram links appear only once their
URLs are configured.
