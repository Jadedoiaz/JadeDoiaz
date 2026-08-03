"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json() as { message?: string };
      setMessage(result.message ?? (response.ok ? "Your message was delivered." : "Your message could not be delivered."));
      if (response.ok) form.reset();
    } catch {
      setMessage("The form could not connect. Please email hello@jadedoiaz.com.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div><p className="eyebrow">Send a message</p><h2>How may we help?</h2></div>
      <label>Name<input name="name" type="text" minLength={2} maxLength={100} autoComplete="name" required /></label>
      <label>Email address<input name="email" type="email" maxLength={200} autoComplete="email" required /></label>
      <label>Topic<select name="topic" defaultValue="General inquiry"><option>General inquiry</option><option>Membership support</option><option>Editorial or research</option><option>Speaking or collaboration</option><option>Technical support</option></select></label>
      <label>Message<textarea name="message" minLength={20} maxLength={4000} required /></label>
      <label className="consent-check"><input name="consent" type="checkbox" required /><span>I consent to being contacted about this inquiry.</span></label>
      <button className="button" type="submit" disabled={loading}>{loading ? "Sending…" : "Send message"}</button>
      <p className="form-status" role="status" aria-live="polite">{message}</p>
    </form>
  );
}
