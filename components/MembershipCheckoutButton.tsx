"use client";

import { useState } from "react";

export function MembershipCheckoutButton() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  async function beginCheckout() {
    setLoading(true); setMessage("");
    try {
      const response = await fetch("/api/stripe/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tier: "vibe" }) });
      const data = await response.json().catch(() => ({})) as { url?: string; message?: string };
      if (response.status === 401) { window.location.assign(`/sign-in?message=${encodeURIComponent(data.message ?? "Sign in before upgrading.")}`); return; }
      if (!response.ok || !data.url) { setMessage(data.message ?? "Checkout is temporarily unavailable."); return; }
      window.location.assign(data.url);
    } catch { setMessage("Checkout could not connect. Please try again."); }
    finally { setLoading(false); }
  }
  return <div className="checkout-action"><button className="button" type="button" onClick={beginCheckout} disabled={loading}>{loading ? "Opening secure checkout…" : "Start Vibe membership"}</button><p className="form-status" aria-live="polite">{message}</p></div>;
}
