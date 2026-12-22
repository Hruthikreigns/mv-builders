# MV Builders website

React 19, TypeScript, Vite, Tailwind CSS, React Three Fiber, GSAP, Framer Motion and Lenis.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then writes the site to dist/
npm run preview    # serves dist/ locally
```

Upload the contents of `dist/` to any static host. If the host allows it, send unknown URLs to `index.html` so the site's own 404 page shows.

## Go live on GitHub Pages

Live at https://hruthikreigns.github.io/mv-builders/. Every push to `main` builds the site and publishes it to the `gh-pages` branch (`.github/workflows/deploy.yml`). In **Settings > Pages**, the source is **Deploy from a branch**, `gh-pages`, `/ (root)`. To use your own domain, add it on that page, put a `CNAME` file with the domain in `public/`, and create a repository variable `VITE_BASE` with the value `/`. To receive form enquiries directly, add a variable `VITE_FORM_ENDPOINT`.

## Edit the content

Almost all text and settings are in `src/data/site.ts`:

| What | Where |
| --- | --- |
| Statistics | `stats`: replace `null` with the real number and the counter animates |
| Reviews | `testimonials`: real name, quote and rating, then `sample: false` |
| Ceiling photos | `projects`: remove `reference: true` once confirmed as MV Builders' own work |
| Social links | `company.social`: add each URL |
| WhatsApp number | `company.whatsapp` |
| Before/after pair | `comparison`, with the images used in `components/ui/Compare.tsx` |

Project photos go in `public/images/projects/` as `name.webp`, plus `name-sm.webp` (480 px wide).

## Enquiry form

Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to receive enquiries as JSON (Formspree, Web3Forms or your own API). Without it, the form opens WhatsApp with the details filled in. Values starting with `VITE_` are public in the browser, so never put a secret key there.

## 3D

- `public/models/city.glb` (about 780 KB, Meshopt and WebP) holds all buildings, the villa, crane, trees and cars. It was modelled for this site, so there is no third-party asset licence.
- `src/data/cityLayout.json` places each model. `components/3d/cityData.ts` holds the two camera paths.
- `lib/quality.ts` picks the experience: `high` (shadows, ambient occlusion, depth of field, bloom), `medium` (tablets and lighter laptops) or `static` (phones, reduced motion, data saver, no GPU), which uses pre-rendered stills.
- Force one while testing with `?quality=high`, `?quality=medium` or `?quality=static`.
