import Link from "next/link";
import { mainNav } from "@/content/site";
import { bookingHref } from "@/lib/booking";
import { SiteNav } from "./site-nav";
import { Logo } from "./logo";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 py-3">
        <Link href="/" className="inline-flex min-h-11 items-center">
          <Logo />
        </Link>
        <SiteNav items={mainNav} booking={{ href: bookingHref, label: "Book a consultation" }} />
      </div>
    </header>
  );
}
