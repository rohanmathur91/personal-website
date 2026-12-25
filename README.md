# rohanmathur.netlify.app

My personal site. One page of plain HTML and CSS, with no build step.

[![Netlify Status](https://api.netlify.com/api/v1/badges/a09c0e49-95b3-4e33-ac54-41760adec979/deploy-status)](https://app.netlify.com/sites/rohanmathur/deploys)

## Run it

```sh
npx serve public
```

## Files

- `public/` is the site. The host publishes this folder as it is.
- `vercel.json` holds the redirects, caching and security headers. `netlify.toml` holds the same for Netlify, until the move to Vercel is finished.
- `AGENTS.md` holds the design and code rules. Read it before you change anything.

## When you change something

- **A script inside an HTML file:** the browser only runs scripts whose hash is listed in `vercel.json` and `netlify.toml`. Print the new hashes and update both:

  ```sh
  node scripts/csp-hashes.mjs
  ```

- **The font file:** give it a new name (`fira-code-v2.woff2`), because browsers keep the old one for a year. It holds only basic Latin letters and common punctuation, in weights 400 to 600.
