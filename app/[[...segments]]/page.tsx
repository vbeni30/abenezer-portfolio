import type { Metadata } from "next";
import CrawlableWorkIndex from "@/components/CrawlableWorkIndex";
import HomeGrid from "@/components/HomeGrid";
import Portfolio from "@/components/Portfolio";
import { PROJECTS } from "@/lib/data";
import { creativeWorkJsonLd, personJsonLd, webSiteJsonLd, workItemListJsonLd } from "@/lib/structured-data";
import { absoluteUrl, projectPath, siteConfig } from "@/lib/site";

type PageProps = {
  params: Promise<{ segments?: string[] }>;
};

export async function generateStaticParams() {
  return [{ segments: [] as string[] }, ...PROJECTS.map((p) => ({ segments: ["work", p.id] }))];
}

function resolveProject(segments?: string[]) {
  if (segments?.[0] === "work" && segments[1]) {
    return PROJECTS.find((p) => p.id === segments[1]) ?? null;
  }
  return null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { segments } = await params;
  const project = resolveProject(segments);
  const base = siteConfig.url.replace(/\/$/, "");
  const og = siteConfig.ogImage;
  const ogImageUrl = absoluteUrl(og.path);

  if (project) {
    const path = projectPath(project.id);
    const title = `${project.name} — ${project.kind}`;
    const image = absoluteUrl(`/img/${project.hero || project.cover}.webp`);
    return {
      title: { absolute: title },
      description: project.line,
      alternates: { canonical: `${base}${path}` },
      openGraph: {
        title,
        description: project.line,
        type: "article",
        url: `${base}${path}`,
        images: [{ url: image, width: 1600, height: 1000, alt: project.name }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description: project.line,
        images: [image],
      },
    };
  }

  return {
    title: siteConfig.title,
    description: siteConfig.description,
    keywords: [...siteConfig.keywords],
    alternates: { canonical: base },
    openGraph: {
      title: siteConfig.title,
      description: siteConfig.description,
      type: "website",
      url: base,
      images: [
        {
          url: ogImageUrl,
          width: og.width,
          height: og.height,
          alt: og.alt,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.title,
      description: siteConfig.description,
      images: [ogImageUrl],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { segments } = await params;
  const project = resolveProject(segments);
  const jsonLd = project
    ? [personJsonLd(), creativeWorkJsonLd(project.id)].filter(Boolean)
    : [personJsonLd(), webSiteJsonLd(), workItemListJsonLd()];

  const isHome = !project;

  return (
    <>
      {isHome && (
        <>
          <link rel="preload" href="/img/gela-shelf.webp" as="image" type="image/webp" />
          <link rel="preload" href="/img/abol-store.webp" as="image" type="image/webp" />
        </>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CrawlableWorkIndex />
      <Portfolio homeGrid={isHome ? <HomeGrid /> : undefined} />
    </>
  );
}