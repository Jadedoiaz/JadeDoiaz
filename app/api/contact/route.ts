import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
const escapeHtml = (value: string) => value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char] ?? char);

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const name = clean(body?.name, 100);
  const email = clean(body?.email, 200).toLowerCase();
  const topic = clean(body?.topic, 100) || "General inquiry";
  const message = clean(body?.message, 4000);
  const consent = body?.consent === "on" || body?.consent === true;

  if (name.length < 2 || !emailPattern.test(email) || message.length < 20 || !consent) {
    return NextResponse.json({ message: "Complete all required fields before sending." }, { status: 400 });
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) return NextResponse.json({ message: "Email delivery is temporarily unavailable. Please email hello@jadedoiaz.com." }, { status: 503 });

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "JadeDoiaz.com <correspondence@jadedoiaz.com>",
      to: ["hello@jadedoiaz.com"],
      reply_to: email,
      subject: `${topic} — ${name}`,
      html: `<div style="font-family:Arial,sans-serif;background:#f4efe4;padding:30px;color:#16130f"><h1 style="font-family:Georgia,serif">New Contact Message</h1><p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p><strong>Topic:</strong> ${escapeHtml(topic)}</p><div style="white-space:pre-wrap;background:#fff;padding:22px;border:1px solid #d8c7a7">${escapeHtml(message)}</div></div>`,
      text: `From: ${name} <${email}>\nTopic: ${topic}\n\n${message}`
    }),
    cache: "no-store"
  });

  if (!response.ok) {
    console.error("Contact Resend error", await response.text());
    return NextResponse.json({ message: "The message could not be delivered. Please email hello@jadedoiaz.com." }, { status: 502 });
  }
  return NextResponse.json({ message: "Your message was delivered. Thank you." });
}
