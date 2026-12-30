# Thinks Digital

Website for a digital marketing agency, built with Next.js (App Router) and Three.js.

This branch (`web-2`) is the dark line-art design. `web-1` is the light design.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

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
