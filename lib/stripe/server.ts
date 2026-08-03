export type StripeSecretKeyResult =
  | { ok: true; secretKey: string }
  | { ok: false; reason: "missing" | "live_key_blocked" };

export function getStripeSecretKey(): StripeSecretKeyResult {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey) return { ok: false, reason: "missing" };

  const isLiveKey = secretKey.startsWith("sk_live_") || secretKey.startsWith("rk_live_");
  const isAuthorizedProduction =
    process.env.VERCEL_ENV === "production" && process.env.VERCEL_GIT_COMMIT_REF === "main";

  if (isLiveKey && !isAuthorizedProduction) {
    console.error("Blocked live Stripe credentials outside the authorized production deployment.", {
      vercelEnv: process.env.VERCEL_ENV ?? "unset",
      gitRef: process.env.VERCEL_GIT_COMMIT_REF ?? "unset"
    });
    return { ok: false, reason: "live_key_blocked" };
  }

  return { ok: true, secretKey };
}
