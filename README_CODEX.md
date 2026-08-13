# Atelier Wood — Codex Handoff

This is an original, from-scratch static UI prototype for a premium carpentry / custom woodwork company.

## Pages
- `index.html` — Home, including Our Process and FAQ
- `about.html` — About Us
- `gallery.html` — Project Gallery with filters
- `contact.html` — Contact Us
- `styles.css` — Shared design system
- `script.js` — FAQ accordion, gallery filtering, demo form

## Design direction
Editorial luxury / architectural craft. The site deliberately avoids the usual contractor-template look:
- Large serif typography
- Strong asymmetrical image/text compositions
- Restrained palette
- Thin rules and generous whitespace
- Minimal line-style UI
- No interior-design positioning; the company is presented as the execution/craft partner

## Provisional palette
The referenced contest color document was not available in the current conversation context, so the prototype uses variables in `styles.css` that can be replaced in one place:
- Ink: #1F211E
- Ivory: #F6F2E9
- Walnut: #684C38
- Brass: #B08B52
- Sage: #4D5548

## Google Fonts
- Cormorant Garamond
- DM Sans

## Image note
The prototype uses temporary Unsplash image URLs for visual prototyping only. For the contest/final build, replace them with licensed Envato Elements assets and record the exact Envato item pages in `ENVATO_ASSET_REGISTER.md`.

## Important implementation direction for Codex
Do NOT convert this into a generic template. Preserve the original composition, spacing, typography hierarchy, project storytelling, and restrained interaction model.

Recommended production stack:
- Next.js / React
- Tailwind or CSS Modules
- Framer Motion only for subtle reveal/hover transitions
- Optimized responsive images
- Accessible semantic HTML
- CMS-ready project gallery
