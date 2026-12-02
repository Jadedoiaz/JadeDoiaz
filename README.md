# JADEDOIAZ.COM — Luxury Black & Gold Build

A Next.js App Router project redesigned to match the approved JadeDoiaz.com mockup: premium black, warm ivory, fine gold framing, soft bokeh, elegant serif typography, editorial cards, and restrained ornamental motion.

## Included

- Mockup-matched responsive homepage
- Research Salon cards with working article links
- Blog index and individual essay pages
- Research library, APA source index, and thesis pages
- Free and Vibe membership pages
- Stripe test Checkout route
- Signed Stripe webhook route
- Digital interactive page-flip book
- Mailchimp newsletter storage
- Existing Resend welcome email
- Ad Space Proposal page and Resend delivery route
- Classifieds preview
- Privacy, terms, and educational disclaimer previews
- SEO metadata, JSON-LD, and sitemap

## Existing Vercel variables used

```text
MAILCHIMP_API_KEY
MAILCHIMP_AUDIENCE_ID
RESEND_API_KEY
STRIPE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_VIBE_PRICE_ID
STRIPE_WEBHOOK_SECRET
NEXT_PUBLIC_SITE_URL
```

The ad proposal form uses the existing `RESEND_API_KEY` and sends proposals to `hello@jadedoiaz.com`.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Vercel

- Framework preset: Next.js
- Root directory: repository root
- Build command: default (`next build`)
- Output directory: blank / automatic
- Install command: default

After environment-variable changes, redeploy. Use Stripe test keys and the Stripe test Price ID until the complete member-account system is ready.

## Important next phase

Stripe can collect a test subscription now, and the webhook verifies Stripe signatures. Actual Vibe entitlement, sign-up, sign-in, profile photos, credits, tokens, and authenticated classifieds still require Supabase Auth and database application wiring.

The blog and library currently use structured local content. Sanity schemas remain included for the CMS migration.

---

## New in this branch: Domina Jade static website

See `WEBSITE.md` for the static site (index.html + 7 pages, css/, js/, server.js) added on this branch.
