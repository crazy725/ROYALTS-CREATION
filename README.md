# Royalt’s Creation website

Vite + React 19 + Framer Motion website for Royalt’s Creation.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Set `VITE_FORM_ENDPOINT` in `.env` to a Formspree-compatible JSON endpoint to enable direct form submission. If it is not configured, use the site's WhatsApp/email fallback. Never commit `.env`.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run preview` — preview production output
- `bash scripts/optimize-media.sh` — create compressed video derivatives and WebP posters (requires ffmpeg)

## Structure

- `src/App.jsx` — current route/page composition
- `src/App.css`, `src/index.css` — visual styles
- `src/config/site.js` — canonical business contact details and site metadata
- `src/lib/enquiry.js` — enquiry endpoint helper
- `public/videos/` — source website video assets
- `public/images/` — local image assets
- `public/posters/` — generated video posters
- `scripts/` — media processing scripts

## Adding a project

Add the project record in the Projects page data. Do not invent a client, venue, date, attendance or testimonial. Use a real approved image at `/images/projects/<slug>.webp`; until a genuine image and publication approval are available, keep the card text-only and do not use stock imagery as a project photograph. Confirm logo-use permission before adding a collaborator logo.

## Video compression

Install ffmpeg, then run `bash scripts/optimize-media.sh`. Review each output visually and check file size, aspect ratio and playback on mobile before replacing source references. The script preserves original files.

## Apache / cPanel deployment

Run `npm run build`, upload the contents of `dist/` to the domain document root, and include the project's `public/.htaccess`. Configure HTTPS in cPanel and confirm redirects, MIME types and fallback routing after upload. Do not publish until the actual domain and redirect rules have been tested.

## QA status

This handoff includes targeted brand/about and content-integrity updates plus baseline config/docs. Full prerendering, React Router migration, endpoint-backed form integration, complete accessibility pass, test suite, Lighthouse runs and all viewport smoke tests are not yet verified. See `CHANGELOG.md` and `TODO-OWNER.md`.
