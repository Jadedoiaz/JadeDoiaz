# JADEDOIAZ.COM Architecture

```text
Next.js App Router
├── Public editorial experience
│   ├── Homepage / Research Salon
│   ├── Blog
│   ├── Research library + APA source index
│   ├── Digital interactive book
│   └── Advertising proposal intake
├── Membership commerce
│   ├── Stripe Checkout
│   └── Signed Stripe webhook
├── Correspondence
│   ├── Mailchimp audience
│   └── Resend welcome and proposal delivery
└── Next phase
    ├── Supabase Auth, PostgreSQL, Storage, RLS
    └── Sanity Studio and structured publishing
```

The frontend is intentionally usable before Supabase and Sanity are connected. Local structured data supplies preview blog posts, theses, and citations. External write operations are server-only.
