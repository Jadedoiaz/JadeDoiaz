# JADEDOIAZ.COM — Connected Preview Starter

A premium Next.js membership-platform preview for Jade Doiaz’s scholarly sexual-health education brand.

## What can be tested immediately

After a successful Vercel deployment, open the generated Preview URL and test:

- `/` — landing page
- `/membership` — full tier comparison and Stripe test-checkout button
- `/library` — clickable thesis library
- `/library/consent-as-relational-practice` — public sample thesis
- `/library/vocabulary-of-desire` — Vibe-gated sample structure
- `/sources` — clickable APA-style source index
- `/salon` — Research Salon and newsletter entry point
- `/newsletter` — dedicated newsletter page
- `/classifieds` — moderated-listings preview
- `/sign-in` and `/sign-up` — honest authentication previews
- `/book` — interactive page-flip simulator
- `/test-mode` — integration-status dashboard

## Vercel preview mode

Push to a non-production GitHub branch. Vercel creates a unique Preview Deployment URL for that commit.

If clicking anywhere opens a white comment box, Vercel Comments mode is active. Open the Vercel Toolbar and turn off Comment mode, or press `c` to toggle the comment placement cursor.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Vercel settings

- Framework Preset: `Next.js`
- Build Command: framework default (`next build`)
- Output Directory: override disabled / blank
- Root Directory: folder containing `package.json`
- Install Command: default

Do not set the Output Directory to `public`.

## Connections

### Stripe test membership

The `/api/stripe/checkout` route is implemented.

Add these Vercel environment variables for Preview:

```text
STRIPE_SECRET_KEY=sk_test_...
STRIPE_VIBE_PRICE_ID=price_...
```

Create the Price in Stripe as a recurring monthly price for **$9.55**. Keep the account in a sandbox/test environment until checkout, renewals, cancellations, failed payments, and webhooks are validated.

The next billing step is implementing the signed Stripe webhook so completed subscriptions update Supabase membership entitlements.

### Resend newsletter

The `/api/newsletter` route is implemented and records explicit form consent.

Add:

```text
RESEND_API_KEY=re_...
RESEND_SEGMENT_ID=...
```

Add and verify a sending domain in Resend before sending newsletter broadcasts from the Jade Doiaz domain. Without the API key, the form clearly states that the test address was not saved.

### Supabase membership backend

`supabase/schema.sql` includes starter tables, Row Level Security, the 20-photo cap, credits/tokens ledger, memberships, classifieds, ads, and audit records.

Still required in application code:

- Supabase Auth and secure session cookies
- free-profile creation after sign-up
- member photo upload/storage/moderation
- Stripe webhook entitlement updates
- library route protection
- account and billing portal pages
- credits/tokens server actions
- classified submission and moderation flows

### Sanity research library

The test build now uses local sample content so every library link works immediately. Sanity schema examples are included under `sanity/schemaTypes`.

Still required:

- create/connect a Sanity project
- embed or separately deploy Sanity Studio
- configure a Sanity client
- query thesis and citation records
- render Portable Text
- replace the local sample data in `lib/content.ts`
- generate the public source count from actual citation documents

The previous decorative claim of “124 sources” has been removed until 124 verified source records actually exist.

## Validation

All TypeScript and TSX source files were transpiled through the TypeScript parser without syntax errors. A complete dependency installation and `next build` could not be run in this environment because its internal npm mirror does not contain the required public packages.
