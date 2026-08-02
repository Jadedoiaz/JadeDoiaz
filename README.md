# JADEDOIAZ.COM — Membership Platform Starter

A premium Next.js starter for Jade Doiaz’s scholarly sexual-health education platform. It includes:

- A responsive black, warm-white, and gold landing page
- Premium membership presentation for Free and Vibe ($9.55/month)
- A keyboard-accessible 3D interactive book simulator
- SEO metadata and JSON-LD starter markup
- Newsletter endpoint stub prepared for Resend
- Security-header defaults
- Supabase SQL starter for profiles, 20-photo limits, memberships, credits/tokens, classifieds, ads, and audit logs
- Sanity schema examples for scholarly theses and APA 7 citation records

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.


## Deploy on Vercel

This is a full-stack Next.js application, not a static `public`-folder site. The included `vercel.json` selects the Next.js framework and clears any inherited Output Directory override.

In **Vercel → Project Settings → Build and Deployment** use:

- Framework Preset: `Next.js`
- Build Command: leave at the framework default (`next build`)
- Output Directory: disable **Override** / leave blank
- Root Directory: the folder containing `package.json`

Do not set the Output Directory to `public`; that directory contains static assets only.

## Production integrations still required

The landing page and book are functional UI prototypes. Before launch, connect:

1. Supabase Auth, Postgres, Storage, and Row Level Security.
2. Stripe Checkout, Billing webhooks, and Customer Portal.
3. Sanity Studio and the thesis/citation schemas.
4. Resend Contacts, Segments, Broadcasts, and consent storage.
5. Moderation, malware scanning, image processing, rate limiting, and audit logging.
6. Locale-prefixed routes and reviewed translations.

See `ARCHITECTURE.md` and `supabase/schema.sql`.
