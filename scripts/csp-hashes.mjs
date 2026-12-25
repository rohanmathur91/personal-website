// Prints the hash of each inline script in public/, and fails if vercel.json does not list it.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const config = readFileSync(new URL('vercel.json', root), 'utf8')
const hashes = new Set()

for (const file of readdirSync(new URL('public/', root)).filter((name) => name.endsWith('.html'))) {
  const html = readFileSync(new URL(`public/${file}`, root), 'utf8')
  for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`)
  }
}

for (const hash of hashes) {
  const listed = config.includes(hash)
  console.log(hash, listed ? 'ok' : 'MISSING from vercel.json')
  if (!listed) process.exitCode = 1
}
