import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { Todo } from "@/components/todo";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { bookingUrl } from "@/lib/booking";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("contact");

export default function ContactPage() {
  return (
    <>
      <PageHeader title={contact.title}>
        <p>{contact.body}</p>
      </PageHeader>
      <div className="shell grid gap-14 pb-24 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
        <ContactForm />
        <div className="grid content-start gap-10 border-t border-primary pt-8 lg:border-t-0 lg:border-l lg:border-border lg:pt-0 lg:pl-12">
          {bookingUrl ? (
            <section aria-labelledby="calendar-title">
              <h2 id="calendar-title" className="text-2xl">
                Choose a time
              </h2>
              <p className="mt-3 mb-5">Prefer to go straight to the calendar? Pick a time that suits you.</p>
              <ButtonLink href={bookingUrl}>Open the booking page</ButtonLink>
            </section>
          ) : (
            <Todo>set NEXT_PUBLIC_BOOKING_URL to show the booking link here.</Todo>
          )}
          <section aria-labelledby="location-title">
            <h2 id="location-title" className="text-2xl">
              Location
            </h2>
            <p className="mt-3">
              {site.location}
              <br />
              {site.serviceArea}
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
