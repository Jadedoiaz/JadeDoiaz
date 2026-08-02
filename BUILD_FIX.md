# Vercel TypeScript Build Fix

## Error resolved

```
./citation.ts:2:60
Type error: Cannot find module 'sanity'
```

The Sanity schema files are examples for a future separate Sanity Studio. They are not imported by the Next.js website and the `sanity` package is intentionally not installed in this application.

## Fix applied

`tsconfig.json` now type-checks only the live application directories:

- `app/**`
- `components/**`
- `lib/**`
- Next.js generated types
- `next.config.ts`

It excludes:

- `sanity/**`
- `docs/**`
- accidental root-level `citation.ts` and `thesis.ts` files
- accidental root-level `schemaTypes/**`

## GitHub action

Replace the repository's `tsconfig.json` with the corrected file in this package. Also delete any accidental root-level `citation.ts` or `thesis.ts` copies if present. Commit and redeploy without the previous build cache.
