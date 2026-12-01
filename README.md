# Puget Barbershop

Static brochure site for **Puget Barbershop** near Pike Place Market in Seattle. Visitors browse services, hours, and location, then call `(206) 360-0078` to book.

Live origin used in SEO files: `https://www.pugetbarbershop.com`

## Run locally

No build step and no packages.

```bash
# From this folder (Python 3)
python -m http.server 8080
```

Open `http://127.0.0.1:8080/`. Or open `index.html` directly in a browser (some embeds work better over `http://`).

## Project map

| Path | Purpose |
|------|---------|
| `index.html` | Homepage (hero, services, visit, gallery, reviews CTA, FAQ) |
| `privacy.html` / `terms.html` | Legal pages |
| `404.html` | Custom not-found page |
| `css/tokens.css` | Design tokens + self-hosted `@font-face` |
| `css/styles.css` | Layout and components |
| `js/main.js` | Menu, FAQ, visit drops, service drawer, error banner |
| `assets/` | Images, favicon, fonts |
| `robots.txt` / `sitemap.xml` / `llms.txt` | Crawler and assistant hints |
| `site.webmanifest` | Home-screen / PWA metadata |
| `_headers` / `_redirects` | Netlify-style security headers and 404 |
| `render.yaml` | Render Static Site blueprint + headers |
| `tests/smoke.mjs` | Dependency-free smoke checks |
| `ASSETS.md` | Font and photo license notes |

## Configure the live origin

Edit the `meta[name="site-origin"]` value in `index.html` (and matching absolute URLs in `sitemap.xml`, `robots.txt`, `llms.txt`, and social tags) if the public hostname changes.

## Tests

```bash
node tests/smoke.mjs
```

## Deploy

- **HTTPS:** Deploy to Render Static Site, Netlify, or similar. Platforms terminate TLS and redirect HTTP → HTTPS.
- **Headers / compression:** `_headers` (Netlify) and `render.yaml` headers cover CSP, nosniff, Referrer-Policy, and framing. Hosts gzip/brotli text by default.
- **Do not publish `.git` or `.env`:** Upload only this site folder (or the static publish path). Render/Netlify publish directories should not include repository metadata or secrets.
- **404:** Keep `404.html` at the site root. Netlify uses `_redirects`; Render auto-serves `404.html`.

## DNS hygiene

Intended public hostnames:

| Host | Record | Target |
|------|--------|--------|
| `www.pugetbarbershop.com` | CNAME or ALIAS | your Render/Netlify hostname |
| `pugetbarbershop.com` | A/ALIAS or redirect | apex → `www` (or host apex docs) |

In your DNS provider, delete any leftover records that still point at removed hosts, preview apps, or old CDNs. Review the full record list whenever you change hosting.
