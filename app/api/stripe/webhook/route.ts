import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getStripeSecretKey } from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
type StripeObject = Record<string, unknown> & { id?: string; customer?: string; subscription?: string; status?: string; mode?: string; payment_status?: string; metadata?: Record<string, string>; client_reference_id?: string; current_period_end?: number; cancel_at_period_end?: boolean; items?: { data?: Array<{ price?: { id?: string } }> } };

function verify(payload: string, header: string, secret: string) {
  const parts = header.split(",").map((part) => part.trim());
  const timestamp = parts.find((part) => part.startsWith("t="))?.slice(2);
  const signatures = parts.filter((part) => part.startsWith("v1=")).map((part) => part.slice(3));
  if (!timestamp || !signatures.length || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${timestamp}.${payload}`, "utf8").digest("hex");
  return signatures.some((candidate) => /^[a-f0-9]{64}$/i.test(candidate) && timingSafeEqual(Buffer.from(candidate, "hex"), Buffer.from(expected, "hex")));
}
async function fetchSubscription(id: string, secretKey: string) {
  const response = await fetch(`https://api.stripe.com/v1/subscriptions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${secretKey}` },
    cache: "no-store"
  });
  if (!response.ok) throw new Error("Unable to retrieve the subscription.");
  return response.json() as Promise<StripeObject>;
}
function activeTier(status?: string) { return status && ["active", "trialing", "past_due"].includes(status) ? "VIBE" : "FREE"; }
async function persist(subscription: StripeObject, fallbackProfileId?: string, eventId?: string) {
  const profileId = subscription.metadata?.profile_id ?? fallbackProfileId;
  if (!profileId) throw new Error("Billing event is missing profile metadata.");
  const admin = createAdminClient();
  const status = subscription.status ?? "inactive";
  const payload = {
    profile_id: profileId,
    tier: activeTier(status),
    stripe_customer_id: typeof subscription.customer === "string" ? subscription.customer : null,
    stripe_subscription_id: subscription.id ?? null,
    stripe_price_id: subscription.items?.data?.[0]?.price?.id ?? null,
    stripe_status: status,
    current_period_end: subscription.current_period_end ? new Date(subscription.current_period_end * 1000).toISOString() : null,
    cancel_at_period_end: Boolean(subscription.cancel_at_period_end)
  };
  const { error } = await admin.from("memberships").upsert(payload, { onConflict: "profile_id" });
  if (error) throw error;
  await admin.from("audit_logs").insert({ action: "stripe_membership_sync", entity_type: "membership", entity_id: profileId, metadata: { event_id: eventId, status, subscription_id: subscription.id } });
}
async function applyWalletPack(object: StripeObject, eventId: string) {
  const metadata = object.metadata ?? {};
  const profileId = metadata.profile_id ?? object.client_reference_id;
  if (!profileId || metadata.kind !== "wallet_pack") throw new Error("Wallet pack metadata is incomplete.");
  const credits = Math.max(0, Math.min(10000, Number.parseInt(metadata.credits ?? "0", 10) || 0));
  const tokens = Math.max(0, Math.min(1000, Number.parseInt(metadata.tokens ?? "0", 10) || 0));
  if (!credits && !tokens) throw new Error("Wallet pack contains no value.");
  const admin = createAdminClient();
  const { error } = await admin.rpc("apply_wallet_pack", { p_profile_id: profileId, p_credits: credits, p_tokens: tokens, p_event_key: `stripe:${eventId}`, p_pack_id: metadata.pack_id ?? "wallet-pack" });
  if (error) throw error;
}
export async function POST(request: Request) {
  const stripeCredentials = getStripeSecretKey();
  if (!stripeCredentials.ok) {
    return NextResponse.json({ message: "Billing service is temporarily unavailable." }, { status: 503 });
  }
  const secretKey = stripeCredentials.secretKey;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) return NextResponse.json({ message: "Billing service is temporarily unavailable." }, { status: 503 });
  const payload = await request.text();
  if (!verify(payload, request.headers.get("stripe-signature") ?? "", webhookSecret)) return NextResponse.json({ message: "Invalid billing signature." }, { status: 400 });
  try {
    const event = JSON.parse(payload) as { id: string; type: string; data: { object: StripeObject } };
    const object = event.data.object;
    if (["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(event.type) && object.metadata?.kind === "wallet_pack" && object.payment_status === "paid") await applyWalletPack(object, event.id);
    else if (event.type === "checkout.session.completed" && typeof object.subscription === "string") await persist(await fetchSubscription(object.subscription, secretKey), object.metadata?.profile_id ?? object.client_reference_id, event.id);
    else if (["customer.subscription.created", "customer.subscription.updated", "customer.subscription.deleted"].includes(event.type)) await persist(object, undefined, event.id);
    else if (["invoice.paid", "invoice.payment_failed"].includes(event.type) && typeof object.subscription === "string") await persist(await fetchSubscription(object.subscription, secretKey), undefined, event.id);
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook processing failed", error);
    return NextResponse.json({ message: "Billing event processing failed." }, { status: 500 });
  }
}
