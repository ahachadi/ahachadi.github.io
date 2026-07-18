"use client";

import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { FormEvent, useRef, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export type ContactFormCopy = {
  companyWebsite: string;
  email: string;
  emailPlaceholder: string;
  errorMessage: string;
  message: string;
  messagePlaceholder: string;
  name: string;
  namePlaceholder: string;
  send: string;
  sending: string;
  sendingMessage: string;
  sent: string;
  subject: string;
  successMessage: string;
  trapSuccessMessage: string;
};

type ContactFormProps = {
  copy?: ContactFormCopy;
  endpoint: string;
};

const defaultCopy: ContactFormCopy = {
  companyWebsite: "Company website",
  email: "Email",
  emailPlaceholder: "you@example.com",
  errorMessage: "That message did not send. Please try again in a moment.",
  message: "What are you building?",
  messagePlaceholder: "A little context, the problem, and where you need help.",
  name: "Name",
  namePlaceholder: "Your name",
  send: "Send message",
  sending: "Sending",
  sendingMessage: "Sending your note…",
  sent: "Sent",
  subject: "New portfolio inquiry",
  successMessage: "Message sent. Thank you — I’ll get back to you soon.",
  trapSuccessMessage: "Thanks — your note has been received.",
};

export default function ContactForm({
  copy = defaultCopy,
  endpoint,
}: ContactFormProps) {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    if (String(formData.get("company") ?? "").trim()) {
      setState("success");
      setMessage(copy.trapSuccessMessage);
      form.reset();
      return;
    }

    setState("submitting");
    setMessage(copy.sendingMessage);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("Form service unavailable");

      form.reset();
      setState("success");
      setMessage(copy.successMessage);
    } catch {
      setState("error");
      setMessage(copy.errorMessage);
    }
  }

  return (
    <form
      ref={formRef}
      className="contact-form"
      action={endpoint}
      method="POST"
      onSubmit={submitForm}
      aria-describedby="form-status"
      noValidate={false}
    >
      <input type="hidden" name="_subject" value={copy.subject} />
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="company">{copy.companyWebsite}</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="contact-name">{copy.name}</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder={copy.namePlaceholder}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">{copy.email}</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            maxLength={120}
            autoComplete="email"
            inputMode="email"
            placeholder={copy.emailPlaceholder}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">{copy.message}</label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          minLength={10}
          maxLength={2000}
          placeholder={copy.messagePlaceholder}
          required
        />
      </div>

      <div className="form-actions">
        <button className="button button--light" type="submit" disabled={state === "submitting"}>
          {state === "submitting" ? (
            <LoaderCircle className="button__spinner" aria-hidden="true" />
          ) : state === "success" ? (
            <Check aria-hidden="true" />
          ) : (
            <ArrowUpRight aria-hidden="true" />
          )}
          <span>
            {state === "submitting"
              ? copy.sending
              : state === "success"
                ? copy.sent
                : copy.send}
          </span>
        </button>
        <p
          id="form-status"
          className="form-status"
          data-state={state}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
      </div>
    </form>
  );
}
