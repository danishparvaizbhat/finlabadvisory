"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/site";

export function SiteNav({
  items,
  booking,
}: {
  items: readonly NavItem[];
  booking: { href: string; label: string };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
        className="-mr-3 inline-flex min-h-11 items-center gap-2 px-3 font-semibold text-primary lg:hidden"
      >
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" stroke="currentColor" strokeWidth="2">
          {open ? <path d="M4 1l12 12M16 1L4 13" /> : <path d="M0 2h20M0 12h20" />}
        </svg>
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="site-nav"
        aria-label="Main"
        className={`${open ? "block" : "hidden"} w-full border-t border-border pt-2 pb-4 lg:block lg:w-auto lg:border-0 lg:p-0`}
      >
        <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-8">
          {items.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center font-medium text-primary decoration-accent decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-3 lg:mt-0">
            <Link
              href={booking.href}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-accent"
            >
              {booking.label}
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
