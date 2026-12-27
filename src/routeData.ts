// "Edit page" links point to the English source file in the repository:
// translated pages are generated from docs/en/ by translate.py and must
// not be edited directly.
//
// Splash pages (start pages, 404) have no sidebar in Starlight, and therefore no
// menu button on mobile, where the section tabs of the header are hidden. They get
// a menu with the sections; PageFrame.astro hides it on desktop.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data'

const EDIT_BASE = 'https://github.com/gramps-project/gramps-web-docs/edit/main/'

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute
  if (!route.hasSidebar) {
    route.hasSidebar = true
    route.sidebar = context.locals.starlightSidebarTopics.topics.map(({ label, link }) => ({
      type: 'link' as const,
      label,
      href: link,
      isCurrent: false,
      badge: undefined,
      attrs: {},
    }))
  }
  if (!route.editUrl) return
  const path = route.entry.filePath.replace(/^docs\/(?!en\/)[a-z]{2}\//, 'docs/en/')
  route.editUrl = new URL(EDIT_BASE + path)
})
