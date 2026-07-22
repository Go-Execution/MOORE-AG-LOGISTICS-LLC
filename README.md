# MOORE AG LOGISTICS LLC — Website

Homepage build (Vite + React 18), developed per **Website Design Master Plan v2.0**.

## Run it locally

```bash
npm install
npm run dev      # start dev server → http://localhost:5173
npm run build    # production build → /dist
npm run preview  # preview the production build
```

Requires Node 18+ (built and tested against Node 22).

## What's included (homepage)

Following the Master Plan's homepage layout (§4) and navigation structure (§5):

- **Persistent navigation** — visible on every page including over the documentary; transparent over the film, solid on scroll; collapses to a mobile menu (§5).
- **Flagship Documentary** (§4.1 / §8.1) — full-screen cinematic hero that auto-plays muted, with a sound toggle and a clearly visible **Skip Video** control. Content is never gated.
- **Company Philosophy** (§4.2) — the bridge from the emotional intro to services.
- **Core Services** (§4.3) — concise cards for Agronomic Services and Research & Development, each linking onward. No detailed copy or galleries here, by design.
- **Photography teaser** (§6.4 hint) — anchor for the future full portfolio page.
- **Contact** (§4.4) — phone, email, and a front-end contact form.
- **Footer** (§4.5) — company name, navigation, contact, social, copyright, privacy/legal.

## Design identity

- **Type:** Barlow Condensed (industrial display, echoing agricultural signage) + Source Sans 3 (humanist body).
- **Palette:** limestone paper, deep olive field green, and harvest gold used sparingly — chosen to complement original photography rather than compete with it (§7.4).
- Responsive to mobile, keyboard focus states, and `prefers-reduced-motion` respected.

## ⚠️ Before launch — replace placeholders

This build uses **temporary stock imagery and a stock video clip** so you can see the design. The Master Plan (§3, §8, §9) requires **original MOORE AG LOGISTICS LLC media only** in production. Search the code for `TEMPORARY` and `TODO` to find every item to swap:

- Flagship documentary video + poster — `src/components/Documentary.jsx`
- All section photography — `Philosophy.jsx`, `CoreServices.jsx`, `PhotographyTeaser.jsx`
- Company logo — `src/components/Nav.jsx`
- Phone number & email — `Contact.jsx`, `Footer.jsx`
- Contact form handler — `Contact.jsx` (currently front-end only; wire to email/CRM)

## Next pages to build

Agronomic Services, Research & Development, Photography, About, and Contact each have full specs in the Master Plan (§6) and can be added on this same foundation.
