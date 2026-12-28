# August website — frontend

A responsive, winter-inspired community website built with plain HTML, CSS and JavaScript.

## Files
- `index.html` — page structure and all page content
- `style.css` — theme, layouts, responsive styles and animations
- `script.js` — mobile navigation, reveal animations, preview-stat counters and snowfall

## Run locally
Open `index.html` in a browser. No build tools, Node.js or package installation are required.

## Publish with GitHub Pages
1. Upload all files into the repository root (same folder as `index.html`).
2. Open the repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then save.

## Before handing over to the buyer
- Replace every `https://discord.com/` link with the official August Discord invite.
- Confirm the team names and update the team cards and roles as approved.
- Replace the sample announcements and event descriptions with buyer-approved content.
- The stats in `index.html` are preview values only. They are not live and are not connected to a backend/API.
- The buyer can connect the statistics area and dynamic content to their API later.

## Technical notes
- No framework or build step is required.
- The page is mobile and desktop responsive.
- Google Fonts are loaded from Google Fonts; generic font fallbacks are included.
- The site is frontend-only. No credentials, secrets or API keys are included.
