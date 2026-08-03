import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function describe(value: string | undefined) {
  const trimmed = value?.trim();
  return {
    configured: Boolean(trimmed),
    length: trimmed?.length ?? 0,
    format: trimmed?.startsWith("sb_secret_")
      ? "modern_secret"
      : trimmed?.startsWith("eyJ")
        ? "jwt"
        : trimmed
          ? "other"
          : "missing"
  };
}

export function GET() {
  const stripeKey = process.env.STRIPE_SECRET_KEY?.trim();
  const mode = stripeKey?.startsWith("sk_test_") ? "test" : stripeKey?.startsWith("sk_live_") ? "live" : "missing";
  const supabaseSecret = describe(process.env.SUPABASE_SECRET_KEY);
  const supabaseServiceRole = describe(process.env.SUPABASE_SERVICE_ROLE_KEY);

  return NextResponse.json(
    {
      configured: Boolean(stripeKey),
      mode,
      environment: process.env.VERCEL_ENV ?? "unknown",
      branch: process.env.VERCEL_GIT_COMMIT_REF ?? "unknown",
      walletSyncConfigured: supabaseSecret.configured || supabaseServiceRole.configured,
      supabaseSecret,
      supabaseServiceRole
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
