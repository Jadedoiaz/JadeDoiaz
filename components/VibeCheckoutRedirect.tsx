"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export function VibeCheckoutRedirect() {
  const started = useRef(false);
  const [message, setMessage] = useState("Preparing your secure Vibe checkout…");
  const [failed, setFailed] = useState(false);

  const beginCheckout = useCallback(async () => {
    setFailed(false);
    setMessage("Preparing your secure Vibe checkout…");

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier: "vibe" })
      });
      const data = await response.json().catch(() => ({})) as { url?: string; message?: string };

      if (response.status === 401) {
        const notice = data.message ?? "Sign in before upgrading to Vibe.";
        window.location.replace(`/sign-in?next=${encodeURIComponent("/join-vibe")}&message=${encodeURIComponent(notice)}`);
        return;
      }

      if (!response.ok || !data.url) {
        setFailed(true);
        setMessage(data.message ?? "Secure checkout is temporarily unavailable.");
        return;
      }

      window.location.replace(data.url);
    } catch {
      setFailed(true);
      setMessage("Checkout could not connect. Please try again.");
    }
  }, []);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void beginCheckout();
  }, [beginCheckout]);

  return (
    <div className="auth-card checkout-redirect-card" role="status" aria-live="polite">
      <p className="eyebrow">Vibe membership</p>
      <h2>{failed ? "Checkout needs another try." : "Opening secure checkout."}</h2>
      <p>{message}</p>
      {failed ? (
        <div className="hero-actions">
          <button className="button" type="button" onClick={() => void beginCheckout()}>Try checkout again</button>
          <Link className="button button-ghost" href="/membership">Return to membership</Link>
        </div>
      ) : (
        <p className="microcopy">You will be redirected automatically. Please keep this tab open.</p>
      )}
    </div>
  );
}
