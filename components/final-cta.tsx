import { finalCta } from "@/content/home";
import { BookingButton } from "./button-link";
import { ChartMotif } from "./chart-motif";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="on-dark overflow-hidden bg-primary-dark text-muted-on-dark">
      <div className="shell grid gap-x-16 pt-16 md:pt-24 lg:grid-cols-2 lg:items-end">
        <div className="pb-12 md:pb-24">
          <h2 id="cta-title" className="text-title">
            {finalCta.title}
          </h2>
          <p className="mt-5 mb-8 max-w-lg text-xl">{finalCta.body}</p>
          <BookingButton variant="light" />
        </div>
        <ChartMotif tone="dark" className="h-44 md:h-64 lg:h-80" />
      </div>
    </section>
  );
}
