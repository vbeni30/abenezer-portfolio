/** Canonical site origin for metadata, JSON-LD, and Open Graph (always HTTPS on Vercel). */
export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) {
    return explicit.startsWith("http") ? explicit : `https://${explicit}`;
  }
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.replace(/\/$/, "");
  if (production) return `https://${production}`;
  const deployment = process.env.VERCEL_URL?.replace(/\/$/, "");
  if (deployment) return `https://${deployment}`;
  return "http://localhost:3000";
}

export function absoluteUrl(path: string) {
  const base = siteUrl();
  return path.startsWith("http") ? path : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const siteConfig = {
  name: "Abenezer Demissew",
  title: "Abenezer Demissew · graphic designer",
  tagline: "Brand identity, packaging, posters and websites.",
  description:
    "Portfolio of Abenezer Demissew, a graphic designer specialising in brand identity, packaging, posters and websites. Six case studies in identity, print and web.",
  role: "Graphic designer",
  email: "abenidemiss300@gmail.com",
  phone: "+251930905014",
  url: siteUrl(),
  locale: "en",
  keywords: [
    "graphic designer",
    "brand identity",
    "packaging design",
    "poster design",
    "web design",
    "portfolio",
    "Abenezer Demissew",
  ],
  ogImage: {
    path: "/img/og.jpg",
    width: 1200,
    height: 630,
    alt: "Abenezer Demissew logo and name on black",
  },
} as const;

export function projectPath(id: string) {
  return `/work/${id}`;
}