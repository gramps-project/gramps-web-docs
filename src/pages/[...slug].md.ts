// /<page>.md: the Markdown version of each English page, e.g. /user-guide/lists.md
// for /user-guide/lists/, for AI assistants (linked from /llms.txt).
import type { APIRoute, GetStaticPaths } from 'astro'
import { markdown, pageUrl, sections } from '../llms'

export const getStaticPaths = (async () => {
  const pages = (await sections()).flatMap((section) => section.pages)
  return pages.map((page) => ({ params: { slug: page.id }, props: { page } }))
}) satisfies GetStaticPaths

export const GET: APIRoute = async ({ props, site }) => {
  const { page } = props as Awaited<ReturnType<typeof getStaticPaths>>[number]['props']
  const head = [`# ${page.data.title}`, `URL: ${pageUrl(page, site!)}`]
  if (page.data.description) head.push(`> ${page.data.description}`)
  return new Response([...head, await markdown(page, site!)].join('\n\n') + '\n', {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
