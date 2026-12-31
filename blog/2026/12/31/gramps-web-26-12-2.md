# Gramps Web 26.12.2: plugins for everyone, and a look back at 2026

URL: https://www.grampsweb.org/blog/2026/12/31/gramps-web-26-12-2/

> Gramps Web 26.12.2 turns on plugins by default and adds a choice of date formats. We also look back at 2026 and ahead to Gramps 6.1.

The last release of the year (I promise!) turns on **plugins** for everyone and lets you choose **how dates are displayed**.
It is also a good moment to look back at 2026.

## Looking back at 2026

The Gramps Web community grew a lot in 2026.
**58 people contributed code**, three times as many as the year before, and **about 70 people worked on the translations**, in more than 35 languages and regional variants.
**More than 900 pull requests** were merged into the app and its server, compared with just under 200 in 2025.

There are two main reasons for this growth.
One is that more and more people use Gramps Web, and some of them start to improve it.
The other is **AI**.
Coding assistants have changed how many of us work on Gramps Web, and they have made it much easier to get started, even for people who had never worked with the code before.

What we built together this year can be seen all over the app.
You can now [undo changes](https://www.grampsweb.org/user-guide/revisions/#undoing-a-revision) to your tree, the [family tree charts](https://www.grampsweb.org/user-guide/tree/) and the [map](https://www.grampsweb.org/user-guide/map/) have been improved in many ways, [Gramps Web Sync](https://www.grampsweb.org/administration/sync/) has a new interface, and an idle server needs about a third of the memory it used to.
The [AI assistant](https://www.grampsweb.org/user-guide/chat/) in the app has learned a lot as well: it can now propose changes to your tree, read scans and screenshots, and explain how to use Gramps Web.

And today, on New Year's Eve, Gramps Web reached **2,000 stars on GitHub**.
This is a milestone for all of us: those who write code, translate, report bugs, answer questions in the forum, or tell others about Gramps Web.
We can be proud of what we have achieved together!

## Plugins

Plugins **add features to Gramps Web** without changing Gramps Web itself.
They were introduced as a preview for developers in 26.12.0.
From this release on, **tree owners can install them** without the server administrator having to turn them on first.
If you don't install any, nothing changes.

### Why plugins?

With a growing community come more ideas than one app can hold.
Many of them are great for some users, but every feature in Gramps Web itself also has to be maintained, translated and understood by everyone else.

Plugins make room for these ideas.
Their developers decide what a plugin does and when to release a new version, and they look after it themselves.
And you get a choice: a plugin with another type of chart or a different way to enter data is only there for those who want it.

### Using plugins

Plugins can add new **pages**, **dashboard cards**, **family tree charts**, or **sections** on the pages of people, places and other objects.
The [list of plugins](https://www.grampsweb.org/plugins/) shows what is already available, and we expect it to grow over the coming months.

Tree owners can install plugins under **Settings > Plugins**, and each user then decides whether to load them.
A plugin can read and change whatever you can, so please [read this before installing one](https://www.grampsweb.org/administration/plugins/#before-you-install-a-plugin).

### For developers

The charts and the sections on object pages are new in this release.
Plugins can now also store settings, show images from the tree, and let users pick a person or another object in the same dialog as the rest of the app.
To write your own, start with the [developer guide](https://www.grampsweb.org/development/plugins/).
The plugin interface can still change, so you may have to adapt your plugin to a new version of Gramps Web.

### What comes next

We will extend what plugins can do, based on what their developers need.
We will also regularly review whether a plugin should become part of Gramps Web itself.
Most of all, we are looking forward to your ideas!
If you have one, or are working on a plugin, share it in the [forum](https://gramps.discourse.group/c/gramps-web/28).

## New features and improvements

### Larger markers for places with more events

![Map of the eastern and central United States with small and large markers, the largest one southwest of Chicago](https://www.grampsweb.org/blog/gramps-web-26-12-2/map-markers.png)

On the map, the size of a [marker](https://www.grampsweb.org/user-guide/map/#place-markers) now shows how many events took place there, so the places that matter most to your family stand out.
As with the heat map, only events that match the filters and the time slider are counted.
This was contributed by [@ehochwald](https://github.com/ehochwald).

### Other changes

- **Date format.** You can now choose [how dates are displayed](https://www.grampsweb.org/user-guide/settings/#date-format), for example with the name of the month or in the order common in your country. Contributed by [@Nazivon](https://github.com/Nazivon).
- **Links to a page work when you are signed out.** If a relative sends you a link to a person or a photo, you now get to that page after signing in, not to the home page. Contributed by [@kjiwa](https://github.com/kjiwa).
- **Citations and notes for associations.** Associations between people can now have their own citations and notes, and the link between a source and a repository its own notes. The **Citations** and **Notes** tabs now also list those attached to names, attributes and other parts of a record. If you remove such a part, you are shown what would be deleted with it. Contributed by [@petermgrund](https://github.com/petermgrund).
- **Inviting relatives.** When you [create an account](https://www.grampsweb.org/administration/users/#invite-users) for someone, you can directly select who they are in the tree. That person is then their home person from the first sign-in.
- **Full place names in lists.** The lists of people, families and events show the full place name, so you can tell places with the same name apart. Contributed by [@Goldloli](https://github.com/Goldloli).
- **Faster search results**, especially for people with many events and relatives.
- **Removing a parent or child** on a person's page now also updates the family. Previously, the family kept its side of the link. Contributed by [@akysil](https://github.com/akysil).

## Looking ahead: Gramps 6.1

The first release candidate of [Gramps 6.1](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1) is out, and one of the next versions of Gramps Web will be based on it.
Upgrading to that version will **require a database migration**. We will share the details in advance.

## Notes for administrators

**We recommend upgrading**, as the server component, Gramps Web API, includes a security fix since version 3.27.3.
With the standard Docker setup, no extra upgrade steps are needed.
If you run the app and API separately, upgrade both.

**Plugins are now on by default**, but none is installed until a tree owner installs it.
To turn them off for the whole server, set [`pluginsEnabled`](https://www.grampsweb.org/install_setup/frontend-config/#plugins) to `false`.
If your web server sends a Content Security Policy, it has to allow plugins, as described there.

## Thank you

A big thank you to everyone who contributed code to this release:
[@akysil](https://github.com/akysil) (first contribution),
[@andrew-blake](https://github.com/andrew-blake) (first contribution),
[@ehochwald](https://github.com/ehochwald) (first contribution),
[@Goldloli](https://github.com/Goldloli) (first contribution),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (first contribution),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (first contribution),
[@Nazivon](https://github.com/Nazivon) and
[@petermgrund](https://github.com/petermgrund),
and to all translators on [Weblate](https://hosted.weblate.org/projects/gramps-project/).

Happy New Year!

## All changes

The complete list of changes, with links to every pull request, is in the [release notes on GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2).
