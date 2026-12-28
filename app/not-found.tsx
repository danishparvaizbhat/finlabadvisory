import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { ChartMotif } from "@/components/chart-motif";
import { PageHeader } from "@/components/page-header";
import { mainNav } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found | FinLab Advisory",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageHeader title="This page doesn’t balance.">
        <p>We looked for it and came up short. The address may be mistyped, or the page may have moved.</p>
      </PageHeader>
      <div className="shell flex flex-wrap items-center gap-x-8 gap-y-3 pb-12">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        {mainNav.map((item) => (
          <Link key={item.href} href={item.href} className="text-link inline-flex min-h-11 items-center">
            {item.label}
          </Link>
        ))}
      </div>
      <ChartMotif className="h-56 md:h-72" />
    </>
  );
}
