"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = data.get("email");
    const firstName = data.get("firstName");
    const consent = compact ? true : data.get("consent") === "on";

    setSubmitting(true);
    setStatus("Submitting…");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName, consent })
      });
      const result = (await response.json()) as { message?: string };
      setStatus(result.message ?? "Please try again.");
      if (response.ok) form.reset();
    } catch {
      setStatus("The form could not connect. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={compact ? "newsletter-form newsletter-form-compact" : "newsletter-form"} onSubmit={submit}>
      {!compact && <><label htmlFor="newsletter-name">First name</label><input id="newsletter-name" name="firstName" type="text" autoComplete="given-name" placeholder="First name" maxLength={80} /></>}
      <label className={compact ? "sr-only" : undefined} htmlFor={compact ? "newsletter-email-home" : "newsletter-email"}>Email address</label>
      <input id={compact ? "newsletter-email-home" : "newsletter-email"} name="email" type="email" autoComplete="email" placeholder="Enter your email address" required />
      <button className="button" type="submit" disabled={submitting}>{submitting ? "Joining…" : "Subscribe"}</button>
      {!compact && <label className="consent-check"><input name="consent" type="checkbox" required /><span>I agree to receive the Jade Doiaz newsletter and can unsubscribe at any time.</span></label>}
      <p className="form-status" aria-live="polite">{status}</p>
    </form>
  );
}
