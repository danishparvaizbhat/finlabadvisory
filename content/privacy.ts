/**
 * DRAFT. Danish must have this reviewed by a lawyer before launch.
 * Set `draft` to false after review: that removes the banner, allows indexing
 * and adds the page to the sitemap.
 */
export const privacy: {
  draft: boolean;
  lastUpdated: string;
  intro: string;
  sections: readonly { title: string; paragraphs: readonly string[]; list?: readonly string[] }[];
} = {
  draft: true,
  lastUpdated: "[TODO: date of legal approval]",
  intro:
    "This policy explains what information FinLab Advisory collects through finlabadvisory.com, why we collect it, and the choices you have.",
  sections: [
    {
      title: "Information we collect",
      paragraphs: ["When you send the contact form, we collect what you enter:"],
      list: [
        "Your name and work email address",
        "Your company name",
        "What you need help with, and your message",
      ],
    },
    {
      title: "Technical information",
      paragraphs: [
        "When you send the contact form, we use your IP address for a short time, in memory, to limit repeated submissions and prevent abuse. Our hosting provider may also keep standard server logs.",
        "This website does not use analytics, advertising or tracking cookies.",
      ],
    },
    {
      title: "How we use your information",
      paragraphs: [
        "We use it to respond to your enquiry and to discuss a possible engagement. We do not sell it. We do not add you to a mailing list unless you separately agree to that.",
      ],
    },
    {
      title: "Service providers",
      paragraphs: [
        "We use service providers to run this website and deliver messages: Vercel for hosting and Resend for email delivery. They may process information outside Canada, where it is subject to the laws of that country.",
        "If you follow a link to our booking page, the booking provider’s own privacy policy applies. [TODO: name the booking provider]",
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "We keep enquiries only as long as we need them to respond and to meet legal and business requirements. [TODO: confirm retention period]",
      ],
    },
    {
      title: "Your choices",
      paragraphs: [
        "You can ask to see, correct or delete the personal information we hold about you, or withdraw your consent to its use, subject to legal limits. If you are not satisfied with our response, you can contact the Office of the Privacy Commissioner of Canada.",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        "For privacy questions, use the contact form on this website. [TODO: name the person responsible for privacy and a contact email address]",
      ],
    },
  ],
};
