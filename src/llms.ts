// The English documentation as plain Markdown for AI assistants: shared code of
// src/pages/llms.txt.ts (list of pages), src/pages/llms-full.txt.ts (all pages)
// and src/pages/[...slug].md.ts (each page).
// The pages are taken in the order of the navigation (src/config/topics.mjs),
// followed by the blog posts.
import { getCollection, type CollectionEntry } from 'astro:content'
import topics from './config/topics.mjs'
import locales from './config/locales.mjs'
import { getPosts } from './blog'
import { getPlugins } from './plugins'

type Page = CollectionEntry<'docs'>
type NavItem = string | { slug?: string; items?: NavItem[] }

export const intro = `# Gramps Web

> Gramps Web is a free, open-source web app for collaborative genealogy. It runs on a server and is used in the browser; no desktop software is needed. It is built on Gramps, the open-source genealogy program, and works with the same family tree data, so it can optionally be used together with Gramps Desktop. Users self-host it, usually with Docker, or use a hosting provider.

- The documentation is for users (User Guide), tree owners and administrators (Administration) and people who host Gramps Web on their own server (Install/Setup).
- Gramps Web consists of a Python backend (Gramps Web API, https://github.com/gramps-project/gramps-web-api) and a JavaScript frontend (https://github.com/gramps-project/gramps-web).
- Configuration is done with environment variables or a configuration file, as described on the Server Configuration page.`

const languages = Object.keys(locales).filter((l) => l !== 'root')
const isEnglish = (page: Page) => !languages.some((l) => page.id === l || page.id.startsWith(`${l}/`))

/** Absolute URL of a page. */
export const pageUrl = (page: Page, site: URL) => new URL(page.id === 'index' ? '/' : `/${page.id}/`, site).href

/** Absolute URL of the Markdown version of a page (src/pages/[...slug].md.ts). */
export const markdownUrl = (page: Page, site: URL) => new URL(`/${page.id}.md`, site).href

/** Who the pages of each section (topic id in topics.mjs) are for. */
const audiences: Record<string, string> = {
  features: 'What Gramps Web can do.',
  'install-setup':
    'For whoever installs and runs the Gramps Web server (command line, Docker, configuration). Regular users and tree owners cannot do these things in the web interface.',
  administration:
    'For tree owners and administrators, in the web interface: needs the Owner or Administrator role.',
  'user-guide':
    'For everyone using a family tree in the web interface. Adding data needs the Contributor role or higher, editing and deleting the Editor role or higher; some features need to be enabled on the server.',
  plugins: 'Third-party plugins that tree owners can install in Gramps Web.',
  developers: 'For developers working on the code of Gramps Web.',
  contribute: 'How to help the Gramps Web project.',
  'get-help': 'Where to get help with Gramps Web.',
}

const slugs = (items: NavItem[]): string[] =>
  items.flatMap((item) => (typeof item === 'string' ? [item] : item.slug ? [item.slug] : slugs(item.items ?? [])))

/** The sections of the navigation with their English pages; the blog posts,
 * newest first, as a last section marked as `blog`. */
export async function sections(): Promise<{ label: string; audience?: string; blog?: boolean; pages: Page[] }[]> {
  const pages = new Map((await getCollection('docs', isEnglish)).map((page) => [page.id, page]))
  const page = (id: string) => {
    const found = pages.get(id)
    if (!found) throw new Error(`llms.txt: no page "${id}" (src/config/topics.mjs)`)
    return found
  }
  const result = topics
    .filter((topic) => topic.id !== 'blog')
    .map((topic) => ({ label: topic.label.en, audience: audiences[topic.id], pages: slugs(topic.items).map(page) }))
  const posts = await getPosts()
  result.push({
    // "Optional" is the section of llms.txt that can be skipped
    label: 'Optional',
    audience:
      'Blog posts: news about past releases. They may be outdated – the documentation pages above describe the current version.',
    blog: true,
    pages: posts.map((post) => page(post.path.slice(1, -1))),
  })
  return result
}

/** The Markdown source of a page, with its links and images made absolute. */
export async function markdown(page: Page, site: URL): Promise<string> {
  const base = pageUrl(page, site)
  const absolute = (target: string) => (/^[a-z][a-z0-9+.-]*:/i.test(target) ? target : new URL(target, base).href)
  let code = false
  let body = page.body ?? ''
  if (page.id === 'plugins') {
    // the list is a component (src/components/PluginList.astro)
    const list = (await getPlugins()).map((p) => `- [${p.name}](${p.url}) ${p.version} by ${p.author}: ${p.description}`)
    body = body.replace(/^import .*$/m, '').replace('<PluginList />', () => list.join('\n'))
  }
  return body
    .split('\n')
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) code = !code
      if (code) return line
      return line
        .replace(/\]\(<?([^)\s>]+)/g, (_, target) => `](${absolute(target)}`) // [text](target), ![alt](target)
        .replace(/\b(href|src)="([^"]+)"/g, (_, attr, target) => `${attr}="${absolute(target)}"`)
    })
    .join('\n')
    .trim()
}
