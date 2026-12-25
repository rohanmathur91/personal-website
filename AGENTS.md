# Rules for this site

A simple, one-page personal site. Keep it short. When in doubt, leave it out.

## Links

- Every link opens in a new tab: `target="_blank" rel="noopener"`. The one exception is the email link, which opens the mail app and would leave an empty tab behind.
- Tell screen readers too: `aria-describedby="new-tab"`, which points to one hidden "Opens in a new tab" text on the page.
- On hover, only the underline changes. The text keeps its colour, and nothing else on the page fades.

## Design

- Fonts: Fira Code is the main font, with `letter-spacing: -0.01em`. Use IBM Plex Sans only where a different face is needed. Use no other font, and load a font file only if the page uses it.
- Colours: black, white and blue, plus their shades. No pure black.
- The name is the largest and darkest thing on the page. The job title goes in the Now row, not under the name.
- "Connect with me" and its links are centred under the rows. There is no footer.
- The page is centred, as wide as its longest line, and never wider than 720px.
- Support light and dark themes. Follow the system theme until the visitor presses the button.

## Content

- Backend and systems first.
- When you change the text or links on the page, change `public/llms.txt` too.
- Keep to the facts that are already on the page. Ask before you add a personal detail.
- This repository is public. Never commit secrets, `.env` files, private notes or personal instructions.

## Code

- Plain HTML and CSS, with as little JavaScript as possible. No framework, no build step, no third-party requests.
- Follow [Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance), [web.dev performance](https://web.dev/performance) and [web.dev accessibility](https://web.dev/accessibility).
- After you change an inline script, run `node scripts/csp-hashes.mjs` and update the hashes in `vercel.json` and `netlify.toml`. Without this, the browser blocks the script.
- Before a release: Lighthouse performance and accessibility at 100, under 100 KB in total, and a check by keyboard, at 200% text size and at 320px wide.
