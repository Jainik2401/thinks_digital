# Thinks Digital

Website for a digital marketing agency, built with Next.js (App Router) and Three.js.

Branches: `web-1` light and simple, `web-2` (and `main`) dark line art, `web-3` colourful light with 3D illustrations.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm start       # preview out/ locally (downloads the `serve` tool the first time)
```

## Deploy

Run `npm run build`, then upload the contents of `out/` to the root of any static web host.
Opening `out/index.html` straight from disk will not work: the files must be served over HTTP.

## Structure

| Path | Contents |
| --- | --- |
| `app/` | Page, layout, styles and favicon |
| `components/` | Navigation, contact form, browser effects |
| `lib/scene.js` | 3D models and rendering |
| `public/` | Logos |

## Before going live

- Set `CONTACT_EMAIL` in `components/ContactForm.js`. The form sends nothing until then.
- Review the page copy, including the FAQ answers and the "Why us" promises.
