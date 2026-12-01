// Fixes links to sections (#anchors) in the translated pages of the built site.
//
// Translations keep the English anchors of links, e.g. #connecting, while the
// translated headings get translated ids, e.g. #verbindung-herstellen. For
// every such link, this script looks up which heading of the English target
// page the anchor points to, and replaces it with the id of the heading at the
// same position on the translated target page. Pages whose headings don't
// match the English page in number are left alone and reported.
//
// Runs on dist/ after the build (part of `npm run build`).
import { readdirSync, readFileSync, statSync, existsSync, writeFileSync } from 'node:fs'
import { join, posix, relative, sep } from 'node:path'

const dist = new URL('../dist/', import.meta.url).pathname
const LANG = /^\/([a-z]{2})\//

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) yield* htmlFiles(path)
    else if (name.endsWith('.html')) yield path
  }
}

function pageFile(sitePath) {
  const file = join(dist, decodeURIComponent(sitePath), 'index.html')
  return existsSync(file) ? file : undefined
}

/** Ids of the headings in a page's content, in order, and all ids of the page. */
const pageCache = new Map()
function page(file) {
  if (!pageCache.has(file)) {
    const html = readFileSync(file, 'utf8')
    const content = html.split('class="sl-markdown-content')[1] ?? ''
    const headings = [...content.matchAll(/<h[2-6][^>]*\sid="([^"]+)"/g)].map((m) => m[1])
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
    pageCache.set(file, { headings, ids })
  }
  return pageCache.get(file)
}

/** An id without accents, other diacritics and punctuation, for comparing. */
function fold(id) {
  return id
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '')
}

/** The heading clearly most similar to an anchor (an older wording of the
 * translation), or undefined. Similarity: shared letter pairs (Dice). */
function similar(id, headings) {
  const pairs = (s) => {
    const f = fold(s)
    return new Set([...f].slice(1).map((c, i) => f[i] + c))
  }
  const a = pairs(id)
  const scores = headings
    .map((h) => {
      const b = pairs(h)
      const shared = [...a].filter((p) => b.has(p)).length
      return { h, score: (2 * shared) / (a.size + b.size || 1) }
    })
    .sort((x, y) => y.score - x.score)
  const [best, second] = scores
  if (best && best.score >= 0.6 && (!second || best.score - second.score >= 0.2)) return best.h
}

let fixed = 0
const unresolved = new Set()
for (const file of htmlFiles(dist)) {
  const sitePath = '/' + relative(dist, file).split(sep).join('/').replace(/index\.html$/, '')
  const lang = sitePath.match(LANG)?.[1]
  if (!lang) continue
  const html = readFileSync(file, 'utf8')
  const updated = html.replace(/(\shref=")([^"#]*)#([^"]+)"/g, (match, pre, path, anchor) => {
    if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(path)) return match
    const target = path ? (path.startsWith('/') ? path : posix.join(sitePath, path)) : sitePath
    if (!target.startsWith(`/${lang}/`)) return match
    const translatedFile = pageFile(target)
    const englishFile = pageFile(target.replace(LANG, '/'))
    if (!translatedFile || !englishFile) return match
    const id = decodeURIComponent(anchor)
    const translated = page(translatedFile)
    if (translated.ids.has(id)) return match // already right, e.g. the table of contents
    const english = page(englishFile)
    const index = english.headings.indexOf(id)
    if (index === -1) {
      // an anchor the translation translated itself, e.g. without accents as the
      // former MkDocs site wrote them: match it against the translated headings
      const match = translated.headings.find((h) => fold(h) === fold(id)) ?? similar(id, translated.headings)
      if (match) {
        fixed++
        return `${pre}${path}#${match}"`
      }
    }
    if (index === -1 || english.headings.length !== translated.headings.length) {
      unresolved.add(`${sitePath}: #${anchor} on ${target}`)
      return match
    }
    fixed++
    return `${pre}${path}#${translated.headings[index]}"`
  })
  if (updated !== html) writeFileSync(file, updated)
}

console.log(`remap-anchors: ${fixed} links to sections in translations fixed`)
if (unresolved.size) {
  console.log(`remap-anchors: ${unresolved.size} links could not be mapped (headings differ from English):`)
  for (const u of [...unresolved].sort()) console.log('  ' + u)
}
