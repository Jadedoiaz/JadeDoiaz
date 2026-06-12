/*
  Vercel Serverless Function — /api/subscribe
  ─────────────────────────────────────────────
  1. Adds the visitor to Mailchimp audience
  2. Sends a branded welcome email via Resend

  Environment variables required in Vercel dashboard:
    MAILCHIMP_API_KEY     — Account → Extras → API keys
    MAILCHIMP_AUDIENCE_ID — Audience → Settings → Audience ID
    RESEND_API_KEY        — resend.com → API Keys
*/

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'A valid email address is required.' });
  }

  const clean         = email.toLowerCase().trim();
  const API_KEY       = process.env.MAILCHIMP_API_KEY;
  const AUDIENCE_ID   = process.env.MAILCHIMP_AUDIENCE_ID;
  const RESEND_KEY    = process.env.RESEND_API_KEY;

  if (!API_KEY || !AUDIENCE_ID) {
    console.error('Missing Mailchimp environment variables.');
    return res.status(500).json({ error: 'Service unavailable.' });
  }

  // ── 1. Mailchimp subscription ────────────────────────────────────────
  const dc   = API_KEY.split('-')[1];
  const mcUrl = `https://${dc}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members`;
  const auth  = Buffer.from(`anystring:${API_KEY}`).toString('base64');

  let isNewSubscriber = false;

  try {
    const mc   = await fetch(mcUrl, {
      method:  'POST',
      headers: { 'Authorization': `Basic ${auth}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email_address: clean,
        status:        'subscribed',
        tags:          ['pre-launch', 'landing-page'],
      }),
    });

    const mcData = await mc.json();

    if (mc.ok) {
      isNewSubscriber = true;   // genuinely new — send welcome email
    } else if (mcData.title === 'Member Exists') {
      isNewSubscriber = false;  // already on the list — no duplicate welcome
    } else {
      console.error('Mailchimp error:', mcData);
      return res.status(400).json({ error: mcData.detail || 'Subscription failed.' });
    }
  } catch (err) {
    console.error('Mailchimp request failed:', err);
    return res.status(500).json({ error: 'Connection issue — please try again.' });
  }

  // ── 2. Welcome email via Resend (new subscribers only) ───────────────
  if (isNewSubscriber && RESEND_KEY) {
    try {
      await fetch('https://api.resend.com/emails', {
        method:  'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_KEY}`,
          'Content-Type':  'application/json',
        },
        body: JSON.stringify({
          from:    'Jade Doiaz <correspondence@jadedoiaz.com>',
          to:      [clean],
          subject: 'You have been noted — Jade Doiaz',
          html:    welcomeHtml(clean),
          text:    welcomeText(),
        }),
      });
    } catch (err) {
      // Welcome email failure is non-blocking — subscription already succeeded
      console.error('Resend error:', err);
    }
  }

  return res.status(200).json({ success: true });
};


// ── Welcome email — HTML ──────────────────────────────────────────────

function welcomeHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>You have been noted — Jade Doiaz</title>
</head>
<body style="margin:0;padding:0;background-color:#0d211c;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">

<table width="100%" cellpadding="0" cellspacing="0" border="0"
  style="background-color:#0d211c;min-height:100vh;">
  <tr>
    <td align="center" style="padding:48px 20px;">

      <table width="100%" cellpadding="0" cellspacing="0" border="0"
        style="max-width:520px;">

        <!-- top rule -->
        <tr>
          <td style="padding-bottom:36px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr><td style="height:1px;background-color:rgba(194,163,93,0.35);font-size:0;line-height:0;">&nbsp;</td></tr>
            </table>
          </td>
        </tr>

        <!-- monogram -->
        <tr>
          <td align="center" style="padding-bottom:22px;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td align="center" width="68" height="68"
                  style="width:68px;height:68px;
                         border:1px solid rgba(194,163,93,0.45);
                         border-radius:50%;
                         font-family:Georgia,'Times New Roman',serif;
                         font-size:22px;font-style:italic;
                         color:#c2a35d;letter-spacing:0.12em;
                         text-align:center;vertical-align:middle;">
                  JD
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- eyebrow -->
        <tr>
          <td align="center" style="padding-bottom:22px;">
            <p style="margin:0;font-family:Arial,Helvetica,sans-serif;
                      font-size:9px;letter-spacing:0.42em;
                      text-transform:uppercase;color:rgba(194,163,93,0.6);">
              New Orleans &amp; Beyond
            </p>
          </td>
        </tr>

        <!-- gold rule -->
        <tr>
          <td align="center" style="padding-bottom:36px;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="52" height="1"
                  style="width:52px;height:1px;
                         background-color:rgba(194,163,93,0.35);
                         font-size:0;line-height:0;">&nbsp;</td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- main copy -->
        <tr>
          <td style="padding-bottom:14px;">
            <p style="margin:0;
                      font-family:Georgia,'Times New Roman',serif;
                      font-size:18px;font-style:italic;font-weight:normal;
                      line-height:1.8;color:#ece5d6;
                      text-align:center;">
              Your correspondence address<br>has been received.
            </p>
          </td>
        </tr>

        <tr>
          <td style="padding-bottom:14px;">
            <p style="margin:0;
                      font-family:Georgia,'Times New Roman',serif;
                      font-size:15px;font-style:normal;
                      line-height:1.85;color:rgba(236,229,214,0.6);
                      text-align:center;">
              The chamber is forming. Those who have arrived<br>
              before the opening are rare. You are among them.
            </p>
          </td>
        </tr>

        <tr>
          <td style="padding-bottom:36px;">
            <p style="margin:0;
                      font-family:Georgia,'Times New Roman',serif;
                      font-size:15px;font-style:normal;
                      line-height:1.85;color:rgba(236,229,214,0.6);
                      text-align:center;">
              When it opens, you will know.
            </p>
          </td>
        </tr>

        <!-- sign-off rule -->
        <tr>
          <td align="center" style="padding-bottom:20px;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="52" height="1"
                  style="width:52px;height:1px;
                         background-color:rgba(194,163,93,0.35);
                         font-size:0;line-height:0;">&nbsp;</td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- sign-off -->
        <tr>
          <td align="center" style="padding-bottom:48px;">
            <p style="margin:0;
                      font-family:Georgia,'Times New Roman',serif;
                      font-size:20px;font-style:italic;
                      color:#c2a35d;letter-spacing:0.04em;">
              — Jade
            </p>
          </td>
        </tr>

        <!-- bottom rule -->
        <tr>
          <td style="padding-bottom:24px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr><td style="height:1px;background-color:rgba(194,163,93,0.2);font-size:0;line-height:0;">&nbsp;</td></tr>
            </table>
          </td>
        </tr>

        <!-- footer -->
        <tr>
          <td align="center">
            <p style="margin:0 0 8px 0;
                      font-family:Georgia,'Times New Roman',serif;
                      font-size:11px;font-style:italic;
                      color:rgba(194,163,93,0.4);letter-spacing:0.08em;">
              jadedoiaz.com
            </p>
            <p style="margin:0;
                      font-family:Arial,Helvetica,sans-serif;
                      font-size:9px;color:rgba(236,229,214,0.2);
                      letter-spacing:0.06em;">
              You received this because you signed up at jadedoiaz.com
            </p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>

</body>
</html>`;
}


// ── Welcome email — plain text fallback ──────────────────────────────

function welcomeText() {
  return `Your correspondence address has been received.

The chamber is forming. Those who have arrived before the opening are rare. You are among them.

When it opens, you will know.

— Jade

jadedoiaz.com
New Orleans & Beyond

You received this because you signed up at jadedoiaz.com`;
}
