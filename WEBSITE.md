# Domina Jade Doiaz — Official Website (Static Build)

New Orleans noir. Antique gold, Creole rouge, alabaster, black. A static, dependency-free site that can live alongside the Next.js app or be served on its own.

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

Shared assets: `css/style.css`, `js/main.js`.

## Correspondence (catch-all mailboxes, no backend required)

- **Introductions** — greetings@jadedoiaz.com
- **Queries & petitions** — serve@jadedoiaz.com
- **Assistance** — support@jadedoiaz.com

The Petition form composes a complete application email to `serve@jadedoiaz.com` in the visitor's mail client; the private-list capture on Cities routes to `greetings@jadedoiaz.com`.

## Run locally

```bash
node server.js --port 7100
```

`server.js` is a zero-dependency static server; any static host (GitHub Pages, Vercel, Netlify) serves the site as-is.

## Imagery

Editorial photography lives in `assets/` (IMG_1086–1095). Add the folder when publishing; the HTML references `assets/*.jpeg` relatively. Upload the images via GitHub's web UI or a git client — they are binary and were not included in the API commit.
