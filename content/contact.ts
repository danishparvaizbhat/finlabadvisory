import { services } from "./services";

export const contact = {
  title: "Book a consultation",
  body: "The first consultation is free. Tell us a little about your company and what you need help with. A few plain sentences are enough.",
  successTitle: "Your message has been sent.",
  successBody: "Thank you. We have your details and will reply by email.",
  privacyNote: "We use these details only to respond to you.",
};

export const helpTopics: readonly string[] = [
  ...services.map((service) => service.name),
  "Not sure yet",
];
