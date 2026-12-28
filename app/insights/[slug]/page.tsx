import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/final-cta";
import { founder } from "@/content/about";
import { getArticle, getArticles } from "@/content/insights";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    ...buildMetadata({
      path: `/insights/${article.slug}`,
      title: article.title,
      description: article.description,
      image: article.slug,
      article: { publishedTime: article.date },
    }),
    ...(article.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const { default: Body } = await article.load();

  return (
    <>
      <article className="shell pt-10 pb-24 md:pt-16">
        <Link href="/insights" className="text-link inline-flex min-h-11 items-center">
          All insights
        </Link>
        {article.draft ? (
          <p className="mt-4 max-w-2xl border-2 border-dashed border-error bg-surface px-4 py-3 text-error">
            <strong>Draft.</strong> This article is hidden in production.
          </p>
        ) : null}
        <header className="mt-6 mb-10 max-w-3xl border-b border-border pb-8">
          <h1 className="text-title">{article.title}</h1>
          <p className="mt-5 text-xl">{article.description}</p>
          <p className="mt-5 text-base text-muted">
            {founder.name}, <time dateTime={article.date}>{formatDate(article.date)}</time>
          </p>
        </header>
        <div className="prose">
          <Body />
        </div>
      </article>
      <FinalCta />
    </>
  );
}
