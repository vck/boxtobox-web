# AGENTS.md — boxtobox

## What this repo is
- Marketing site for boxtobox, a self-service photobox placed inside cafes and rented for events. Vite + React 19 + TypeScript + Tailwind CSS 3 + react-router-dom 7. No backend; the contact form posts to FormSubmit.
- `PRODUCT.md` (Indonesian business plan) and `DESIGN.md` (Spotify-inspired design spec) remain the source documents. All site copy is Indonesian.

## Commands
- `npm install` — install dependencies (once).
- `npm run dev` — Vite dev server.
- `npm run build` — runs `tsc -b && vite build`; this is also the typecheck. Do not skip `tsc`.
- `npm run lint` — ESLint (flat config).
- `npm run preview` — serve the built `dist/`.
- There is no test suite. Verify with `npm run build && npm run lint`.

## Structure
- `src/data/company.ts` — public content source: meta, steps, booth highlights, event rental, partnership schemes, risks, assumptions. Edit public copy here, not inside components. Financial models and detailed specs belong in `PRODUCT.md`, not the site.
- `src/pages/` — `Home`, `SchemesPage` (`/skema`), `SchemePage` (`/skema/:id`), `AboutPage` (`/tentang`), `NotFound`. Routes live in `src/App.tsx`.
- `src/components/` — page sections (including `Events`) plus shared `Layout`, `Nav`, `Footer`, `Reveal`, `BrandMark`, `Graphics`, `SchemeSymbol`.
- `src/hooks/usePageMeta.ts` — sets per-page title/description; every page calls it.
- `vercel.json` rewrites every path to `index.html`. Keep SPA fallback when adding a host.

## Design (DESIGN.md)
- Dark Spotify-inspired tokens live in `tailwind.config.js` and `src/index.css`: `night`, `surface`, `raised`, `card`, `content`, `muted`, `near`, `accent` (`#1ed760`), `negative`, `line`. Use these instead of ad-hoc colors.
- Green is functional only: primary CTAs and active states. Keep surfaces achromatic.
- Geometry: pill buttons (`rounded-pill` / `rounded-full`), uppercase labels with wide tracking (`text-label`, `text-button`), heavy shadows (`shadow-heavy`, `shadow-medium`), 6–8px cards.
- Typography uses the documented Helvetica fallback stack. `SpotifyMixUI` is proprietary and must not be assumed available.
- Hero display sizes intentionally exceed DESIGN.md's compact 10–24px app scale for landing-page hierarchy; keep the tokens and geometry, not the literal app sizes.
- `src/components/Reveal.tsx` hides content until scrolled into view. For screenshots/QA, set `prefers-reduced-motion: reduce` or scroll, otherwise full-page captures look blank.

## Content rules
- Site copy is Indonesian. Keep it that way unless asked otherwise.
- Financial figures are internal company information. Do not render unit economics, capital, opex, margins, payback, partner returns, session pricing, or other business numbers on the public site. Keep the models in `PRODUCT.md`.
- Do not list detailed booth specs on the public site (dimensions, hardware models, prices, warranty terms). Keep the copy at the level of camera, screen, printer, curtain, and portability.
- Event rental pricing and revenue share are custom; do not invent fixed event packages or figures. Keep event calculations separate from cafe unit economics.
- Public partnership schemes are Event, Cafe, Investor. Do not expose equipment-specific camera/Pi schemes; keep those internal in `PRODUCT.md`.
- Known internal inconsistency in `PRODUCT.md`: Raspberry Pi and monitor is Rp5,79 jt in the capital breakdown but Rp5,6 jt in the partnership schemes. Reconcile when the real number is known; never surface it on the site.
- `meta.email` in `src/data/company.ts` is a placeholder (`halo@boxtobox.id`). The contact form posts to `https://formsubmit.co/ajax/<email>`; replace it with a real, FormSubmit-activated address before launch.

## Assets
- Source SVGs: `public/favicon.svg`, `public/og-image.svg`, `public/apple-touch-icon.svg`. Regenerate the PNGs after editing:
  - `rsvg-convert -w 1200 -h 630 public/og-image.svg -o public/og-image.png`
  - `rsvg-convert -w 180 -h 180 public/apple-touch-icon.svg -o public/apple-touch-icon.png`
- `dist/` and `node_modules/` are generated; never edit them.

## Verification
- Run `npm run build && npm run lint` after changes.
- Optional smoke test: `npm run preview`, then check `/`, `/skema`, `/skema/cafe`, `/tentang`. Confirm no horizontal overflow at 390 / 768 / 1024 / 1440.
