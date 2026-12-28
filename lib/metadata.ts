import type { Metadata } from "next";
import { pages, site, type PageKey } from "@/content/site";

export function buildMetadata({
  path,
  title,
  description,
  image,
  article,
}: {
  path: string;
  title: string;
  description: string;
  /** Last segment of the social image address, /og/<image>. */
  image: string;
  article?: { publishedTime: string };
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  const images = [{ url: `/og/${image}`, width: 1200, height: 630, alt: fullTitle }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_CA",
      images,
      ...(article ? { type: "article", ...article } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

export const pageMetadata = (key: PageKey): Metadata => buildMetadata({ ...pages[key], image: key });
