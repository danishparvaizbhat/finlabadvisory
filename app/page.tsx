import Link from "next/link";
import { BookingButton } from "@/components/button-link";
import { CashExplorer } from "@/components/cash-explorer";
import { FinalCta } from "@/components/final-cta";
import { HeroChart } from "@/components/hero-chart";
import { JsonLd } from "@/components/json-ld";
import { Portrait } from "@/components/portrait";
import { ServiceGlyph } from "@/components/service-glyph";
import { aiInFinance, cashExplorer, faqs, founderIntro, hero, industries, problems, process, servicesIntro } from "@/content/home";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { faqPage, professionalService } from "@/lib/structured-data";

export const metadata = pageMetadata("home");

// AI in finance has its own section below the list.
const listedServices = services.filter((service) => service.id !== "ai-finance");

export default function HomePage() {
  return (
    <>
      <JsonLd data={professionalService} />
      <JsonLd data={faqPage} />

      <section aria-labelledby="hero-title" className="overflow-hidden">
        <div className="shell pt-14 md:pt-20">
          <h1 id="hero-title" className="max-w-4xl text-display">
            {hero.title}
          </h1>
          <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,38rem)_1fr] lg:items-end">
            <p className="text-xl">{hero.body}</p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 lg:justify-end">
              <BookingButton />
              <Link href={hero.secondary.href} className="text-link inline-flex min-h-11 items-center">
                {hero.secondary.label}
              </Link>
            </div>
          </div>
          <p className="mt-8 text-base text-muted">
            {site.serviceArea}.
          </p>
        </div>
        <HeroChart className="mt-6 h-48 border-b border-primary md:h-72 xl:h-80 2xl:h-[22vw]" />
      </section>

      <section aria-labelledby="problems-title" className="section">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 id="problems-title" className="text-title">
              {problems.title}
            </h2>
            <p className="mt-5 max-w-md text-xl">{problems.body}</p>
          </div>
          <ul className="border-t border-primary">
            {problems.items.map((item) => (
              <li key={item.problem} className="grid gap-2 border-b border-border py-7 md:grid-cols-2 md:gap-10">
                <p className="font-display text-xl leading-snug font-semibold text-primary">{item.problem}</p>
                <p>{item.outcome}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cash-title" className="on-dark section bg-primary-dark text-muted-on-dark">
        <div className="shell">
          <h2 id="cash-title" className="max-w-2xl text-title">
            {cashExplorer.title}
          </h2>
          <p className="mt-5 max-w-2xl text-xl">{cashExplorer.body}</p>
          <CashExplorer />
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            <BookingButton variant="light" />
            <p className="max-w-xl text-base">{cashExplorer.note}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-title" className="section bg-surface">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="services-title" className="text-title">
                {servicesIntro.title}
              </h2>
              <p className="mt-4 max-w-xl text-xl">{servicesIntro.body}</p>
            </div>
            <Link href="/services" className="text-link">
              Compare all services
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {listedServices.map((service) => (
              <li key={service.id} className="border-t border-border py-7">
                <h3 className="text-xl leading-snug">
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-block py-1 decoration-accent decoration-2 underline-offset-4 hover:underline"
                  >
                    {service.name}
                  </Link>
                </h3>
                <p className="mt-2">{service.outcome}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="founder-title" className="section border-t border-border">
        <div className="shell grid items-center gap-10 md:grid-cols-[minmax(0,18rem)_1fr] lg:gap-20">
          <div className="max-w-60 md:max-w-none">
            <Portrait sizes="(min-width: 768px) 306px, 255px" />
          </div>
          <div className="max-w-2xl">
            <h2 id="founder-title" className="text-title">
              {founderIntro.title}
            </h2>
            <p className="mt-5 mb-6 text-xl">{founderIntro.body}</p>
            <Link href={founderIntro.link.href} className="text-link">
              {founderIntro.link.label}
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="ai-title" className="section border-t border-border bg-surface">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 id="ai-title" className="text-title">
              {aiInFinance.title}
            </h2>
            <p className="mt-5 mb-6 max-w-md text-xl">{aiInFinance.body}</p>
            <Link href={aiInFinance.link.href} className="text-link">
              {aiInFinance.link.label}
            </Link>
          </div>
          <div>
            <div className="flex flex-col gap-6 border-t-4 border-accent bg-background p-6 sm:flex-row sm:items-center sm:gap-10 md:p-8">
              <ServiceGlyph id="ai-finance" className="h-24 w-40 shrink-0" />
              <p className="font-display text-2xl leading-snug font-semibold text-primary">{aiInFinance.control}</p>
            </div>
            <ul>
              {aiInFinance.areas.map((area) => (
                <li key={area.name} className="grid gap-2 border-b border-border py-7 md:grid-cols-2 md:gap-10">
                  <h3 className="text-xl leading-snug">{area.name}</h3>
                  <p>{area.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-title" className="section border-t border-border">
        <div className="shell">
          <h2 id="process-title" className="text-title">
            {process.title}
          </h2>
          <ol className="mt-12 grid gap-y-10 md:grid-cols-4">
            {process.steps.map((step, index) => (
              <li
                key={step.name}
                className="relative border-l-2 border-accent pl-6 md:border-t-2 md:border-l-0 md:pt-7 md:pr-8 md:pl-0"
              >
                <h3 className="text-2xl">
                  <span className="mr-2 font-normal text-accent">{index + 1}</span>
                  {step.name}
                </h3>
                <p className="mt-3">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="industries-title" className="on-dark section bg-primary-dark text-muted-on-dark">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 id="industries-title" className="text-title">
              {industries.title}
            </h2>
            <p className="mt-5 max-w-md text-xl">{industries.body}</p>
          </div>
          <ul className="font-display text-title font-semibold tracking-tight text-primary-foreground">
            {industries.items.map((industry) => (
              <li key={industry} className="border-t border-border-on-dark py-4 last:border-b">
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="section border-t border-border bg-surface">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <h2 id="faq-title" className="text-title">
            Common questions
          </h2>
          <div className="border-t border-primary">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-xl leading-snug font-semibold text-primary [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="mt-1.5 size-4 shrink-0 stroke-accent group-open:rotate-180"
                    fill="none"
                    strokeWidth="2.5"
                  >
                    <path d="M2 5l6 6 6-6" />
                  </svg>
                </summary>
                <p className="max-w-2xl pb-6">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
