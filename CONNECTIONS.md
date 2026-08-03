# Service Integrations

JadeDoiaz.com uses environment-scoped service credentials and server-side integrations. Secrets must never be committed to the repository or exposed through public pages, client bundles, or diagnostic endpoints.

## Supabase

Supabase provides the member-data and authentication layer.

### Responsibilities

- Account registration, email confirmation, sign-in, sign-out, and password recovery
- Member profiles and membership records
- Credits, Tokens, rewards, challenge progress, and badge records
- Classified submissions and moderation state
- Private profile-media storage and access control
- PostgreSQL persistence and row-level security

### Environment variables

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
```

Administrative credentials are server-only. Standard member actions use the authenticated Supabase session and applicable row-level security policies.

## Sanity

Sanity is the structured editorial source of truth.

### Managed content

- Blog essays and article metadata
- Research Library entries
- APA citation records
- Categories and author records
- Interactive-guide chapters and supporting content

### Environment variables

```text
SANITY_PROJECT_ID
SANITY_DATASET
SANITY_API_TOKEN
```

Public pages read published content. Content-management credentials remain server-side or within the authorized Sanity Studio.

## Stripe

Stripe provides membership billing and one-time wallet purchases.

### Responsibilities

- Recurring Vibe membership checkout
- One-time wallet-pack checkout
- Customer billing-management access
- Signed webhook processing
- Checkout completion and membership reconciliation

### Application routes

```text
/api/stripe/checkout
/api/stripe/store
/api/stripe/webhook
```

### Environment variables

```text
STRIPE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_VIBE_PRICE_ID
STRIPE_WEBHOOK_SECRET
```

Stripe secrets and webhook verification remain server-side. Credential sets are isolated by deployment environment.

## Mailchimp

Mailchimp stores newsletter subscriber records and audience status.

### Application route

```text
/api/newsletter
```

### Environment variables

```text
MAILCHIMP_API_KEY
MAILCHIMP_AUDIENCE_ID
```

## Resend

Resend delivers platform correspondence.

### Responsibilities

- Newsletter welcome messages
- Contact-form delivery
- Advertising-proposal delivery
- Other approved transactional correspondence

### Environment variables

```text
RESEND_API_KEY
RESEND_SEGMENT_ID
NEWSLETTER_FROM
```

Reviewed advertising proposals and platform correspondence are directed to `hello@jadedoiaz.com`.

## Vercel

Vercel builds and hosts the Next.js application and supplies environment-scoped configuration.

### Deployment rules

- `main` remains connected to the public landing experience.
- `feature/live-platform-integration` contains the complete platform under active development.
- Branch aliases are used for review without promoting work to `main`.
- Promotion to `main` requires explicit review and authorization.
- Environment-variable changes require a fresh deployment.

## Integration safeguards

- Service secrets remain server-side.
- Public pages do not disclose internal credential modes or deployment diagnostics.
- Account registration follows one consistent email-confirmation flow.
- Private member files remain access-controlled and subject to moderation.
- Stripe webhook events are signature-verified before application state is updated.
- No feature branch is promoted to `main` without explicit authorization.
