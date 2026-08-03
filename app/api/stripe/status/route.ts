import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  const key = process.env.STRIPE_SECRET_KEY;
  const mode = key?.startsWith("sk_test_") ? "test" : key?.startsWith("sk_live_") ? "live" : "missing";
  const walletSyncConfigured = Boolean(process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY);

  return NextResponse.json(
    {
      configured: Boolean(key),
      mode,
      environment: process.env.VERCEL_ENV ?? "unknown",
      walletSyncConfigured
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
