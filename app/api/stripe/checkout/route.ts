import { NextResponse } from "next/server";
import { getStripeSecretKey } from "@/lib/stripe/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { tier?: unknown } | null;
  if (body?.tier !== "vibe") return NextResponse.json({ message: "Unknown membership tier." }, { status: 400 });

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return NextResponse.json({ message: "Please sign in or create a free account before upgrading." }, { status: 401 });

  const stripeCredentials = getStripeSecretKey();
  if (!stripeCredentials.ok) {
    return NextResponse.json({ message: "Secure billing is temporarily unavailable." }, { status: 503 });
  }
  const secretKey = stripeCredentials.secretKey;
  const configuredPriceId = process.env.STRIPE_VIBE_PRICE_ID ?? process.env.NEXT_PUBLIC_STRIPE_VIBE_PRICE_ID;
  const priceId = configuredPriceId?.startsWith("price_") ? configuredPriceId : undefined;

  const { data: membership } = await supabase
    .from("memberships")
    .select("stripe_customer_id")
    .eq("profile_id", userData.user.id)
    .single();

  const origin = new URL(request.url).origin;
  const form = new URLSearchParams();
  form.set("mode", "subscription");
  form.set("line_items[0][quantity]", "1");

  if (priceId) {
    form.set("line_items[0][price]", priceId);
  } else {
    form.set("line_items[0][price_data][currency]", "usd");
    form.set("line_items[0][price_data][unit_amount]", "955");
    form.set("line_items[0][price_data][recurring][interval]", "month");
    form.set("line_items[0][price_data][product_data][name]", "Jade Doiaz Vibe Membership");
    form.set("line_items[0][price_data][product_data][description]", "Monthly premium library, books, Intimacy Lab, profile tools, and classifieds access.");
  }

  form.set("success_url", `${origin}/api/stripe/checkout/complete?session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/membership?checkout=cancelled`);
  form.set("allow_promotion_codes", "true");
  form.set("billing_address_collection", "auto");
  form.set("client_reference_id", userData.user.id);
  form.set("metadata[profile_id]", userData.user.id);
  form.set("metadata[kind]", "membership");
  form.set("subscription_data[metadata][profile_id]", userData.user.id);

  if (membership?.stripe_customer_id) form.set("customer", membership.stripe_customer_id);
  else if (userData.user.email) form.set("customer_email", userData.user.email);

  const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: form.toString(),
    cache: "no-store"
  });

  const session = await stripeResponse.json() as { url?: string; error?: { message?: string } };
  if (!stripeResponse.ok || !session.url) {
    return NextResponse.json({ message: session.error?.message ?? "Stripe Checkout could not be created." }, { status: 502 });
  }

  return NextResponse.json({ url: session.url });
}
