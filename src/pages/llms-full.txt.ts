// /llms-full.txt: all English pages of the documentation in one Markdown file,
// for AI assistants. Each page starts with its title, URL and description.
import type { APIRoute } from 'astro'
import { intro, markdown, pageUrl, sections } from '../llms'

export const GET: APIRoute = async ({ site }) => {
  const parts = [intro]
  for (const { pages } of await sections()) {
    for (const page of pages) {
      const head = [`# ${page.data.title}`, `URL: ${pageUrl(page, site!)}`]
      if (page.data.description) head.push(`> ${page.data.description}`)
      parts.push([...head, markdown(page, site!)].join('\n\n'))
    }
  }
  return new Response(parts.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
