import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { getArticles } from "@/content/insights";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

// An empty index has nothing for search engines yet.
export const metadata: Metadata = {
  ...pageMetadata("insights"),
  ...(getArticles().length === 0 ? { robots: { index: false, follow: true } } : {}),
};

export default function InsightsPage() {
  const articles = getArticles();
  return (
    <>
      <PageHeader title="Practical finance notes for people who run companies.">
        <p>Plain-language articles on cash, forecasting, the close and board reporting.</p>
      </PageHeader>
      <div className="shell pb-24">
        {articles.length === 0 ? (
          <div className="border-t border-primary pt-8">
            <h2 className="text-2xl">The first article is on its way.</h2>
            <p className="mt-3 max-w-xl">
              In the meantime, see how we help with cash flow, forecasting and reporting on the{" "}
              <Link href="/services" className="text-link">
                services page
              </Link>
              .
            </p>
          </div>
        ) : (
          <ul className="border-t border-primary">
            {articles.map((article) => (
              <li key={article.slug} className="grid gap-3 border-b border-border py-8 lg:grid-cols-[1fr_3fr] lg:gap-16">
                <p className="text-base text-muted">
                  {article.topic}
                  <br />
                  <time dateTime={article.date}>{formatDate(article.date)}</time>
                </p>
                <div>
                  <h2 className="text-2xl">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="decoration-accent decoration-2 underline-offset-4 hover:underline"
                    >
                      {article.title}
                    </Link>
                    {article.draft ? <span className="ml-3 font-sans text-base text-error">Draft</span> : null}
                  </h2>
                  <p className="mt-2 max-w-2xl">{article.description}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
