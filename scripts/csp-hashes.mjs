// Prints the hash of each inline script in public/, and fails if a host's config does not list it.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const configs = ['vercel.json', 'netlify.toml'].map((name) => [name, readFileSync(new URL(name, root), 'utf8')])
const hashes = new Set()

for (const file of readdirSync(new URL('public/', root)).filter((name) => name.endsWith('.html'))) {
  const html = readFileSync(new URL(`public/${file}`, root), 'utf8')
  for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`)
  }
}

for (const hash of hashes) {
  const missing = configs.filter(([, text]) => !text.includes(hash)).map(([name]) => name)
  console.log(hash, missing.length ? `MISSING from ${missing.join(' and ')}` : 'ok')
  if (missing.length) process.exitCode = 1
}
