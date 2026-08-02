// Production outline only: verify Stripe signatures and make processing idempotent.
// Install `stripe`, then adapt this into app/api/stripe/webhook/route.ts.

/*
import Stripe from "stripe";
import { headers } from "next/headers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  const payload = await request.text();
  const signature = (await headers()).get("stripe-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });

  const event = stripe.webhooks.constructEvent(
    payload,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET!
  );

  // Store event.id first with a unique constraint. Ignore duplicates.
  // Handle checkout.session.completed, customer.subscription.updated/deleted,
  // invoice.paid, and invoice.payment_failed.
  // Update memberships through a trusted Supabase server client.

  return Response.json({ received: true });
}
*/
