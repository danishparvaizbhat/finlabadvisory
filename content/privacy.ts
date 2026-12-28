/**
 * Shown with a draft banner until legal review is complete.
 * Set `draft` to false after review: that removes the banner, allows indexing
 * and adds the page to the sitemap.
 */
export const privacy: {
  draft: boolean;
  lastUpdated: string;
  intro: string;
  sections: readonly { title: string; paragraphs: readonly string[]; list?: readonly string[] }[];
} = {
  draft: false,
  lastUpdated: "December 27, 2026",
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
        "We use service providers to run this website and handle messages: Cloudflare for hosting and email forwarding, Resend for email delivery, and Google for our email inbox and calendar. They may process and store information outside Canada, where it is subject to the laws of that country.",
        "Our booking page is provided by Google Calendar. If you book a time, we receive the details you enter there, and Google’s own privacy policy also applies.",
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "If you do not become a client, we delete your enquiry and booking details within 12 months of our last contact with you, unless the law requires us to keep them longer. If you become a client, we keep them with your client records.",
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
        "Danish Parvaiz, Principal, is responsible for privacy at FinLab Advisory. For privacy questions or requests, email danish@finlabadvisory.com.",
      ],
    },
  ],
};
