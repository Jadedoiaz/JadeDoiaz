# ⚜ JadeDoiaz — Domina Jade

A New Orleans–noir static website for Domina Jade Doiaz: alabaster, gold, rouge, and noir; Cormorant Garamond and EB Garamond typography; editorial layouts built for elegance and discretion.

**Live:** https://jadedoiaz.github.io/JadeDoiaz/ (GitHub Pages, branch `jade-website`)

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Entrance veil (adults-only) and hero |
| `the-domina.html` | The Domina — biography and presence |
| `the-experience.html` | The Experience — what an engagement entails |
| `protocol.html` | Screening, discretion, deposits, etiquette |
| `tribute.html` | Tribute and financial terms |
| `spoils.html` | Spoils — wishlist and gifts |
| `cities.html` | Tour rotation, travel terms, private list |
| `petition.html` | Application / petition form |
| `404.html` | This door does not exist. |

## Correspondence

- Introductions — greetings@jadedoiaz.com
- Queries & petitions — serve@jadedoiaz.com
- Assistance — support@jadedoiaz.com

All addresses are catch-alls on the same domain; the forms open a pre-addressed message in the visitor's own mail client (no backend required).

## Running locally

```bash
node server.js --port 7100 --host 127.0.0.1
```

Zero dependencies; serves the static site with fallback to `index.html`. Or simply open `index.html` in a browser.

## Deploying

The site is pure static HTML/CSS/JS. GitHub Pages: **Settings → Pages → Deploy from a branch → `jade-website` / (root)**. Any static host (Vercel, Netlify, Cloudflare Pages) works identically.

## Assets

The photography in `assets/` (IMG_1086–1095) is not tracked in this repository — upload it via the GitHub web UI or a signed-in git client before the live site renders correctly.

## Documentation

Full copy, structure, and maintenance notes live in [WEBSITE.md](WEBSITE.md). The Cities page rotation is refreshed automatically on the 1st of each month.

## Legacy

The previous Next.js membership starter (app/, components/, docs/, and related config) remains in this repository's history on the default branch prior to the merge of the `jade-website` website build.
