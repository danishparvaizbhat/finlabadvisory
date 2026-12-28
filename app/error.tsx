"use client";

import { buttonClass } from "@/components/button-link";
import { PageHeader } from "@/components/page-header";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="pb-24">
      <PageHeader title="Something went wrong.">
        <p>The page didn&rsquo;t load properly. Try again, and if it keeps happening, come back a little later.</p>
      </PageHeader>
      <div className="shell">
        <button type="button" onClick={reset} className={`${buttonClass()} cursor-pointer`}>
          Try again
        </button>
      </div>
    </div>
  );
}
