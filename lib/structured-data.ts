import { PROJECTS } from "@/lib/data";
import { projectPath, siteConfig } from "@/lib/site";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    email: `mailto:${siteConfig.email}`,
    telephone: siteConfig.phone,
    url: siteConfig.url,
    knowsAbout: [
      "Brand identity",
      "Packaging design",
      "Poster design",
      "Web design",
    ],
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    inLanguage: siteConfig.locale,
    author: { "@type": "Person", name: siteConfig.name },
  };
}

export function workItemListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected work",
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${siteConfig.url}${projectPath(p.id)}`,
      name: p.name,
      description: p.line,
    })),
  };
}

export function creativeWorkJsonLd(projectId: string) {
  const p = PROJECTS.find((x) => x.id === projectId);
  if (!p) return null;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.name,
    description: p.line,
    dateCreated: p.year,
    author: { "@type": "Person", name: siteConfig.name },
    url: `${siteConfig.url}${projectPath(p.id)}`,
    image: `${siteConfig.url}/img/${p.hero || p.cover}.webp`,
    keywords: p.tags.join(", "),
  };
}