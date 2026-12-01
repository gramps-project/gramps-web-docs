# AGENTS.md

Guidance for AI coding agents (and a quick orientation for new human contributors)
working in this repository. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full contributor guide.

## What this repository is

This is the **source for the [Gramps Web documentation site](https://www.grampsweb.org/)** – an
[Astro](https://astro.build/) [Starlight](https://starlight.astro.build/) site.
It contains **documentation only**. The application code lives elsewhere; report code issues there,
not here:

- Backend (Python): <https://github.com/gramps-project/gramps-web-api>
- Frontend (JavaScript): <https://github.com/gramps-project/gramps-web>

## Setup and local preview

```bash
npm install
npm run dev      # live-reloading preview at http://localhost:4321/
npm run build    # full build into dist/ (all languages, search index)
npm run check-links   # after a build: fails on links/images/anchors that don't exist
```

The search only works in the full build (`npm run build && npm run preview`).
Astro caches rendered pages in `.astro/`; delete it if a change to a component doesn't show up.

## The one rule that matters most: edit English only

- **`docs/en/` is the single source of truth.** Every page on grampsweb.org is a Markdown file here.
- The other language folders (`docs/de/`, `docs/fr/`, `docs/es/`, …) are **machine-translated from
  `docs/en/`** by `translate.py` (OpenAI GPT-4o-mini), run by maintainers. **Do not hand-edit the
  translated files** — your changes will be overwritten, and editing them creates drift. Only ever
  add or change content under `docs/en/`.
- **Blog** posts go in `docs/en/blog/posts/<name>.md` with `title`, `date`, `author` and `description`
  in the frontmatter and are translated like all other pages. They are published at `/blog/YYYY/MM/DD/<name>/`
  and listed on the start page and in the blog automatically (in English until translated).
  Their images go in `public/blog/<name>/`.
- The start pages (`docs/<lang>/index.mdx`) and blog overviews (`docs/<lang>/blog/index.mdx`) are
  not machine-translated; their few texts are translated by hand.

## Adding or editing a page

1. Create/edit the Markdown file under `docs/en/<section>/<page>.md`, with the page title as `title`
   in the frontmatter (not as a `#` heading).
2. Register it in the **navigation** in `src/config/topics.mjs`, in the section (topic) it belongs to,
   by its path without `.md`. If you can, also add translations of a new section label there – the
   navigation and the start page (`src/data/home.json`) are translated manually, the pages automatically.
3. Preview with `npm run dev` and confirm the page renders and appears in the sidebar.

Images go in `public/` under the same path as the page that uses them, e.g.
`public/features/screenshots/map.png`, and are linked with an absolute path (`/features/screenshots/map.png`).

## Style conventions

- Plain Markdown with Starlight features: asides (`:::note`, `:::tip`, `:::caution`, `:::danger`, each
  closed with `:::`), fenced code blocks with language hints, and tables. Match the tone and
  structure of existing pages.
- Link between pages with relative URLs, e.g. `[search](../search/)` from `user-guide/chat.md` –
  not with `.md` file names. Relative URLs keep working in every translation. Links to a section
  use the English heading's anchor (`../lists/#advanced-filter`); in the translations,
  `scripts/remap-anchors.mjs` (part of `npm run build`) points them to the translated heading.
  Keep line length reasonable; one sentence per line is fine.
- Don't add marketing copy, tracking, or invented contact details.

## Customizations of Starlight

The layout and look are adapted to the site's design through Starlight's official extension points:
component overrides in `src/components/` (registered under `components` in `astro.config.mjs`),
route middleware (`src/routeData.ts`) and CSS (`src/styles/custom.css`).

**When updating Starlight**, compare `src/components/PageFrame.astro` with Starlight's own
`node_modules/@astrojs/starlight/dist/components/PageFrame.astro`: ours contains a copy of its mobile
menu logic (popover and focus trap), which has to follow upstream changes. Also check the site in the
browser, as `custom.css` styles some of Starlight's class names and overrides two of its global rules
(`html[data-has-hero]`, `html[data-has-sidebar]`).

## Things not to touch

- The **`gh-pages`** branch is generated output — never edit it by hand.
- Translated language folders other than `docs/en/` (see above).
- `translate.py` runs require an `OPENAI_API_KEY`; translation is a maintainer step, not part of a
  normal docs PR.

## Pull requests

Keep PRs small and focused (one topic per PR). Don't commit build output or local artifacts. Follow
[CONTRIBUTING.md](CONTRIBUTING.md). Commit messages should describe the documentation change.
