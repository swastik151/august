# August — Frost / Winter Edition

A static, responsive community website frontend built with plain HTML, CSS and JavaScript.

## Files

- `index.html` — homepage sections and content
- `style.css` — complete winter theme, responsive layout, hover states and animations
- `script.js` — mobile navigation, snowfall, reveal animations, animated counters, active navigation, FAQ behavior and interactions
- `assets/august-community.png` — the August image supplied for this website

## Preview locally

Open `index.html` in a modern browser. No build step or package installation is required. Google Fonts are loaded online; fallback fonts are included.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of the GitHub repository.
2. Make sure the `assets` folder stays beside `index.html` (do not upload only the image by itself).
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.

## Before handing over to the buyer

- Replace every `https://discord.com/` URL with the official August invite URL.
- Confirm the team names and event/announcement text with the site owner.
- Statistics, announcements, team and event content are currently frontend preview content. No backend, database or live Discord API is connected.
- The buyer can connect real data later by replacing the preview values or adding API calls to `script.js`.

## Notes

- The page is designed to remain readable if JavaScript is unavailable. Reveal animations are enabled only after the observer is initialized.
- The site respects the visitor's reduced-motion preference.
- This is a frontend-only static website.
