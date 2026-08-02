# Service Connections

## Connected by environment variables

### Stripe test membership

- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_VIBE_PRICE_ID`
- `STRIPE_WEBHOOK_SECRET`

Checkout route: `/api/stripe/checkout`
Webhook route: `/api/stripe/webhook`
Permanent endpoint: `https://jadedoiaz.com/api/stripe/webhook`

### Newsletter

Mailchimp is the subscriber source of truth:

- `MAILCHIMP_API_KEY`
- `MAILCHIMP_AUDIENCE_ID`

Resend sends the branded welcome email:

- `RESEND_API_KEY`

Newsletter route: `/api/newsletter`

### Ad proposals

The form at `/advertise` sends reviewed proposals to `hello@jadedoiaz.com` using the same `RESEND_API_KEY`.

## Still pending

### Supabase

Required for real member accounts, sessions, profile photos, subscription entitlements, rewards, and authenticated classifieds.

### Sanity

Required for browser-based blog and thesis publishing. The current build uses local structured content so all routes are testable immediately.
