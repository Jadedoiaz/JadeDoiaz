# JADEDOIAZ.COM Architectural Map

## Recommended stack

| Layer | Recommendation | Purpose |
|---|---|---|
| Web application | Next.js 16 App Router + TypeScript | Server Components, route handlers, metadata, streaming, gated pages |
| UI | Tailwind CSS 4 + custom design tokens | Production component system; this starter uses dependency-free custom CSS with the same token approach |
| Editorial CMS | Sanity Studio + Portable Text | Theses, APA references, guides, translation variants, scheduled publishing |
| Identity / database | Supabase Auth + PostgreSQL | Members, roles, entitlements, classifieds, wallet ledger, moderation |
| User media | Supabase Storage | Profile photos with signed access and RLS policies |
| Billing | Stripe Checkout + Billing + Customer Portal | Vibe subscription, invoices, payment methods, self-service cancellation |
| Email | Resend Contacts + Segments + Broadcasts | Newsletter, lifecycle email, audience segmentation, unsubscribe handling |
| Hosting | Vercel | Next.js deployment, preview environments, analytics, cron entry points |
| Monitoring | Sentry + structured application logs | Errors, traces, release health, audit investigation |
| Moderation | Admin review queue + automated image/file scanning | Protect members, vendors, classifieds, and uploaded media |

## System map

```text
Reader / Member / Vendor / Admin
              │
              ▼
       Next.js application
  ┌───────────┼────────────┐
  │           │            │
Public SEO  Member app   Admin console
pages       / account    / moderation
  │           │            │
  ├──── Sanity Content Lake ──── theses, citations, guides, translations
  ├──── Supabase Auth/Postgres ─ members, roles, access, ledger, listings
  ├──── Supabase Storage ─────── profile photos, admin video metadata
  ├──── Stripe ───────────────── checkout, billing state, customer portal
  └──── Resend ───────────────── contacts, segments, broadcasts, notices
```

## Bounded contexts

### 1. Publishing

- `thesis`: title, abstract, slug, access tier, body, author, review status, publication date.
- `citation`: APA 7 source fields, DOI/URL, source type, verification notes.
- `guide`: chapters and pages used by the interactive book.
- Citation references should be structured objects rather than unvalidated plain text.
- Render a References section and inline citation marks from the same source records.

### 2. Membership and entitlements

- `FREE`: selected articles and limited book previews.
- `VIBE`: all premium theses, complete guides, classifieds access, rewards, up to 20 profile photos.
- Stripe is the billing authority; the application database is the fast entitlement cache.
- Access changes only after a verified webhook updates the membership record.
- Use the Stripe Customer Portal for cancellations, payment methods, and invoices.

### 3. Profiles and media

- Enforce the 20-photo maximum in the database, not only the UI.
- Store original uploads privately; publish resized derivatives.
- Validate MIME type, decoded file signature, dimensions, and file size.
- Strip metadata, scan files, generate thumbnails, and retain moderation status.
- Video upload routes require `ADMIN` role and a separate storage prefix/policy.

### 4. Credits and tokens

Treat rewards as an immutable ledger:

- `wallets` stores cached balances.
- `ledger_entries` stores every earn/spend/adjustment with an idempotency key.
- Never let clients directly set balances.
- Server-side transactions update the ledger and balance together.
- Tokens should unlock access or platform perks, not represent cash or transferable value unless a separate legal review approves that model.

### 5. Classifieds

- Draft → pending review → published → expired/rejected.
- Reporting, blocking, moderation notes, and audit history are mandatory.
- Require 18+ attestation and prohibit exploitation, trafficking, illegal services, harassment, and non-consensual imagery.
- Keep private contact details off public pages; use a relay or member inbox in later phases.

### 6. Advertising

- Vendor proposal form creates `ad_proposals` with status and evidence fields.
- Approved creative becomes an `ad_asset`; placements are scheduled separately.
- Every impression/click event records campaign and placement IDs.
- Admin can pause a campaign immediately.
- Clearly label paid placements and reject misleading medical claims.

## Localization

Use locale-prefixed routes such as `/en/research/...` and `/es/research/...`.

1. Detect a likely locale from the browser `Accept-Language` header.
2. IP country may inform a first suggestion, but should not silently override language.
3. Provide a visible language switcher and persist the choice in a cookie.
4. Store reviewed translations in Sanity; do not translate medical or consent terminology on every request without human review.
5. Generate canonical and `hreflang` metadata for every translated page.

## SEO and AEO

- Dynamic title, description, canonical URL, robots rules, Open Graph, and social cards.
- `Article`/`ScholarlyArticle`, `Person`, `Organization`, `BreadcrumbList`, and `WebSite` JSON-LD.
- Concise answer summaries, descriptive headings, definitions, author credentials, last-reviewed dates, and citations.
- XML sitemap by locale and content type.
- Premium article strategy: public abstract/indexable metadata plus gated body, with correct subscription/paywall markup where applicable.
- Meta keywords may be included for legacy/internal use, but modern Google Search does not use them for ranking.

## Admin information architecture

```text
Overview
Members
  ├─ Profiles
  ├─ Memberships
  ├─ Media review
  └─ Reports / suspensions
Publishing
  ├─ Theses (Sanity Studio deep link)
  ├─ Guides / book pages
  └─ Citations / editorial review
Commerce
  ├─ Stripe subscriptions
  ├─ Credits ledger
  └─ Refund / adjustment audit
Marketplace
  ├─ Classifieds moderation
  ├─ Ad proposals
  └─ Placements / campaigns
Communications
  ├─ Newsletter subscribers
  ├─ Segments
  └─ Delivery logs
System
  ├─ Roles / permissions
  ├─ Feature flags
  ├─ Site settings
  └─ Audit log
```

## Delivery phases

### Phase 1 — Foundation

Brand system, public pages, CMS schemas, Auth, Free/Vibe entitlements, Stripe Checkout/webhooks, account shell, SEO baseline.

### Phase 2 — Member experience

Profile photos, private storage, credits ledger, full research library, bookmarks, book progress, customer portal.

### Phase 3 — Community and revenue

Classifieds moderation, ad proposal workflow, placement manager, newsletter segmentation, translation workflows.

### Phase 4 — Hardening

Accessibility audit, penetration test, privacy/legal review, content safety operations, disaster recovery, load testing, analytics and conversion optimization.
