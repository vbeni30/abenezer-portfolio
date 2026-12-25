# Abenezer Demissew — portfolio (Next.js)

Graphic designer portfolio, ported from the original static site to [Next.js](https://nextjs.org/) with the same layout, hash routing (`#gela`, `#work`, etc.), GSAP transitions, and Lenis smooth scroll.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set `NEXT_PUBLIC_SITE_URL` to your production URL (for canonical URLs, Open Graph, `sitemap.xml`, and JSON-LD).

## Build

```bash
npm run build
npm start
```

## Project layout

| Path | Role |
|------|------|
| `app/` | Next.js App Router (`layout.tsx`, `page.tsx`, styles) |
| `components/Portfolio.tsx` | Page markup (matches original `index.html`) |
| `lib/init-portfolio.ts` | Client behaviour (grid, filters, case studies, animations) |
| `lib/data.ts`, `lib/meta.ts` | Project content and image dimensions |
| `public/img`, `public/vid` | Portfolio media |

The legacy static files (`index.html`, `css/`, `js/`) are kept for reference; the app serves from `app/` and `public/` only.