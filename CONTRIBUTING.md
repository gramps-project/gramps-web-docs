# Gramps Web Docs Contributing Guide

Thanks for helping to improve the Gramps Web documentation! This guide will help you get started with contributing.

## Finding your way around

The documentation pages are written in Markdown and stored in the `docs/en` directory. Each page on [grampsweb.org](https://www.grampsweb.org/) corresponds to a `.md` file in this directory.

The site is built with [Astro Starlight](https://starlight.astro.build/). The navigation structure is defined in `src/config/topics.mjs`: each entry is one section in the bar at the top (such as "User Guide"), with the pages shown in the sidebar of that section.

There is a automated translation service implemented, which will translate all new/changed files in `docs/en` to the other languages.

## Making changes

To make changes to the documentation, simply change the relevant Markdown files in the `docs/en` directory and submit a pull request.

If you are proficient with git, you can clone the repository, make your changes locally, and push them to your fork. If you're not familiar with git, you can also edit files directly on Github using the web interface.

## Adding new pages

To add a new page to the documentation, create a new Markdown file in the `docs/en` directory, with the page title and a one-sentence summary of the page in the frontmatter:

```markdown
---
title: Using the AI Assistant
description: How to ask the AI assistant of Gramps Web questions about your family tree and let it propose changes.
---

The **Assistant** view in Gramps Web …
```

The description is shown by search engines and in `/llms.txt` and `/llms-full.txt`, the versions of the documentation for AI assistants, so it should say what the page answers.

Then add it to `src/config/topics.mjs` under the appropriate section, by its path without `.md` (e.g. `user-guide/chat`). Make sure to follow the existing structure and formatting. If you add a new group to the navigation, please also add the translations of its label there, if you can.

Link to other pages with relative URLs, e.g. `[full-text search](../search/)` from `docs/en/user-guide/chat.md`, so that the links also work in the translations. Images go in the `public` directory under the same path as the page that shows them, and are linked with an absolute path, e.g. `![Map](/features/screenshots/map.png)`. For notes and warnings, use [asides](https://starlight.astro.build/guides/authoring-content/#asides) (`:::note`, `:::tip`, `:::caution`, `:::danger`).

## Adding translations

The documentation currently supports:

1. **English** (en) - Default
2. **Deutsch** (de) - German
3. **Français** (fr) - French
4. **Español** (es) - Spanish
5. **简体中文** (zh) - Simplified Chinese
6. **Tiếng Việt** (vi) - Vietnamese
7. **Türkçe** (tr) - Turkish
8. **Русский** (ru) - Russian
9. **Português** (pt) - Portuguese
10. **日本語** (ja) - Japanese
11. **Dansk** (da) - Danish
12. **Suomi** (fi) - Finnish
13. **Italiano** (it) - Italian
14. **Українська** (uk) - Ukrainian

The translations of the actual `.md files` are managed automatically using OpenAI GPT-4o-mini. The navigation (`src/config/topics.mjs`) and the start page (`src/data/home.json`) need to be translated manually.

### Adding a new language

To add a new language to the documentation:

1. **Update the configuration** in `translate.py` and add the Language under **LANGUAGE_NAMES**:

   ```python
   CONFIG = {
       "translation": {
           "target_languages": ["de", "fr", "es"],  # Add your language code
           ...
       }
   }

   # Language names for prompting and display
   LANGUAGE_NAMES = {
       "de": "German",
       "fr": "French",
       "es": "Spanish",
       "it": "Italian",
       "en": "English"
   }
   ```

2. **Add the language to the site** in `src/config/locales.mjs`:

   ```js
   es: { label: 'Español', lang: 'es' },
   ```

   and add the translations of the navigation labels in `src/config/topics.mjs` – `label` objects use
   the language code (`es`), `translations` objects the `lang` value of the language (`es`, or e.g.
   `zh-CN` for Chinese).

3. **Extend github workflow in** `.github\workflows\translate.yml`:

   ```
    - name: Check for translation changes
           id: check-changes
           if: steps.changed-files.outputs.changed == 'true'
           run: |
             # Check if any translations were actually changed

             # ADD NEW LANGUAGES HERE
             if git diff --quiet docs/de/ docs/fr/ docs/es/ docs/zh-hans/ docs/vi/ docs/uk/ docs/tr/ docs/ru/ docs/pt/ docs/ja/; then
               echo "No translation changes"
               echo "has_changes=false" >> $GITHUB_OUTPUT
             else
               echo "Translation changes detected"
               echo "has_changes=true" >> $GITHUB_OUTPUT
             fi

         - name: Commit translations
           if: steps.check-changes.outputs.has_changes == 'true'
           run: |
             git config --local user.email "github-actions[bot]@users.noreply.github.com"
             git config --local user.name "github-actions[bot]"

             # ADD NEW LANGUAGES HERE
             git add docs/de/ docs/fr/ docs/es/ docs/zh-hans/ docs/vi/ docs/uk/ docs/tr/ docs/ru/ docs/pt/ docs/ja/

             # Create commit message with list of translated files
             COMMIT_MSG="Auto-translate documentation\n\nTranslated files:\n"
             for file in ${{ steps.changed-files.outputs.files }}; do
               COMMIT_MSG="${COMMIT_MSG}- ${file}\n"
             done

             git commit -m "$(echo -e "$COMMIT_MSG")"
   ```

4. **Add the start page**: add the translations of the start page under a new key in
   `src/data/home.json`, and copy `docs/en/index.mdx` to `docs/es/index.mdx`, translating the
   `tagline` and the button texts in its frontmatter and prefixing the button link with `/es`.

5. **Run the translation**:

   ```bash
   python translate.py --lang es
   ```

### Translating content

All English source files are in `docs/en/`. When you modify an English file, translations are automatically generated via GitHub Actions. For manual translation:

```bash
# Set up your OpenAI API key
cp .env.example .env
# Add your API key to .env

# Translate specific file
python translate.py --file user-guide/blog.md --lang de

# Translate all files
python translate.py --lang all
```

## Previewing changes

If you are just editing or adding Markdown to a page, there may not be a need to preview your changes. However, if you are making significant changes or adding new pages, you can preview your changes locally by following these steps:

1. Install [Node.js](https://nodejs.org/) (version 22 or newer) and the necessary dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open your web browser and go to [http://localhost:4321](http://localhost:4321) to see your changes live. The web server will automatically reload when you make changes to the Markdown files.

The search only works in a full build of the site (`npm run build`, then `npm run preview`).

(`requirements.txt` is only needed for running `translate.py`.)
