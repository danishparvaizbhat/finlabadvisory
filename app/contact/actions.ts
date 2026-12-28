"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import {
  HONEYPOT,
  readContactForm,
  validateContact,
  type ContactInput,
  type FieldErrors,
} from "@/lib/contact-schema";
import { isRateLimited } from "@/lib/rate-limit";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; errors?: FieldErrors; values: ContactInput };

async function clientAddress(): Promise<string> {
  const list = await headers();
  // Cloudflare sets cf-connecting-ip itself, so visitors can't forge it there.
  return list.get("cf-connecting-ip") ?? list.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export async function sendContactMessage(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const values = readContactForm(formData);
  const fail = (message: string, errors?: FieldErrors): ContactState => ({
    status: "error",
    message,
    errors,
    values,
  });

  if (formData.get(HONEYPOT)) {
    return fail("Your message was not sent because it looked automated. Please reload the page and try again.");
  }

  const result = validateContact(values);
  if (!result.ok) return fail("Your message was not sent. Please fix the fields marked below.", result.errors);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("Contact form: RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is not set.");
    return fail("Your message was not sent. This form is not connected to our email yet.");
  }

  if (isRateLimited(await clientAddress())) {
    return fail("Your message was not sent. There have been too many attempts, so please wait 10 minutes and try again.");
  }

  const { name, email, company, topic, message } = result.data;
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: email,
      subject: `Website enquiry: ${company} (${topic})`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company}`,
        `Needs help with: ${topic}`,
        "",
        message,
      ].join("\n"),
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    // Log the cause only, never what the visitor wrote.
    console.error("Contact form: Resend did not accept the message.", error instanceof Error ? error.message : "");
    return fail("Your message was not sent because of a problem on our side. Please try again in a few minutes.");
  }
  return { status: "success" };
}
