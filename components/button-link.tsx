import Link from "next/link";
import type { ReactNode } from "react";
import { bookingHref } from "@/lib/booking";

const variants = {
  accent: "bg-accent text-accent-foreground hover:bg-primary",
  light: "bg-primary-foreground text-primary hover:bg-accent-on-dark",
} as const;

type Variant = keyof typeof variants;

export const buttonClass = (variant: Variant = "accent") =>
  `inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 font-semibold leading-tight transition-colors ${variants[variant]}`;

export function ButtonLink({
  href,
  variant,
  children,
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
}) {
  const className = buttonClass(variant);
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export function BookingButton({ variant }: { variant?: Variant }) {
  return (
    <ButtonLink href={bookingHref} variant={variant}>
      Book a consultation
    </ButtonLink>
  );
}
