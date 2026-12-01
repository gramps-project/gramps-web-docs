# November 2026: a fresh look, an AI assistant that edits your tree, and more

URL: https://www.grampsweb.org/blog/2026/11/18/gramps-web-november-2026/

> A refreshed look, an AI assistant that can edit your tree, easier editing, and a server that needs a third of the memory.

November brought one of the biggest updates in the history of Gramps Web.
The app has a **refreshed look** with a new menu and search field, the **AI assistant can propose changes** to your tree, and many everyday tasks – editing events, tagging, filtering, reordering – got easier.
Behind the scenes, the server's Docker image is **less than half its former size** and an idle server needs about a third of the memory.

This post covers four feature releases of Gramps Web, 26.11.0 to 26.11.3, and Gramps Web API 3.25 and 3.26.

## A refreshed look

![Person page with the expanded main menu showing the tree name and the app bar search listing results for "Windsor" while typing](https://www.grampsweb.org/blog/gramps-web-november-2026/app-bar.png)

The main menu and the top app bar have been rebuilt, and the style of the whole app was refreshed along the way.

- The **menu** can be collapsed to a rail of icons and shows the name of the tree at the top.
- The **app bar** shows the title of the current page.
- The **search field** in the app bar shows results as you type and can be limited to certain object types. Press `s` to jump to it.
- The **bell** opens a menu with running tasks and the latest notifications – including a notification when **other users change the tree**.
- The dashboard has a header with the tree name and welcome image.

If you have feedback on the new look, please share it in [this forum thread](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177).

## The AI assistant can edit your tree

![Proposed changes card from the assistant listing new records with highlighted fields and an Apply button](https://www.grampsweb.org/blog/gramps-web-november-2026/ai-proposal.png)

Until now, the [AI assistant](https://www.grampsweb.org/user-guide/chat/) could only answer questions.
Now it can also propose changes.
Say you come across a person in a source: paste a **screenshot** of it into the chat and ask the assistant to add the person and a citation.
The assistant reads the image, checks what is already in your tree, and shows the changes it proposes as a card under its answer, listing every record it would add, edit or delete.
Nothing is saved until you click **Apply**, and the changes can be undone like any other edit.

The assistant has also become better at questions that need filtering, such as "which couples had five or more children?".

Both proposals and images have to be enabled by the server administrator, see [Notes for administrators](https://www.grampsweb.org/blog/2026/11/18/gramps-web-november-2026/#notes-for-administrators) below.

## Faster, smaller, and better search

The server part of Gramps Web was slimmed down considerably:

- The Docker image is about **750 MB** to download instead of 1.95 GB.
- An idle server with the default settings uses about **0.6 GB of memory** instead of 1.8 GB.
- **Lists** of people and events are about 4–7 times faster on large trees, and filtering takes seconds instead of minutes.
- The **search** was rebuilt from scratch. It is faster and more precise – "birth" no longer matches every person – and finds standard types by their name in your language, so "Taufe" finds baptisms in German.

This was made possible by removing semantic search, a feature that powered the first version of the AI assistant but needed a lot of server resources.
The assistant no longer needs it.

## Editing made easier

- **Drag & drop** to reorder rows and gallery media in edit mode, with a long press on touch screens.
- A reworked **date editor** explains each date type and catches invalid days and months.
- Click the **title** of a task, source, repository or media object to edit it right in the heading.
- Editing an **event** from a person or family page now edits the event itself, with its type, date, description and place. You are asked to confirm if other people share the event.
- On an event's page, **participants** can be added, removed and given a different role, and their link to the event can have its own citations, notes and attributes.

## Working with many objects

- Objects selected in the list views can be **tagged** and **made private or public** in one go, and **select all** selects everything that matches the current filters.
- [Tags](https://www.grampsweb.org/user-guide/tags/) are shown in all tables and in search results.
- The lists have **more filters**, for example people by name or sources by author, and advanced filters can be saved on your device.
- The [task list](https://www.grampsweb.org/user-guide/tasks/) can be filtered and sorted, and each row has a status menu.
- Links can be opened in a new tab.

## Privacy

Events, names, attributes, addresses and other parts of a record now show a **lock** when they are [private](https://www.grampsweb.org/user-guide/privacy/), and their edit dialogs have a privacy switch.
A filled lock means the object itself is private, an outline lock means that only the link to it is private.
DNA matches and Y-DNA data can be made private too.

## DNA

- [DNA matches](https://www.grampsweb.org/user-guide/dna-matches/) show an **estimated relationship** based on their shared segments, with a warning when it does not fit the relationship recorded in the tree.
- The [chromosome browser](https://www.grampsweb.org/user-guide/chromosome-browser/) can colour matches by common ancestors, no longer hides overlapping segments, and can be downloaded as SVG.
- The [Y-DNA](https://www.grampsweb.org/user-guide/y-dna/) lineage includes the documented paternal line from your tree, and each clade links to the YFull tree.

## Importing and exporting

[Importing](https://www.grampsweb.org/administration/import/) has its own page, and an empty tree shows a **Get started** block that leads to it.
Imports show their progress, warn you when the tree already has people, and report what could not be imported – the report can be copied or downloaded to share it in the forum.
GEDCOM 7 imports are more complete, now including witnesses, adoptive and foster relationships, residences and occupations.
Media files from other programs are matched by file name, so a path like `C:\Users\…\grandpa.jpg` finds `grandpa.jpg` in the ZIP archive.

[Exports](https://www.grampsweb.org/administration/export/) offer a **Download** button once the file is ready.

## Help in the app

Screens that need knowledge the interface can't give you now have a **help button** next to their heading, which opens the matching page of this documentation in your language.
The documentation has new pages for the [search index](https://www.grampsweb.org/administration/search-index/), [Check and Repair](https://www.grampsweb.org/administration/check-repair/) and [backups](https://www.grampsweb.org/administration/backups/).

## Other improvements

- The media view opens media in the **lightbox**, videos get thumbnails, and audio and video play in the lightbox, in blog posts and in notes.
- The **historical map** follows the year slider in real time, its opacity can be changed, and it can be lined up more precisely.
- The **timeline** and **map** include family events such as marriages.
- The **relationship chart** opens a family preview, and its degree of separation is no longer limited to 6.
- Events show the **historical name** of their place at the event's date.
- The **fan chart** colours by the surname of the birth name and no longer runs out of memory with many generations.
- Changing your password **keeps you logged in** and signs you out everywhere else.
- Signing in again offers the sign-in methods linked to your account.

## Notes for administrators

**With the standard Docker setup, no action is needed.**
The search index of each tree is rebuilt in the background the first time it is opened, so search results may be incomplete for a short while after upgrading.

You only need to act in these cases:

- **PostgreSQL older than 12:** upgrade it, as the new search index needs PostgreSQL 12 or newer.
- **Cohere, Hugging Face or xAI models for the AI assistant:** switch to another provider. Hugging Face models remain usable through its OpenAI-compatible endpoint.
- **Custom entrypoint:** run `python3 -m gramps_webapi --config <config> user migrate`.
- **Installation with pip:** `gramps-gedcom7` 0.6.0 or newer is required.

New options for the [AI assistant](https://www.grampsweb.org/install_setup/chat/):

- `LLM_ALLOW_WRITE_PROPOSALS` lets the assistant propose changes for users with edit rights. It adds about 3,300 tokens per request for them.
- `LLM_VISION` should be set if your model accepts images. Each image counts as one unit of AI usage.

The options `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` and `VECTOR_EMBEDDING_API_KEY` are ignored and can be removed.
On SQLite, you can delete `search_index.db` before upgrading to free disk space, as it is rebuilt anyway.

The map now requires a browser with WebGL2 support.

The release images of Gramps Web 26.11.3 contain Gramps Web API 3.26, which several of the new features require. If you run the app and the API separately, upgrade both.

## Thank you

These releases contain well over 100 pull requests.
A big thank you to everyone who contributed code, especially to those who did so for the first time:
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (first contribution),
[@igordutra](https://github.com/igordutra) (first contribution),
[@jayhemnani9910](https://github.com/jayhemnani9910) (first contribution),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (first contribution),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (first contribution),
[@pcc0x](https://github.com/pcc0x) (first contribution),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) and
[@thobgg](https://github.com/thobgg) (first contribution),
and to all translators on [Weblate](https://hosted.weblate.org/projects/gramps-project/) who keep Gramps Web available in so many languages.

## All changes

The complete list of changes, with links to every pull request, is in the release notes on GitHub:

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)
