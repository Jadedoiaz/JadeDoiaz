import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

function safePath(value: string | null) {
  return value?.startsWith("/") && !value.startsWith("//") ? value : null;
}

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const code = request.nextUrl.searchParams.get("code");
  const type = request.nextUrl.searchParams.get("type") as EmailOtpType | null;
  const requestedNext = safePath(request.nextUrl.searchParams.get("next"));
  const supabase = await createClient();
  let error: Error | null = null;

  if (tokenHash && type) ({ error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type }));
  else if (code) ({ error } = await supabase.auth.exchangeCodeForSession(code));
  else error = new Error("The confirmation link is incomplete or has expired.");

  if (!error) {
    const isPasswordRecovery = type === "recovery" || requestedNext === "/reset-password";
    if (isPasswordRecovery) {
      const destination = new URL("/reset-password", request.url);
      destination.searchParams.set("message", "Recovery link verified. Choose your new password below.");
      return NextResponse.redirect(destination);
    }

    const { data } = await supabase.auth.getUser();
    const isVibeEnrollment = data.user?.user_metadata?.membership_intent === "vibe";
    const next = requestedNext ?? (isVibeEnrollment ? "/join-vibe" : "/account");
    const destination = new URL(next, request.url);
    destination.searchParams.set("confirmed", "1");
    destination.searchParams.set("message", isVibeEnrollment ? "Email confirmed. Opening Vibe checkout now." : "Email confirmed. Your member account is ready.");
    return NextResponse.redirect(destination);
  }

  const retry = new URL(type === "recovery" || requestedNext === "/reset-password" ? "/forgot-password" : "/sign-in", request.url);
  retry.searchParams.set("message", error.message);
  if (!retry.pathname.includes("forgot-password")) retry.searchParams.set("next", requestedNext ?? "/account");
  return NextResponse.redirect(retry);
}
