import type { ComponentType } from "react";

export type Article = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2027-01-15". */
  date: string;
  topic: string;
  /** Drafts show in development and are left out of production builds. */
  draft: boolean;
  load: () => Promise<{ default: ComponentType }>;
};

/*
 * Add one entry per article, for example:
 * {
 *   slug: "your-article",
 *   title: "Article title",
 *   description: "One sentence for the index and search results.",
 *   date: "2027-01-15",
 *   topic: "Cash flow",
 *   draft: true,
 *   load: () => import("./your-article.mdx"),
 * }
 */
const articles: readonly Article[] = [];

const showDrafts = process.env.NODE_ENV !== "production";

/** Articles visible in this environment, newest first. */
export function getArticles(): Article[] {
  return articles
    .filter((article) => showDrafts || !article.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((article) => article.slug === slug);
}
