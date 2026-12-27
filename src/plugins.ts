// The plugins published at https://plugins.grampsweb.org, read from its
// index.json when the site is built (listed in docs/<lang>/plugins/index.mdx).
// The daily run of .github/workflows/translate.yml picks up new releases.
const INDEX_URL = 'https://plugins.grampsweb.org/index.json'

export interface Plugin {
  /** GitHub repository, <owner>/<repo> */
  id: string
  name: string
  description: string
  author: string
  url: string
  license?: string
  version: string
  /** release date of the version */
  date: Date
}

async function load(): Promise<Plugin[]> {
  let index
  try {
    const response = await fetch(INDEX_URL, { signal: AbortSignal.timeout(20_000) })
    if (!response.ok) throw new Error(`HTTP status ${response.status}`)
    index = await response.json()
  } catch (error) {
    // fail the build rather than publish an empty list, but allow working offline
    if (!import.meta.env.DEV) throw new Error(`Could not load ${INDEX_URL}`, { cause: error })
    console.warn(`Could not load ${INDEX_URL}, the list of plugins is empty:`, error)
    return []
  }
  return index.plugins
    .flatMap((plugin: any) => {
      // versions are sorted newest first; a plugin whose releases were all
      // rejected or withdrawn cannot be installed
      const newest = plugin.versions.find((version: any) => !version.withdrawn)
      if (!newest) return []
      return {
        id: plugin.id,
        name: plugin.name,
        description: plugin.description,
        author: plugin.id.split('/')[0],
        url: `https://github.com/${plugin.id}`,
        license: plugin.license,
        version: newest.version,
        date: new Date(newest.date),
      }
    })
    .sort((a: Plugin, b: Plugin) => b.date.getTime() - a.date.getTime())
}

let plugins: Promise<Plugin[]> | undefined

/** The plugins that can be installed, latest release first; fetched once per build. */
export const getPlugins = () => (plugins ??= load())
