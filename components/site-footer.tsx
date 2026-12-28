import Link from "next/link";
import { serviceBoundary } from "@/content/services";
import { legalNav, mainNav, site } from "@/content/site";
import { LogoOnDark } from "./logo";

export function SiteFooter() {
  return (
    <footer className="on-dark border-t border-border-on-dark bg-primary-dark text-muted-on-dark">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-md">
          <LogoOnDark />
          <p className="mt-4">
            {site.location}
            <br />
            {site.serviceArea}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8">
            {[...mainNav, ...legalNav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-10 items-center underline-offset-4 hover:text-primary-foreground hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="shell pb-10">
        <p className="max-w-3xl border-t border-border-on-dark pt-6 text-base">{serviceBoundary}</p>
        <p className="mt-4 text-base">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
