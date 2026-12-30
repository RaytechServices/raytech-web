"use client";

import { FormEvent, useState } from "react";
import { CTA_LABEL, EMAIL } from "@/lib/site";

type FormState = {
  name: string;
  business: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  company_website: string;
};

const EMPTY: FormState = {
  name: "",
  business: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
  company_website: "",
};

const INTEREST_CHOICES = [
  "Monthly plan",
  "A project (network, cabling, cameras, backups)",
  "Backup and cameras",
  "Private AI",
  "AI help for everyday work",
  "Security and cyber insurance",
  "Not sure yet",
] as const;

export function ContactForm() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(
          data.error ||
            `The form could not be sent. Email ${EMAIL} instead.`
        );
        return;
      }

      setStatus("success");
      setMessage("Thanks. Your message was sent.");
      setValues(EMPTY);
    } catch {
      setStatus("error");
      setMessage(`The form could not be sent. Email ${EMAIL} instead.`);
    }
  }

  return (
    <form
      id="contact-form"
      className="contact-form"
      onSubmit={onSubmit}
      noValidate
    >
      <div className="field">
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="contact-business">Business (optional)</label>
        <input
          id="contact-business"
          name="business"
          autoComplete="organization"
          value={values.business}
          onChange={(event) => update("business", event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="contact-phone">Phone</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={(event) => update("phone", event.target.value)}
        />
        <p className="field-hint">Enter an email address or a phone number.</p>
      </div>
      <div className="field">
        <label htmlFor="contact-interest">What you are interested in (optional)</label>
        <select
          id="contact-interest"
          name="interest"
          value={values.interest}
          onChange={(event) => update("interest", event.target.value)}
        >
          <option value="">Choose one, or leave this blank</option>
          {INTEREST_CHOICES.map((choice) => (
            <option key={choice} value={choice}>
              {choice}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="contact-message">Message (optional)</label>
        <textarea
          id="contact-message"
          name="message"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
        />
      </div>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="contact-company-website">Company website</label>
        <input
          id="contact-company-website"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={values.company_website}
          onChange={(event) => update("company_website", event.target.value)}
        />
      </div>
      <button className="btn btn-primary" type="submit" disabled={status === "submitting"}>
        {CTA_LABEL}
      </button>
      <p className="form-status" aria-live="polite" data-tone={status === "error" ? "error" : undefined}>
        {message}
      </p>
    </form>
  );
}
