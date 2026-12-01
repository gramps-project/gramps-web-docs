// /llms.txt (https://llmstxt.org/): what Gramps Web is and a list of all pages
// of the documentation with their descriptions and the URLs of their Markdown
// versions, grouped by who they are for, for AI assistants.
import type { APIRoute } from 'astro'
import { intro, markdownUrl, sections } from '../llms'

export const GET: APIRoute = async ({ site }) => {
  const parts = [
    intro,
    `Each page below is available as Markdown at the linked URL. The complete documentation in one file: ${new URL('/llms-full.txt', site)}`,
  ]
  for (const { label, audience, blog, pages } of await sections()) {
    const heading = `## ${label}`
    const list = pages.map(
      (page) =>
        `- [${page.data.title}](${markdownUrl(page, site!)})` +
        // blog posts with their date, e.g. "(2026-11-18)"
        (blog && page.data.date ? ` (${page.data.date.toISOString().slice(0, 10)})` : '') +
        (page.data.description ? `: ${page.data.description}` : '')
    )
    parts.push([heading, ...(audience ? [audience] : []), list.join('\n')].join('\n\n'))
  }
  return new Response(parts.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
