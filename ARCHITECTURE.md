# JADEDOIAZ.COM Architecture

JadeDoiaz.com is a Next.js App Router platform that combines public editorial publishing, authenticated membership, interactive education, community features, and commerce. The application separates public presentation, authenticated member state, structured content, transactional services, and server-only operations.

## System overview

```text
Browser
  |
  v
Next.js App Router on Vercel
  |-- Public editorial routes
  |-- Authenticated member routes
  |-- Server Components and Server Actions
  |-- API route handlers
  |
  |-- Supabase
  |     |-- Auth and email confirmation
  |     |-- PostgreSQL application data
  |     |-- Row-level security
  |     `-- Private media storage
  |
  |-- Sanity
  |     `-- Structured editorial content
  |
  |-- Stripe
  |     |-- Membership checkout
  |     |-- Wallet purchases
  |     |-- Customer billing portal
  |     `-- Signed webhook events
  |
  |-- Mailchimp
  |     `-- Newsletter audience records
  |
  `-- Resend
        `-- Transactional correspondence
```

## 1. Presentation layer

The `app/` directory contains App Router pages, layouts, route handlers, metadata, and server actions. Shared visual and interactive elements live in `components/`, while reusable service and domain logic lives in `lib/`.

### Public experience

- Homepage and Research Salon
- Blog and individual essays
- Research Library and individual research entries
- APA source index
- Interactive educational guide
- Newsletter, contact, advertising, legal, and informational pages
- Guest-access Intimacy Lab experience

### Member experience

- Registration, email confirmation, sign-in, sign-out, and password recovery
- Account dashboard and global authenticated navigation state
- Vibe-gated editorial content
- Wallet balances, rewards, progress, and badges
- Interactive Lab activities
- Profile media and moderation status
- Classified submission and management flows
- Membership and billing-management access

Server Components perform authenticated reads and content assembly where appropriate. Client Components are used for interactive interfaces that require browser state, animation, input handling, or progressive updates.

## 2. Identity and member layer

Supabase Auth provides account registration, email confirmation, sessions, sign-in, sign-out, and password recovery. Browser sessions are represented through secure cookies and refreshed through the application request flow.

The member layer connects authenticated users to:

- Profile records
- Membership tier and billing references
- Adult-attestation and account metadata
- Wallet balances
- Challenge progress and rewards
- Badge records
- Classified submissions
- Private profile media
- Moderation state

Account creation follows one consistent email-confirmation flow across deployment environments.

## 3. Editorial content layer

Sanity is the structured editorial source of truth for:

- Blog essays
- Research Library entries
- Citation records
- Categories
- Author records
- Interactive-guide chapters
- Page-level editorial metadata

Published content is queried through server-side Sanity clients. Route pages assemble Sanity content with application-level access rules, metadata, citation links, and graceful fallback handling when a remote content request is temporarily unavailable.

## 4. Application data layer

Supabase PostgreSQL stores member and platform state, including:

- Profiles
- Memberships
- Wallet balances and transactions
- Challenge progress and scores
- Badge awards
- Classified records
- Moderation records
- Audit logs
- Stripe reconciliation data

Row-level security limits member access to authorized records. Administrative database operations use server-only credentials and are reserved for trusted workflows such as webhook reconciliation, moderation, and controlled account operations.

Supabase Storage holds private member media. Uploads remain access-controlled and are associated with moderation state before approved public use.

## 5. Commerce layer

Stripe provides recurring Vibe membership billing and optional one-time wallet purchases.

### Checkout flows

- Authenticated members initiate checkout through server-side application routes.
- Checkout sessions include the member profile reference required for reconciliation.
- Successful membership checkout returns the member to the platform for account-state synchronization.
- Wallet purchases are applied through an idempotent database operation.

### Webhook flow

1. Stripe sends an event to `/api/stripe/webhook`.
2. The application verifies the Stripe signature and timestamp.
3. Relevant subscription or payment details are retrieved when required.
4. Membership or wallet state is written to Supabase.
5. An audit record is created for traceability.

The customer billing portal provides Stripe-hosted subscription-management access. Stripe credentials remain isolated by deployment environment and are never exposed through public diagnostics.

## 6. Correspondence layer

### Mailchimp

Mailchimp stores newsletter audience membership and subscription status. Newsletter requests pass through the application route before being sent to Mailchimp.

### Resend

Resend delivers approved transactional correspondence, including:

- Newsletter welcome messages
- Contact-form messages
- Advertising proposals
- Other platform-approved transactional email

Service credentials remain server-side.

## 7. Community and interactive-learning layer

The Intimacy Lab combines guest-access learning with authenticated member progression. Domain logic in `lib/` defines game data, scoring, wallet rewards, badges, and progress behavior. Authenticated results are persisted to Supabase.

Classified features use authenticated submissions, database records, and moderation state. Public display is separated from member submission and administrative review.

## 8. Security boundaries

- Secrets and administrative credentials remain server-side.
- Public client code receives only publishable configuration intended for browser use.
- Supabase row-level security protects member-owned records.
- Private media remains access-controlled.
- Stripe webhook signatures are verified before state changes.
- Wallet application uses idempotent event keys to prevent duplicate crediting.
- Content access checks are performed before gated bodies are returned.
- Public configuration diagnostics are not exposed.
- Administrative actions are limited to trusted server workflows.

## 9. Deployment topology

Vercel builds and hosts the Next.js application.

- `main` remains connected to the public landing experience and live domain.
- `feature/live-platform-integration` contains the complete platform under active development.
- Branch aliases support private review without promotion to `main`.
- Environment variables are scoped by deployment environment.
- Credential changes require a fresh deployment.
- Promotion to `main` requires explicit review and authorization.

## 10. Core data flows

### Registration

```text
Registration form
  -> Supabase sign-up
  -> Confirmation email
  -> /auth/confirm
  -> Authenticated session
  -> Member account or Vibe checkout
```

### Editorial publication

```text
Sanity Studio
  -> Published structured content
  -> Server-side Sanity query
  -> Access and metadata assembly
  -> Public or member-gated page
```

### Membership purchase

```text
Authenticated member
  -> Stripe Checkout
  -> Stripe webhook
  -> Signature verification
  -> Supabase membership synchronization
  -> Updated member access
```

### Wallet purchase

```text
Authenticated member
  -> Stripe wallet checkout
  -> Paid webhook event
  -> Idempotent wallet operation
  -> Updated Credits and Tokens
```

### Newsletter subscription

```text
Newsletter form
  -> Application API route
  -> Mailchimp audience update
  -> Resend welcome correspondence
```

### Profile-media upload

```text
Authenticated member
  -> Private Supabase Storage upload
  -> Media record and moderation state
  -> Approved account presentation
```

### Classified submission

```text
Authenticated member
  -> Submission action
  -> Supabase classified record
  -> Moderation review
  -> Approved public listing
```
