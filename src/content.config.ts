// The pages live in docs/ (not Starlight's default src/content/docs):
// docs/en/ is the root language, docs/<lang>/ the machine translations.
import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { docsSchema } from '@astrojs/starlight/schema'

function pageId(entry: string, data: Record<string, unknown>): string {
  let id = entry.replace(/\.mdx?$/, '')
  // English is served without language prefix
  id = id.replace(/^en(\/|$)/, '')
  // blog posts keep their dated URLs: [<lang>/]blog/YYYY/MM/DD/<file name>
  const post = id.match(/^((?:[a-z]{2}\/)?)blog\/posts\/(.+)$/)
  if (post && data.date instanceof Date) {
    const date = data.date.toISOString().slice(0, 10).replaceAll('-', '/')
    id = `${post[1]}blog/${date}/${post[2]}`
  }
  // folder index pages are the folder's URL
  id = id.replace(/(^|\/)index$/, '')
  return id || 'index'
}

export const collections = {
  docs: defineCollection({
    loader: glob({
      pattern: '**/*.{md,mdx}',
      base: './docs',
      generateId: ({ entry, data }) => pageId(entry, data),
    }),
    schema: docsSchema({
      extend: z.object({
        // publication date and author of blog posts
        date: z.coerce.date().optional(),
        author: z.string().optional(),
      }),
    }),
  }),
}
