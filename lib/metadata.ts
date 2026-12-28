import type { Metadata } from "next";
import { pages, site, type PageKey } from "@/content/site";

/** Address of a link preview picture. The version makes other sites fetch a changed picture. */
export const previewImagePath = (slug: string) => `/og/${slug}-${site.previewVersion}`;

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
  /** Page key or article slug that the social image belongs to. */
  image: string;
  article?: { publishedTime: string };
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  const images = [{ url: previewImagePath(image), width: 1200, height: 630, alt: fullTitle }];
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
