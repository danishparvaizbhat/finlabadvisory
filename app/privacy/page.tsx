import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { privacy } from "@/content/privacy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata("privacy"),
  ...(privacy.draft ? { robots: { index: false, follow: true } } : {}),
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy policy">
        <p>{privacy.intro}</p>
      </PageHeader>
      <div className="shell pb-24">
        {privacy.draft ? (
          <p className="mb-10 max-w-2xl border-2 border-dashed border-error bg-surface px-4 py-3 text-error">
            <strong>Draft for legal review.</strong> This policy has not been approved yet.
          </p>
        ) : null}
        <div className="prose">
          <p className="text-muted">Last updated: {privacy.lastUpdated}</p>
          {privacy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4">
                  {paragraph}
                </p>
              ))}
              {section.list ? (
                <ul className="mt-4">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
