"use client";

import Link from "next/link";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { sendContactMessage, type ContactState } from "@/app/contact/actions";
import { contact, helpTopics } from "@/content/contact";
import { pages } from "@/content/site";
import {
  contactFields,
  HONEYPOT,
  readContactForm,
  validateContact,
  type ContactField,
  type FieldErrors,
} from "@/lib/contact-schema";
import { buttonClass } from "./button-link";

const idle: ContactState = { status: "idle" };

const control =
  "mt-2 block w-full rounded-md border border-input-border bg-surface px-3.5 py-3 text-text aria-[invalid=true]:border-2 aria-[invalid=true]:border-error";

function Field({
  name,
  label,
  error,
  children,
}: {
  name: ContactField;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="font-semibold text-primary">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="mt-2 text-base font-semibold text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  // The permalink gives the form a fixed key. Without it, the prerendered key differs from the
  // one made in the Cloudflare runtime, and visitors without JavaScript would see no result.
  const [state, action, pending] = useActionState(sendContactMessage, idle, pages.contact.path);
  // Client-side errors, until the next server response replaces them.
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const status = useRef<HTMLDivElement>(null);

  const failed = state.status === "error" ? state : null;
  const errors: FieldErrors = clientErrors ?? failed?.errors ?? {};
  const values = failed?.values;

  const focusFirst = (found: FieldErrors) => {
    const first = contactFields.find((field) => found[field]);
    if (first) form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
  };

  useEffect(() => {
    if (state.status !== "idle") status.current?.focus();
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const formData = new FormData(event.currentTarget);
    const result = validateContact(readContactForm(formData));
    if (!result.ok) {
      setClientErrors(result.errors);
      // Wait for the messages to render, so that they are read out with the field.
      requestAnimationFrame(() => focusFirst(result.errors));
      return;
    }
    setClientErrors(null);
    startTransition(() => action(formData));
  }

  if (state.status === "success") {
    return (
      <div ref={status} tabIndex={-1} role="status" className="border-t-4 border-accent bg-surface p-6 outline-none md:p-10">
        <h2 className="text-title">{contact.successTitle}</h2>
        <p className="mt-4 text-xl">{contact.successBody}</p>
      </div>
    );
  }

  const describe = (name: ContactField) => ({
    id: name,
    name,
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    defaultValue: values?.[name] ?? "",
    className: control,
  });

  return (
    <form ref={form} action={action} onSubmit={onSubmit} noValidate className="grid gap-6">
      {failed && !clientErrors && !pending ? (
        <div
          ref={status}
          tabIndex={-1}
          role="alert"
          className="border-l-4 border-error bg-surface px-5 py-4 font-semibold text-error outline-none"
        >
          {failed.message}
        </div>
      ) : null}

      <p className="text-base text-muted">All fields are required.</p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Name" error={errors.name}>
          <input type="text" autoComplete="name" maxLength={100} {...describe("name")} />
        </Field>
        <Field name="email" label="Work email" error={errors.email}>
          <input type="email" autoComplete="email" maxLength={254} {...describe("email")} />
        </Field>
      </div>
      <Field name="company" label="Company" error={errors.company}>
        <input type="text" autoComplete="organization" maxLength={150} {...describe("company")} />
      </Field>
      <Field name="topic" label="What you need help with" error={errors.topic}>
        <select {...describe("topic")}>
          <option value="">Choose one</option>
          {helpTopics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </Field>
      <Field name="message" label="Message" error={errors.message}>
        <textarea rows={6} maxLength={4000} {...describe("message")} />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <button
          type="submit"
          aria-disabled={pending}
          className={`${buttonClass()} w-full cursor-pointer sm:w-auto aria-disabled:cursor-progress`}
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        <p className="mt-4 text-base text-muted">
          {contact.privacyNote}{" "}
          <Link href="/privacy" className="text-link">
            Privacy policy
          </Link>
        </p>
      </div>
    </form>
  );
}
