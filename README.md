# FORGE — recovered source bundle

This repository contains the main FORGE fitness-RPG app source recovered from the user's Floot project, including the main React page, styles, runtime helpers and shared components.

## Source layout
- `pages/_index.tsx` — primary app UI and behavior
- `pages/_index.module.css`, `base.css` — app styling and theme tokens
- `components/` and `helpers/` — runtime components and helpers used by the page
- `static/__dev/` — dependency list and project design notes

## Important export limitations
Floot's generated runtime and native packaging configuration are platform-managed and are not exposed as ordinary source files. The app also references original image assets hosted by the Floot project's static CDN; this source bundle records the references but does not contain those image binaries. This is a recovered source archive, not a verified, independently buildable native APK. See `ASSET_MANIFEST.md` for the hosted asset references.

## Run locally (scaffold)
Install Node.js 20+, then run `npm install` and `npm run dev`. If the Vite scaffold cannot resolve a Floot-specific runtime import, the missing platform dependency must be replaced or configured; the original project remains hosted in Floot.
