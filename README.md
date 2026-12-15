# Moonrise website template

Fillable brochure skeleton used by Moonrise Studio generation. Structure stays here; each generate pulls the latest `main` from GitHub and fills business facts into `js/site-data.js` and `data-ms-*` hooks.

## Run locally

No build step and no packages.

```bash
python -m http.server 8080
```

Open `http://127.0.0.1:8080/`.

## Personalization hooks

| Path | Purpose |
|------|---------|
| `js/site-data.js` | Business truth (brand, NAP, hours, services, gallery, reviews, FAQ, theme, SEO) |
| `js/site-bind.js` | Applies `site-data` into `data-ms-field` / `data-ms-list` hooks |
| `index.html` | Marked sections: hero, services, visit/hours/map, gallery, reviews, FAQ, footer |
| `css/tokens.css` | Theme tokens (`--color-primary`, `--color-hero`, fonts) |

Keep hook names stable. Moonrise worker fill depends on them.

## Tests

```bash
node tests/smoke.mjs
```

## Live preview

https://moonrise-template.vercel.app

## Deploy notes for filled sites

Filled copies are published by Moonrise (Vercel). This repo deploys the empty skeleton to Vercel on every push to `main`. Render (`render.yaml`) and Netlify (`_headers` / `_redirects`) remain available.

## Assets

Replace photography under `assets/` before redistributing a filled site. See `ASSETS.md`.
