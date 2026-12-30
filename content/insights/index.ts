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
const articles: readonly Article[] = [
  {
    slug: "when-you-need-a-fractional-cfo",
    title: "When does a company need a fractional CFO?",
    description: "Five signs that your company has outgrown its current finance setup, and what to ask before you hire.",
    date: "2026-12-29",
    topic: "Finance leadership",
    draft: false,
    load: () => import("./when-you-need-a-fractional-cfo.mdx"),
  },
];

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
