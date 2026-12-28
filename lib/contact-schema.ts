import * as z from "zod/mini";
import { helpTopics } from "@/content/contact";

/** Shared by the browser and the server action. */
const singleLine = (max: number, message: string) =>
  z.string().check(
    z.trim(),
    z.minLength(1, message),
    z.maxLength(max, `Use ${max} characters or fewer.`),
    z.regex(/^[^\r\n]*$/, "Use a single line."),
  );

export const contactSchema = z.object({
  name: singleLine(100, "Enter your name."),
  email: z.string().check(
    z.trim(),
    z.minLength(1, "Enter your work email."),
    z.maxLength(254, "Use 254 characters or fewer."),
    z.email("Enter an email address in the format name@company.com."),
  ),
  company: singleLine(150, "Enter your company name."),
  topic: z.string().check(z.refine((value) => helpTopics.includes(value), "Choose what you need help with.")),
  message: z.string().check(
    z.trim(),
    z.minLength(10, "Write a short message, at least 10 characters."),
    z.maxLength(4000, "Use 4,000 characters or fewer."),
  ),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type FieldErrors = Partial<Record<ContactField, string>>;

export const contactFields = ["name", "email", "company", "topic", "message"] as const satisfies readonly ContactField[];

/** Hidden field that people never see. Anything in it means a bot. */
export const HONEYPOT = "website";

export function readContactForm(formData: FormData): ContactInput {
  const read = (field: ContactField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value : "";
  };
  return {
    name: read("name"),
    email: read("email"),
    company: read("company"),
    topic: read("topic"),
    message: read("message"),
  };
}

export function validateContact(
  values: ContactInput,
): { ok: true; data: ContactInput } | { ok: false; errors: FieldErrors } {
  const result = contactSchema.safeParse(values);
  if (result.success) return { ok: true, data: result.data };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField;
    errors[field] ??= issue.message;
  }
  return { ok: false, errors };
}
