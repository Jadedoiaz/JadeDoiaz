import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type MailchimpResponse = { title?: string; detail?: string };

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown; firstName?: unknown; consent?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const firstName = typeof body?.firstName === "string" ? body.firstName.trim().slice(0, 80) : "";
  const consent = body?.consent === true;

  if (!emailPattern.test(email)) return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  if (!consent) return NextResponse.json({ message: "Please confirm that you want to receive the newsletter." }, { status: 400 });

  const mailchimpKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const resendKey = process.env.RESEND_API_KEY;

  if (!mailchimpKey || !audienceId) {
    return NextResponse.json({ message: "Newsletter service is not configured." }, { status: 503 });
  }

  const dataCenter = mailchimpKey.split("-")[1];
  if (!dataCenter) return NextResponse.json({ message: "Mailchimp configuration is invalid." }, { status: 503 });

  const auth = Buffer.from(`anystring:${mailchimpKey}`).toString("base64");
  let isNewSubscriber = false;

  try {
    const response = await fetch(`https://${dataCenter}.api.mailchimp.com/3.0/lists/${audienceId}/members`, {
      method: "POST",
      headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        email_address: email,
        status: "subscribed",
        merge_fields: firstName ? { FNAME: firstName } : undefined,
        tags: ["website", "salon-newsletter"]
      }),
      cache: "no-store"
    });

    const result = (await response.json().catch(() => null)) as MailchimpResponse | null;
    if (response.ok) isNewSubscriber = true;
    else if (result?.title !== "Member Exists") {
      return NextResponse.json({ message: result?.detail ?? "Subscription could not be completed." }, { status: 502 });
    }
  } catch (error) {
    console.error("Mailchimp subscription error", error);
    return NextResponse.json({ message: "The newsletter service could not be reached. Please try again." }, { status: 502 });
  }

  if (isNewSubscriber && resendKey) {
    try {
      const resend = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Jade Doiaz <correspondence@jadedoiaz.com>",
          to: [email],
          subject: "You have been noted — Jade Doiaz",
          html: welcomeHtml(),
          text: welcomeText()
        }),
        cache: "no-store"
      });
      if (!resend.ok) console.error("Resend welcome email failed", await resend.text());
    } catch (error) {
      console.error("Resend welcome email error", error);
    }
  }

  return NextResponse.json({ message: isNewSubscriber ? "You’re on the Salon list. Check your inbox for Jade’s welcome note." : "You’re already on the Salon list." });
}

function welcomeHtml() {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><meta name="color-scheme" content="dark"><title>You have been noted — Jade Doiaz</title></head><body style="margin:0;padding:0;background-color:#090908;-webkit-text-size-adjust:100%;"><table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#090908;min-height:100vh;"><tr><td align="center" style="padding:48px 20px;"><table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;border:1px solid rgba(210,167,83,.35);"><tr><td style="padding:42px 38px;"><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background:#d2a753;font-size:0;line-height:0">&nbsp;</td></tr></table><p style="margin:34px 0 10px;text-align:center;font-family:Georgia,'Times New Roman',serif;font-size:30px;color:#f4efe4;">JadeDoiaz.com</p><p style="margin:0 0 30px;text-align:center;font-family:Arial,sans-serif;font-size:9px;letter-spacing:.38em;text-transform:uppercase;color:#d2a753;">New Orleans &amp; Beyond</p><p style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-size:19px;font-style:italic;line-height:1.8;color:#f4efe4;text-align:center;">Your correspondence address<br>has been received.</p><p style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.85;color:rgba(244,239,228,.65);text-align:center;">The chamber is forming. Those who have arrived before the opening are rare. You are among them.</p><p style="margin:0 0 34px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.85;color:rgba(244,239,228,.65);text-align:center;">When it opens, you will know.</p><p style="margin:0 0 36px;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-style:italic;color:#d2a753;text-align:center;">— Jade</p><table width="100%" cellpadding="0" cellspacing="0"><tr><td style="height:1px;background:rgba(210,167,83,.25);font-size:0;line-height:0">&nbsp;</td></tr></table><p style="margin:24px 0 0;text-align:center;font-family:Arial,sans-serif;font-size:9px;color:rgba(244,239,228,.35);">You received this because you signed up at jadedoiaz.com</p></td></tr></table></td></tr></table></body></html>`;
}

function welcomeText() {
  return `Your correspondence address has been received.\n\nThe chamber is forming. Those who have arrived before the opening are rare. You are among them.\n\nWhen it opens, you will know.\n\n— Jade\n\njadedoiaz.com\nNew Orleans & Beyond`;
}
