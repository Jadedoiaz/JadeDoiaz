import { NextResponse } from "next/server";
import { getStripeSecretKey } from "@/lib/stripe/server";
import { createClient } from "@/lib/supabase/server";
import { getWalletPack } from "@/lib/walletPacks";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { packId?: unknown } | null;
  const pack = typeof body?.packId === "string" ? getWalletPack(body.packId) : undefined;
  if (!pack) return NextResponse.json({ message: "Unknown wallet pack." }, { status: 400 });

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return NextResponse.json({ message: "Sign in before purchasing a wallet pack." }, { status: 401 });

  const stripeCredentials = getStripeSecretKey();
  if (!stripeCredentials.ok) {
    return NextResponse.json({ message: "Secure wallet purchases are temporarily unavailable." }, { status: 503 });
  }
  const secretKey = stripeCredentials.secretKey;

  const { data: membership } = await supabase.from("memberships").select("stripe_customer_id").eq("profile_id", userData.user.id).single();
  const origin = new URL(request.url).origin;
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("line_items[0][quantity]", "1");
  form.set("line_items[0][price_data][currency]", "usd");
  form.set("line_items[0][price_data][unit_amount]", String(pack.priceCents));
  form.set("line_items[0][price_data][product_data][name]", `Jade Doiaz ${pack.name}`);
  form.set("line_items[0][price_data][product_data][description]", pack.description);
  form.set("success_url", `${origin}/api/stripe/store/complete?session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/lab?purchase=cancelled`);
  form.set("client_reference_id", userData.user.id);
  form.set("metadata[kind]", "wallet_pack");
  form.set("metadata[profile_id]", userData.user.id);
  form.set("metadata[pack_id]", pack.id);
  form.set("metadata[credits]", String(pack.credits));
  form.set("metadata[tokens]", String(pack.tokens));
  form.set("payment_intent_data[metadata][kind]", "wallet_pack");
  form.set("payment_intent_data[metadata][profile_id]", userData.user.id);
  form.set("payment_intent_data[metadata][pack_id]", pack.id);
  if (membership?.stripe_customer_id) form.set("customer", membership.stripe_customer_id);
  else if (userData.user.email) form.set("customer_email", userData.user.email);

  const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", { method: "POST", headers: { Authorization: `Bearer ${secretKey}`, "Content-Type": "application/x-www-form-urlencoded" }, body: form.toString(), cache: "no-store" });
  const session = await stripeResponse.json() as { url?: string; error?: { message?: string } };
  if (!stripeResponse.ok || !session.url) return NextResponse.json({ message: session.error?.message ?? "Stripe Checkout could not be created." }, { status: 502 });
  return NextResponse.json({ url: session.url });
}
