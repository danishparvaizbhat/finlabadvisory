import { founder } from "@/content/about";
import { faqs, industries } from "@/content/home";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { previewImagePath } from "@/lib/metadata";

// Only facts from the business brief belong here.
const businessId = `${site.url}/#business`;
const personId = `${site.url}/about#danish-parvaiz`;

const address = {
  "@type": "PostalAddress",
  addressLocality: site.locality,
  addressRegion: "ON",
  addressCountry: "CA",
};

export const professionalService = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": businessId,
  name: site.name,
  url: site.url,
  description: site.description,
  logo: `${site.url}/logo.png`,
  image: `${site.url}${previewImagePath("home")}`,
  address,
  areaServed: ["Canada", "United States"].map((name) => ({ "@type": "Country", name })),
  founder: { "@id": personId },
  knowsAbout: industries.items,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        url: `${site.url}/services#${service.id}`,
      },
    })),
  },
};

export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: founder.name,
  jobTitle: "Principal",
  url: `${site.url}/about`,
  worksFor: { "@type": "ProfessionalService", "@id": businessId, name: site.name },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Kent" },
  hasCredential: ["CMA (IMA USA)", "MBA, University of Kent", "IFRS Diploma (EY/ACCA)"].map((name) => ({
    "@type": "EducationalOccupationalCredential",
    name,
  })),
  ...(founder.linkedIn ? { sameAs: [founder.linkedIn] } : {}),
};

export const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
