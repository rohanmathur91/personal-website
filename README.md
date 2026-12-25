# rohanmathur.vercel.app

[![Vercel](https://img.shields.io/github/checks-status/rohanmathur91/personal-website/master?label=vercel&logo=vercel)](https://rohanmathur.vercel.app)

## Run it

```sh
npx serve public
```

## Files

- `public/` is the site. Vercel publishes this folder as it is.
- `vercel.json` holds the redirects, caching and security headers.
- `AGENTS.md` holds the design and code rules. Read it before you change anything.

## When you change something

- **A script inside an HTML file:** the browser only runs scripts whose hash is listed in `vercel.json`. Print the new hashes and update the `script-src` line:

  ```sh
  node scripts/csp-hashes.mjs
  ```

- **The font file:** give it a new name (`fira-code-v2.woff2`), because browsers keep the old one for a year. It holds only basic Latin letters and common punctuation, in weights 400 to 600.
