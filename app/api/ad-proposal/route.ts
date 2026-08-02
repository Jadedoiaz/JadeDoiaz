import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max = 3000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char] ?? char);
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const company = clean(body?.company, 120);
  const contactName = clean(body?.contactName, 100);
  const email = clean(body?.email, 200).toLowerCase();
  const website = clean(body?.website, 300);
  const placement = clean(body?.placement, 120);
  const budget = clean(body?.budget, 100);
  const dates = clean(body?.dates, 120);
  const audience = clean(body?.audience, 160);
  const alignment = clean(body?.alignment, 1600);
  const proposal = clean(body?.proposal, 3000);
  const consent = body?.consent === true;

  if (!company || !contactName || !emailPattern.test(email) || !placement || !budget || !alignment || !proposal || !consent) {
    return NextResponse.json({ message: "Complete all required proposal fields." }, { status: 400 });
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) return NextResponse.json({ message: "Proposal email service is not configured." }, { status: 503 });

  const rows = [
    ["Company", company], ["Contact", contactName], ["Email", email], ["Website", website || "Not provided"],
    ["Placement", placement], ["Budget", budget], ["Dates", dates || "Flexible"], ["Audience", audience || "Not provided"],
    ["Alignment", alignment], ["Proposal", proposal]
  ];
  const htmlRows = rows.map(([label, value]) => `<tr><td style="padding:10px;border-bottom:1px solid #e5dccb;font-weight:bold;vertical-align:top">${escapeHtml(label)}</td><td style="padding:10px;border-bottom:1px solid #e5dccb;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "JadeDoiaz.com <correspondence@jadedoiaz.com>",
      to: ["hello@jadedoiaz.com"],
      reply_to: email,
      subject: `Ad space proposal — ${company}`,
      html: `<div style="font-family:Arial,sans-serif;background:#f4efe4;padding:30px;color:#16130f"><h1 style="font-family:Georgia,serif">New Ad Space Proposal</h1><table style="width:100%;border-collapse:collapse;background:#fff">${htmlRows}</table></div>`,
      text: rows.map(([label, value]) => `${label}: ${value}`).join("\n\n")
    }),
    cache: "no-store"
  });

  if (!response.ok) {
    console.error("Ad proposal Resend error", await response.text());
    return NextResponse.json({ message: "The proposal could not be delivered. Please email hello@jadedoiaz.com." }, { status: 502 });
  }

  return NextResponse.json({ message: "Your proposal was delivered for review." });
}
