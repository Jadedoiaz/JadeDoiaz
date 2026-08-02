import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: unknown;
    firstName?: unknown;
    consent?: unknown;
  } | null;

  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const firstName = typeof body?.firstName === "string" ? body.firstName.trim().slice(0, 80) : "";
  const consent = body?.consent === true;

  if (!emailPattern.test(email)) {
    return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  if (!consent) {
    return NextResponse.json({ message: "Please confirm that you want to receive the newsletter." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_SEGMENT_ID;

  if (!apiKey || apiKey.includes("replace_me")) {
    return NextResponse.json({
      message: "Preview only: the form works, but this address was not saved because Resend is not connected."
    });
  }

  const response = await fetch("https://api.resend.com/contacts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      ...(firstName ? { first_name: firstName } : {}),
      unsubscribed: false,
      ...(segmentId && !segmentId.includes("replace_me") ? { segments: [{ id: segmentId }] } : {})
    }),
    cache: "no-store"
  });

  if (!response.ok && response.status !== 409) {
    const error = (await response.json().catch(() => null)) as { message?: string } | null;
    return NextResponse.json(
      { message: error?.message ?? "Subscription could not be completed. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ message: "You’re on the Salon list." });
}
