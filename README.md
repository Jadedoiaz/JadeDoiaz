# Domina Jade Doiaz — Official Website

New Orleans noir. Antique gold, Creole rouge, alabaster, black. A static, dependency-free site.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| The Domina | `the-domina.html` |
| The Experience | `the-experience.html` |
| Protocol (etiquette, screening, discretion, FAQ) | `protocol.html` |
| Tribute | `tribute.html` |
| Spoils | `spoils.html` |
| Cities (tour rotation, private list) | `cities.html` |
| Petition (application form) | `petition.html` |

## Correspondence

- **Introductions** — greetings@jadedoiaz.com
- **Queries & petitions** — serve@jadedoiaz.com
- **Assistance** — support@jadedoiaz.com

The Petition form composes a complete application email to `serve@jadedoiaz.com` via the visitor's mail client; the private-list capture on Cities routes to `greetings@jadedoiaz.com`. Catch-all mailboxes require no backend.

## Run locally

```bash
npm run dev -- --port 7100
```

`server.js` is a zero-dependency static server; any static host (GitHub Pages, Vercel, Netlify) serves the site as-is.

## Imagery

Editorial photography lives in `assets/` (IMG_1086–1095). Face-visible, non-explicit by design. Add the folder when publishing; the HTML references `assets/*.jpeg` relatively.
