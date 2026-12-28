import { FinalCta } from "@/components/final-cta";
import { JsonLd } from "@/components/json-ld";
import { Portrait } from "@/components/portrait";
import { Todo } from "@/components/todo";
import { about, founder } from "@/content/about";
import { pageMetadata } from "@/lib/metadata";
import { person } from "@/lib/structured-data";

export const metadata = pageMetadata("about");

export default function AboutPage() {
  return (
    <>
      <JsonLd data={person} />
      <div className="shell grid gap-10 pt-14 pb-16 md:grid-cols-[1.7fr_1fr] md:gap-16 md:pt-24 md:pb-24">
        <div>
          <h1 className="text-display">{about.title}</h1>
          <p className="mt-7 max-w-2xl text-xl">{about.lead}</p>
          {founder.linkedIn ? (
            <p className="mt-6">
              <a href={founder.linkedIn} className="text-link">
                {founder.name} on LinkedIn
              </a>
            </p>
          ) : null}
        </div>
        <figure className="max-w-72 md:max-w-none">
          <Portrait sizes="(min-width: 768px) 33vw, 288px" priority />
          <figcaption className="mt-4">
            <span className="block font-semibold text-primary">{founder.name}</span>
            <span className="text-base text-muted">{founder.role}</span>
          </figcaption>
          {founder.headshot ? null : <Todo>add a headshot in content/about.ts.</Todo>}
        </figure>
      </div>

      <section aria-labelledby="background-title" className="section border-t border-border bg-surface">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="background-title" className="text-title">
              {about.background.title}
            </h2>
            {about.background.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-xl">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="grid gap-12">
            <div>
              <h3 className="text-xl">{about.roles.title}</h3>
              <dl className="mt-4">
                {about.roles.items.map((role) => (
                  <div key={role.name} className="border-t border-border py-3 sm:grid sm:grid-cols-2 sm:gap-6">
                    <dt className="font-semibold text-primary">{role.name}</dt>
                    <dd>{role.focus}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-xl">{about.credentials.title}</h3>
              <dl className="mt-4">
                {about.credentials.items.map((credential) => (
                  <div key={credential.name} className="border-t border-border py-3 sm:grid sm:grid-cols-2 sm:gap-6">
                    <dt className="font-semibold text-primary">{credential.name}</dt>
                    <dd>{credential.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="technology-title" className="section border-t border-border">
        <div className="shell">
          <h2 id="technology-title" className="text-title">
            {about.technology.title}
          </h2>
          <p className="mt-5 max-w-2xl text-xl">{about.technology.body}</p>
          <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
            {about.technology.groups.map((group) => (
              <div key={group.name} className="border-t-4 border-accent pt-6">
                <h3 className="text-2xl">{group.name}</h3>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-semibold text-accent">
                  {group.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <ul className="mt-6">
                  {group.work.map((item) => (
                    <li key={item} className="border-t border-border py-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="section border-t border-border bg-surface">
        <div className="shell">
          <h2 id="approach-title" className="text-title">
            {about.approach.title}
          </h2>
          <ul className="mt-10 border-t border-primary">
            {about.approach.items.map((item) => (
              <li key={item.name} className="grid gap-2 border-b border-border py-7 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
                <h3 className="text-2xl">{item.name}</h3>
                <p className="max-w-2xl">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
