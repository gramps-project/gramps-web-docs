// Blog posts (docs/<lang>/blog/posts/), newest first. Their ids are
// [<lang>/]blog/YYYY/MM/DD/<name> (see content.config.ts).
import { getCollection } from 'astro:content'

export interface Post {
  title: string
  description?: string
  author?: string
  date: Date
  /** URL path without language prefix, e.g. /blog/2026/11/18/name/ */
  path: string
  /** language of the text: the page's language, or 'en' if not translated yet */
  lang: string
}

/** The posts in the given language (Starlight locale, undefined for English),
 * in English where a post is not translated yet. */
export async function getPosts(locale?: string, lang = 'en'): Promise<Post[]> {
  const entries = await getCollection('docs', (e) => /^(?:[a-z]{2}\/)?blog\/\d{4}\//.test(e.id))
  const localized = new Map(
    entries.filter((e) => locale && e.id.startsWith(`${locale}/`)).map((e) => [e.id.slice(locale!.length + 1), e])
  )
  return entries
    .filter((e) => /^blog\//.test(e.id) && e.data.date)
    .map((en) => {
      const e = localized.get(en.id) ?? en
      return {
        title: e.data.title,
        description: e.data.description,
        author: en.data.author,
        date: en.data.date as Date,
        path: `/${en.id}/`,
        lang: e === en ? 'en' : lang,
      }
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}
