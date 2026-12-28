import Link from "next/link";
import { FinalCta } from "@/components/final-cta";
import { PageHeader } from "@/components/page-header";
import { ServiceGlyph } from "@/components/service-glyph";
import { serviceBoundary, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("services");

function List({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="text-xl">{title}</h3>
      <ul className="mt-3">
        {items.map((item) => (
          <li key={item} className="border-t border-border py-2.5">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Finance support, matched to the gap you have.">
        <p>Take one service or combine several. Each section shows who it suits, what is included and what you receive.</p>
      </PageHeader>

      <nav aria-label="Services on this page" className="shell pb-16">
        <ul className="grid gap-x-10 border-t border-primary pt-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id}>
              <Link href={`#${service.id}`} className="text-link inline-flex min-h-11 items-center">
                {service.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          aria-labelledby={`${service.id}-title`}
          className={`border-t border-border py-16 md:py-24 ${index % 2 === 0 ? "bg-surface" : ""}`}
        >
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <div>
              <ServiceGlyph id={service.id} className="mb-8 h-24 w-40" />
              <h2 id={`${service.id}-title`} className="text-title">
                {service.name}
              </h2>
              <p className="mt-4 text-xl">{service.outcome}</p>
            </div>
            <div>
              <h3 className="text-xl">Who it suits</h3>
              <p className="mt-3 max-w-2xl">{service.suits}</p>
              <div className="mt-9 grid gap-9 md:grid-cols-2 md:gap-12">
                <List title="What is included" items={service.included} />
                <List title="Typical deliverables" items={service.deliverables} />
              </div>
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="boundary-title" className="border-t border-border py-14">
        <div className="shell grid gap-4 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <h2 id="boundary-title" className="text-2xl">
            What we don&rsquo;t do
          </h2>
          <p className="max-w-2xl">{serviceBoundary}</p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
