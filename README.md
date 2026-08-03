# JADEDOIAZ.COM

JadeDoiaz.com is an evidence-informed adult education, editorial, and membership platform built with the Next.js App Router. The experience combines a black, warm-ivory, and gold visual system with readable scholarship, interactive learning, member tools, and secure service integrations.

## Current platform

### Editorial and education

- Responsive homepage and Research Salon
- Sanity-managed Blog with individual essay pages
- Research Library with public and Vibe-gated entries
- APA-formatted source index with direct citation links
- Interactive educational guide, *The Architecture of Intimacy*
- Newsletter, contact, advertising-proposal, and legal pages
- Page-specific metadata, JSON-LD, sitemap, and responsive layouts

### Accounts and membership

- Supabase registration, email confirmation, sign-in, sign-out, and password recovery
- Free and Vibe membership access
- Member account dashboard and global signed-in navigation state
- Private profile-media storage with moderation status
- Membership management and billing portal access

### Intimacy Lab and community features

- Guest learning scenario
- Visual Arcade games and classic scenario challenges
- Credits, Tokens, score rewards, progress records, and badges
- Optional one-time wallet packs
- Member classifieds with submission and moderation flows

### Commerce and correspondence

- Stripe Checkout for recurring Vibe membership and wallet packs
- Signed Stripe webhook processing and checkout reconciliation
- Mailchimp subscriber management
- Resend welcome, contact, and advertising-proposal email delivery
- Sponsored-content integration on approved public routes

## Technology

- Next.js 16 and React 19
- TypeScript
- Supabase Auth, PostgreSQL, Storage, and row-level security
- Sanity structured content
- Stripe Checkout, customer portal, and webhooks
- Mailchimp and Resend
- Vercel hosting and deployment

## Project structure

```text
app/          Next.js routes, server actions, API handlers, and page styles
components/   Shared interface and interactive components
lib/          Content, service clients, queries, games, wallet, and badge logic
sanity/       Sanity schema definitions
supabase/     Database schema and platform records
docs/         Internal project documentation
public/       Static public assets
```

## Branch workflow

- `main` contains the public landing experience connected to the live domain.
- `feature/live-platform-integration` contains the complete platform under active development.
- Promotion to `main` requires explicit review and authorization.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Quality checks:

```bash
npm run lint
npm run build
```

## Environment configuration

The application uses environment-scoped credentials. Never commit secrets to the repository.

```text
NEXT_PUBLIC_SITE_URL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
SANITY_PROJECT_ID
SANITY_DATASET
SANITY_API_TOKEN
STRIPE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_VIBE_PRICE_ID
STRIPE_WEBHOOK_SECRET
MAILCHIMP_API_KEY
MAILCHIMP_AUDIENCE_ID
RESEND_API_KEY
RESEND_SEGMENT_ID
NEWSLETTER_FROM
```

After changing environment variables, create a fresh deployment so server and client configuration remain synchronized.

## Operational safeguards

- No branch is promoted to `main` without explicit authorization.
- Payment credentials remain isolated by deployment environment.
- Account confirmation uses one consistent email-verification flow.
- Private member uploads remain access-controlled and subject to moderation.
- Service secrets remain server-side.
- Internal configuration diagnostics are not exposed through public pages or endpoints.

## Contact

Platform correspondence and reviewed partnership proposals are directed to `hello@jadedoiaz.com`.
