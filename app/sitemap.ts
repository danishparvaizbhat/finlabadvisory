import type { MetadataRoute } from "next";
import { getArticles } from "@/content/insights";
import { privacy } from "@/content/privacy";
import { pages, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles().filter((article) => !article.draft);
  const paths: string[] = [pages.home.path, pages.services.path, pages.about.path, pages.contact.path];
  if (articles.length > 0) paths.push(pages.insights.path);
  if (!privacy.draft) paths.push(pages.privacy.path);

  return [
    ...paths.map((path) => ({ url: new URL(path, site.url).href })),
    ...articles.map((article) => ({
      url: `${site.url}/insights/${article.slug}`,
      lastModified: article.date,
    })),
  ];
}
