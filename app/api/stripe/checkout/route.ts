import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { tier?: unknown } | null;

  if (body?.tier !== "vibe") {
    return NextResponse.json({ message: "Unknown membership tier." }, { status: 400 });
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env.STRIPE_VIBE_PRICE_ID ?? process.env.NEXT_PUBLIC_STRIPE_VIBE_PRICE_ID;

  if (!secretKey || !priceId || priceId.includes("replace_me")) {
    return NextResponse.json(
      {
        message:
          "Stripe test mode is not connected. Add STRIPE_SECRET_KEY and STRIPE_VIBE_PRICE_ID in Vercel, then redeploy."
      },
      { status: 503 }
    );
  }

  const origin = new URL(request.url).origin;
  const form = new URLSearchParams();
  form.set("mode", "subscription");
  form.set("line_items[0][price]", priceId);
  form.set("line_items[0][quantity]", "1");
  form.set("success_url", `${origin}/membership?checkout=success&session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/membership?checkout=cancelled`);
  form.set("allow_promotion_codes", "true");
  form.set("billing_address_collection", "auto");
  form.set("metadata[tier]", "vibe");

  const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: form.toString(),
    cache: "no-store"
  });

  const session = (await stripeResponse.json()) as { url?: string; error?: { message?: string } };

  if (!stripeResponse.ok || !session.url) {
    return NextResponse.json(
      { message: session.error?.message ?? "Stripe Checkout could not be created." },
      { status: 502 }
    );
  }

  return NextResponse.json({ url: session.url });
}
