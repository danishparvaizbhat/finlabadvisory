export const site = {
  name: "FinLab Advisory",
  url: "https://finlabadvisory.com",
  tagline: "Fractional CFO and financial advisory",
  description:
    "Fractional CFO and financial advisory for owner-led and PE-backed companies. Based in Oakville, Ontario, serving Canada, the USA and remote clients.",
  locality: "Oakville",
  region: "Ontario",
  location: "Based in Oakville, Ontario",
  /** Shown only on the link preview picture (LinkedIn and other apps). */
  previewLocation: "Based in the GTA",
  /** Raise this (v3, v4...) when the preview pictures change: LinkedIn keeps old pictures by address. */
  previewVersion: "v2",
  serviceArea: "Serving Canada, USA and remote clients",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: readonly NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: readonly NavItem[] = [{ label: "Privacy policy", href: "/privacy" }];

/** Page titles and descriptions. Each key also gets a social image, see previewImagePath in lib/metadata.ts. */
export const pages = {
  home: {
    path: "/",
    title: "Fractional CFO for Canada and the USA",
    description: site.description,
    ogTitle: "Senior finance & accounting leadership",
  },
  services: {
    path: "/services",
    title: "Fractional CFO and finance services",
    description:
      "Fractional CFO, FP&A, board reporting, month-end close, audit readiness, cash flow, and AI in finance and ERP. See who each service suits and what you receive.",
    ogTitle: "Finance support, matched to the gap you have",
  },
  about: {
    path: "/about",
    title: "About Danish Parvaiz",
    description:
      "Danish Parvaiz leads FinLab Advisory, with 20+ years across CFO, VP Finance, Director FP&A and Corporate Controller roles on four continents.",
    ogTitle: "20+ years in senior finance roles, on four continents",
  },
  insights: {
    path: "/insights",
    title: "Insights for owners and CEOs",
    description:
      "Plain-language articles on cash flow, forecasting, month-end close and board reporting for owners, founders and CEOs.",
    ogTitle: "Practical finance notes for people who run companies",
  },
  contact: {
    path: "/contact",
    title: "Book a consultation",
    description:
      "Tell FinLab Advisory what you need help with. Based in Oakville, Ontario, serving Canada, the USA and remote clients.",
    ogTitle: "Tell us what you need to see more clearly",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy policy",
    description: "How FinLab Advisory handles the information you share through this website.",
    ogTitle: "Privacy policy",
  },
} as const satisfies Record<
  string,
  { path: string; title: string; description: string; ogTitle: string }
>;

export type PageKey = keyof typeof pages;
