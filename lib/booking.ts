import { pages } from "@/content/site";

function readBookingUrl(): string | null {
  const value = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  if (!value) return null;
  try {
    return new URL(value).protocol === "https:" ? value : null;
  } catch {
    return null;
  }
}

/** External booking page, or null when it isn't configured or isn't a valid https link. */
export const bookingUrl = readBookingUrl();

/** Where "Book a consultation" goes. */
export const bookingHref = bookingUrl ?? pages.contact.path;
