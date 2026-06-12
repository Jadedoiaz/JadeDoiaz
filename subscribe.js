/*
  Vercel Serverless Function — /api/subscribe
  Handles Mailchimp subscriber sign-ups from the landing page.

  Environment variables required (set in Vercel dashboard):
    MAILCHIMP_API_KEY     — found under Account → Extras → API keys
    MAILCHIMP_AUDIENCE_ID — found under Audience → Settings → Audience ID

  The data centre (e.g. "us21") is extracted automatically from the API key.
*/

module.exports = async function handler(req, res) {
  // only accept POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;

  // basic email guard
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'A valid email address is required.' });
  }

  const API_KEY     = process.env.MAILCHIMP_API_KEY;
  const AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID;

  if (!API_KEY || !AUDIENCE_ID) {
    console.error('Missing Mailchimp environment variables.');
    return res.status(500).json({ error: 'Service unavailable.' });
  }

  // the data centre is the suffix after the dash in the API key (e.g. "us21")
  const dc  = API_KEY.split('-')[1];
  const url = `https://${dc}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members`;

  // Mailchimp uses HTTP Basic Auth — any username, API key as password
  const auth = Buffer.from(`anystring:${API_KEY}`).toString('base64');

  try {
    const mc = await fetch(url, {
      method:  'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type':  'application/json',
      },
      body: JSON.stringify({
        email_address: email.toLowerCase().trim(),
        status:        'subscribed',
        tags:          ['pre-launch', 'landing-page'],
      }),
    });

    const data = await mc.json();

    // already subscribed — treat as success, no need to alarm the visitor
    if (mc.status === 400 && data.title === 'Member Exists') {
      return res.status(200).json({ success: true });
    }

    if (!mc.ok) {
      console.error('Mailchimp error:', data);
      return res.status(400).json({ error: data.detail || 'Subscription failed.' });
    }

    return res.status(200).json({ success: true });

  } catch (err) {
    console.error('Subscription error:', err);
    return res.status(500).json({ error: 'Connection issue — please try again.' });
  }
};
