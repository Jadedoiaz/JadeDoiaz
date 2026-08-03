import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const code = request.nextUrl.searchParams.get("code");
  const type = request.nextUrl.searchParams.get("type") as EmailOtpType | null;
  const requestedNext = request.nextUrl.searchParams.get("next");
  const next = requestedNext?.startsWith("/") ? requestedNext : "/account";
  const supabase = await createClient();
  let error: Error | null = null;

  if (tokenHash && type) ({ error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type }));
  else if (code) ({ error } = await supabase.auth.exchangeCodeForSession(code));
  else error = new Error("The confirmation link is incomplete or has expired.");

  if (!error) {
    const destination = new URL(next, request.url);
    destination.searchParams.set("message", "Email confirmed. Your member account is ready.");
    return NextResponse.redirect(destination);
  }
  return NextResponse.redirect(new URL(`/sign-in?message=${encodeURIComponent(error.message)}`, request.url));
}
