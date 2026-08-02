import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!emailPattern.test(email)) {
    return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_SEGMENT_ID;

  if (!apiKey) {
    return NextResponse.json({
      message: "Preview accepted. Add RESEND_API_KEY to connect newsletter delivery."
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
      unsubscribed: false,
      ...(segmentId ? { segments: [{ id: segmentId }] } : {})
    }),
    cache: "no-store"
  });

  // A duplicate contact is already subscribed, so present the same safe response.
  if (!response.ok && response.status !== 409) {
    return NextResponse.json(
      { message: "Subscription could not be completed. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ message: "You’re on the list." });
}
