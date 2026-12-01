// "Edit page" links point to the English source file in the repository:
// translated pages are generated from docs/en/ by translate.py and must
// not be edited directly.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data'

const EDIT_BASE = 'https://github.com/gramps-project/gramps-web-docs/edit/main/'

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute
  if (!route.editUrl) return
  const path = route.entry.filePath.replace(/^docs\/(?!en\/)[a-z]{2}\//, 'docs/en/')
  route.editUrl = new URL(EDIT_BASE + path)
})
