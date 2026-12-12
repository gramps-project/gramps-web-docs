# Gramps Web 26.12.0: easier invitations, clearer edit history

URL: https://www.grampsweb.org/blog/2026/12/12/gramps-web-26-12-0/

> Gramps Web 26.12.0 simplifies inviting relatives, makes other contributors' edits easier to review, and shows more of the citations and notes in your tree.

Gramps Web 26.12.0 makes it easier to invite relatives and work on a tree together.
You can send new users a link to set their password, review one contributor's edits without searching through everyone else's, and read citations and notes that were previously hidden in Gramps Web.
This post covers the changes in Gramps Web 26.12.0 and Gramps Web API 3.27.

## Inviting relatives

When a relative is ready to look at your tree, having to register and then wait for approval can be enough to put them off.
The [request for e-mail invitations](https://github.com/gramps-project/gramps-web/issues/842) described the repeated back-and-forth needed just to get someone signed in.

You can now create their account, choose their role, and send a [welcome e-mail](https://www.grampsweb.org/administration/users/#add-a-user-manually) from the same dialog.
They follow the link, choose a password, and can sign in whenever it suits them, with access already approved.
You don't need to send a temporary password or explain how to use “Forgot password”.

Tree owners can also [link the account to the relative's person record](https://www.grampsweb.org/administration/users/#edit-a-user).
If they haven't chosen a home person on their device, Gramps Web uses that person, so relationship labels and charts are relative to them from the start.
The AI assistant can use the link too: they can ask “Who were my great-grandparents?” without first explaining who they are.
If the linked person has a photo, it also appears on the account button in the top bar.

For relatives who ended up with separate accounts for password and single sign-on access, a site administrator can now [merge the accounts](https://www.grampsweb.org/administration/users/#merge-two-users), keeping both ways to sign in and their edit history.

## Reviewing another contributor's edits

![Revision page of an edit by Anna Miller to a birth event: a citation was added, the date changed from 1852-01-23 to 1853-01-23, the description was rewritten and the place changed from Eureka to Great Falls](https://www.grampsweb.org/blog/gramps-web-26-12-0/revision.png)

One [feature request](https://github.com/gramps-project/gramps-web/issues/1717) came from someone helping a less experienced family member edit their tree.
When a mistake happened, working out what had changed meant opening revisions one by one, returning to the list after each, and deciphering raw JSON.

The existing [revision history](https://www.grampsweb.org/user-guide/revisions/) has several improvements for this:

- **Filter by user** to see only that person's edits.
- **Start at a date** to reach older changes without paging through all the recent ones.
- **Previous and Next buttons** let you step through revisions without returning to the list.
- **A readable field display** shows the changes with labels, formatted dates and links to referenced records. The raw JSON remains available.

These make it easier to retrace an editing session and decide which changes need correcting or undoing.

## Citations and notes on names, addresses and other details

Gramps lets you attach a citation or note to an individual name, address or attribute, as well as to a person as a whole.
Much of that information was previously invisible in Gramps Web, even when it was already present in your tree.

You can now [view and edit it](https://www.grampsweb.org/user-guide/data-model/#events) on names, attributes, addresses, child links and media links.
For example, you can read the citation behind an alternate spelling of a name, or the note attached to a photograph's link to a particular person.
A count on the row or gallery tile opens the details; in edit mode, you can add or change them.

## Relationships

Person pages now show relationships through marriage, such as **sister-in-law** or **father-in-law**, as well as blood relationships.
If someone is both an in-law and a distant blood relative, both relationships are shown, with the closer one first.

Blood relationship calculations are also much faster and search further back, so they can find distant relationships that were previously missed.
This particularly helps trees where ancestors appear along many lines of descent: those trees could make calculations very slow, even for close relatives.
The connection chart for a [DNA match](https://www.grampsweb.org/user-guide/dna-matches/) has a similar improvement, fixing cases where the chart could time out even for siblings or first cousins.

## Help from the AI assistant

If you don't know how to do something in Gramps Web, you can now ask the [AI assistant](https://www.grampsweb.org/user-guide/chat/#questions-about-gramps-web) directly.
For questions such as “How do I merge two people?” or “How can I make a person private?”, it looks up the documentation and links to the instructions it used.
It also takes your installed version and user role into account, including whether a feature needs to be enabled by the server administrator.

## Editing and exploring

- **Upload media while creating a record.** If the document or photo you need isn't in the tree yet, you can [upload it directly](https://www.grampsweb.org/user-guide/media/) from the new person, family, event, place, source, citation or task page. You no longer have to leave the page to upload it first.
- **Edit a note without leaving the record.** In edit mode, a pencil on each note in the Notes tab opens its text for editing. If the note is attached to other records too, the dialog tells you that the changes will appear there as well.
- **Edit blog posts with the same form used to write them.** Previously, editing a post meant working with its underlying source and note. You can now edit its text, images and details [on the post itself](https://www.grampsweb.org/user-guide/blog/). Posts also have their own date, so correcting an old story doesn't move it to the top of the blog.
- **Filter the map to a person's ancestors.** Rather than showing events from the whole tree, the [map](https://www.grampsweb.org/user-guide/map/#following-a-person-across-the-map) can show one person and their ancestors. Combine this with the date and event-type filters to focus on the places and period you are researching.
- **Use nested lists in notes.** Enter continues a list; Tab and Shift+Tab indent and outdent its items.
- **More dashboard content fits on wide screens**, with up to three columns and a more balanced arrangement of cards.
- **Initial right-to-left layout support** improves the interface for Hebrew and Arabic, including punctuation placement.
- [External search](https://www.grampsweb.org/user-guide/external-search/) now includes Human Lineage and Genealogie Online, place types are translated in the places list, and long text no longer makes list rows unnecessarily tall.

## Plugin system preview for developers

This release includes an experimental preview of a plugin system for Gramps Web.
Plugins can add pages and dashboard cards without modifying Gramps Web itself.
Plugin support is disabled by default, and the plugin API is still taking shape.

If you'd like to build a plugin, start with the [SDK documentation](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) and [starter template](https://github.com/DavidMStraub/gramps-web-plugin-template).
The [data-entry plugin](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), which enters a whole family in one form, provides a complete example.
We invite developers to try building their own plugins and share feedback on the API while it is still evolving.

## Notes for administrators

**With the standard Docker setup, no extra upgrade steps are needed.**

The release images of Gramps Web 26.12.0 include Gramps Web API 3.27, which the faster relationship calculation, welcome e-mails and account-to-person links require.
If you run the app and API separately, upgrade both.
The frontend now requires at least Gramps Web API 3.24.
Installations that do not use Docker's automatic migration also need to run `python3 -m gramps_webapi --config <config> user migrate`.

Welcome e-mails require [outgoing e-mail to be configured](https://www.grampsweb.org/install_setup/configuration/).
The password link is valid for seven days by default; `WELCOME_LINK_EXPIRY_DAYS` changes that period.

To answer questions about Gramps Web, the AI assistant reads documentation from www.grampsweb.org.
Set `LLM_DOCS_URL` to an empty string if your server cannot or should not fetch it.
If a question reaches the configured [request or token limit](https://www.grampsweb.org/install_setup/chat/#limits-per-question), the assistant now makes a final attempt to answer from the information it has already found, instead of simply stopping.

## Thank you

A big thank you to everyone who contributed code to this release, including **five first-time contributors**:
[@arjanz](https://github.com/arjanz) (first contribution),
[@Dheirav](https://github.com/Dheirav) (first contribution),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (first contribution),
[@nataliapc](https://github.com/nataliapc) (first contribution),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) and
[@x4sq](https://github.com/x4sq) (first contribution),
and to all translators on [Weblate](https://hosted.weblate.org/projects/gramps-project/) who keep Gramps Web available in so many languages.

## All changes

The complete list of changes, with links to every pull request, is in the release notes on GitHub:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)
