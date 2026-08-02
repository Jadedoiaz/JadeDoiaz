"use client";

import { FormEvent, useState } from "react";

export function AdProposalForm() {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setSubmitting(true);
    setStatus("Sending proposal…");

    try {
      const response = await fetch("/api/ad-proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: data.consent === "on" })
      });
      const result = (await response.json()) as { message?: string };
      setStatus(result.message ?? "Please try again.");
      if (response.ok) form.reset();
    } catch {
      setStatus("The proposal could not be sent. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="proposal-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Company or organization<input name="company" required maxLength={120} /></label>
        <label>Contact name<input name="contactName" required maxLength={100} /></label>
        <label>Email address<input name="email" type="email" required /></label>
        <label>Website<input name="website" type="url" placeholder="https://" /></label>
        <label>Preferred placement<select name="placement" required defaultValue=""><option value="" disabled>Select placement</option><option>Homepage feature</option><option>Blog or library placement</option><option>Newsletter sponsorship</option><option>Research Salon partnership</option><option>Custom campaign</option></select></label>
        <label>Estimated budget<select name="budget" required defaultValue=""><option value="" disabled>Select range</option><option>Under $500</option><option>$500–$1,500</option><option>$1,500–$5,000</option><option>$5,000+</option><option>Requesting media kit first</option></select></label>
        <label>Preferred dates<input name="dates" placeholder="Month, campaign window, or flexible" maxLength={120} /></label>
        <label>Primary audience<input name="audience" placeholder="Who should this reach?" maxLength={160} /></label>
      </div>
      <label>Why is this partnership aligned?<textarea name="alignment" required rows={5} maxLength={1600} /></label>
      <label>Proposal details<textarea name="proposal" required rows={7} maxLength={3000} placeholder="Describe the offer, placement, creative, destination, timing, and any requested deliverables." /></label>
      <label className="consent-check"><input name="consent" type="checkbox" required /><span>I confirm that this proposal is accurate and may be reviewed for editorial, ethical, and audience fit.</span></label>
      <button className="button" type="submit" disabled={submitting}>{submitting ? "Sending…" : "Submit Proposal"}</button>
      <p className="form-status" aria-live="polite">{status}</p>
    </form>
  );
}
