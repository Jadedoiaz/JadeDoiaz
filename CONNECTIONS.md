# Service Connection Checklist

## 1. View the site in test mode

1. Push the project to GitHub.
2. Connect the repository to Vercel.
3. Push changes to a branch other than the production branch.
4. Open the unique Preview Deployment URL.
5. Visit `/test-mode` to see which connections are visual, implemented, or still pending.

## 2. Stripe — Vibe membership

1. Open a Stripe sandbox/test environment.
2. Create a product named `Vibe Membership`.
3. Create a recurring monthly price of `$9.55`.
4. Copy the test secret key and Price ID.
5. Add `STRIPE_SECRET_KEY` and `STRIPE_VIBE_PRICE_ID` to Vercel Preview environment variables.
6. Redeploy.
7. Test the button at `/membership#join`.
8. Before launch, implement and verify the webhook events that update Supabase access.

## 3. Resend — newsletter

1. Create a Resend account.
2. Add a newsletter sending subdomain, such as `letters.jadedoiaz.com`.
3. Add Resend’s DNS records through the domain provider and wait for verification.
4. Create a Segment for Salon subscribers.
5. Create an API key.
6. Add `RESEND_API_KEY` and `RESEND_SEGMENT_ID` to Vercel.
7. Redeploy and submit the newsletter form.
8. Write and send campaigns from Resend Broadcasts.

## 4. Sanity — library and sources

1. Create a Sanity project and production dataset.
2. Add the project ID and dataset to environment variables.
3. Mount Studio at `/studio` or deploy it separately.
4. Register the included `thesis` and `citation` schemas.
5. Import Jade’s actual theses and verified references.
6. Add a Sanity client and Portable Text renderer to the Next.js app.
7. Replace `lib/content.ts` fallback data with CMS queries.
8. Calculate source counts from citation records rather than hard-coded copy.

## 5. Supabase — accounts and member access

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor after reviewing it.
3. Create private photo-storage buckets and storage policies.
4. Add the Supabase URL and keys to Vercel.
5. Implement Auth, secure cookies, profile creation, and route protection.
6. Connect Stripe webhooks to the membership table.
7. Connect library access checks to the member’s entitlement.
8. Add upload moderation, rate limits, audit logging, and account deletion flows.
