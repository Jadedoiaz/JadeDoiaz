"use client";

import { useState } from "react";
import { walletPacks } from "@/lib/walletPacks";

export function WalletStore() {
  const [loading, setLoading] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function purchase(packId: string) {
    setLoading(packId); setMessage("");
    try {
      const response = await fetch("/api/stripe/store", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ packId }) });
      const data = await response.json().catch(() => ({})) as { url?: string; message?: string };
      if (response.status === 401) { window.location.assign(`/sign-in?message=${encodeURIComponent(data.message ?? "Sign in to purchase a wallet pack.")}`); return; }
      if (!response.ok || !data.url) { setMessage(data.message ?? "The wallet store is temporarily unavailable."); return; }
      window.location.assign(data.url);
    } catch {
      setMessage("The wallet store could not connect. Please try again.");
    } finally {
      setLoading(null);
    }
  }

  return <><div className="wallet-store-grid">{walletPacks.map((pack) => <article className="wallet-pack" key={pack.id}><p className="eyebrow">Optional wallet pack</p><h3>{pack.name}</h3><span className="pack-price">${(pack.priceCents / 100).toFixed(2)}</span><p>{pack.description}</p><p>{pack.tokens ? `${pack.tokens} tokens` : ""}{pack.tokens && pack.credits ? " · " : ""}{pack.credits ? `${pack.credits} credits` : ""}</p><button className="button button-outline" type="button" onClick={() => purchase(pack.id)} disabled={Boolean(loading)}>{loading === pack.id ? "Opening Stripe…" : "Purchase pack"}</button></article>)}</div><p className="form-status" role="status">{message}</p></>;
}
