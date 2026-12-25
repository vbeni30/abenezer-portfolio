export const siteConfig = {
  name: "Abenezer Demissew",
  title: "Abenezer Demissew — graphic designer",
  tagline: "Brand identity, packaging, posters and websites.",
  description:
    "Portfolio of Abenezer Demissew, a graphic designer specialising in brand identity, packaging, posters and websites. Six case studies in identity, print and web.",
  role: "Graphic designer",
  email: "abenidemiss300@gmail.com",
  phone: "+251930905014",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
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
} as const;

export function projectPath(id: string) {
  return `/work/${id}`;
}