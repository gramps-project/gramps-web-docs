// Checks the built site (dist/) for broken internal links and images:
// every link to a page or file of the site must exist, and on the English
// pages, links to a heading (#anchor) must point to an existing heading.
// (Translated pages keep the English anchors while their headings get
// translated ids, so anchors are not checked there.)
//
// Run after the build: npm run build && npm run check-links
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, posix, relative, sep } from 'node:path'

const dist = new URL('../dist/', import.meta.url).pathname
const LANG_PREFIX = /^\/[a-z]{2}\//

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) yield* htmlFiles(path)
    else if (name.endsWith('.html')) yield path
  }
}

/** The file that serves a site path, or undefined. */
function resolve(path) {
  const file = join(dist, decodeURIComponent(path))
  if (existsSync(file) && statSync(file).isFile()) return file
  const index = join(file, 'index.html')
  if (existsSync(index)) return index
}

const idCache = new Map()
function ids(file) {
  if (!idCache.has(file)) {
    idCache.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])))
  }
  return idCache.get(file)
}

const problems = []
for (const file of htmlFiles(dist)) {
  const page = '/' + relative(dist, file).split(sep).join('/').replace(/index\.html$/, '')
  const html = readFileSync(file, 'utf8')
  for (const [, attr, ref] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (!ref || /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(ref)) continue // external, mailto:, data: …
    const [pathPart, hash] = ref.replace(/&amp;/g, '&').split('#')
    const path = pathPart.split('?')[0]
    const target = path ? (path.startsWith('/') ? path : posix.join(page, path)) : page
    const targetFile = resolve(target)
    if (!targetFile) {
      problems.push(`${page}: ${attr}="${ref}" – ${target} does not exist`)
      continue
    }
    if (hash && targetFile.endsWith('.html') && !LANG_PREFIX.test(page)) {
      if (!ids(targetFile).has(decodeURIComponent(hash))) {
        problems.push(`${page}: ${attr}="${ref}" – no heading #${hash} on ${target}`)
      }
    }
  }
}

if (problems.length) {
  console.error(`${problems.length} broken links:\n` + [...new Set(problems)].sort().join('\n'))
  process.exit(1)
}
console.log('No broken links.')
