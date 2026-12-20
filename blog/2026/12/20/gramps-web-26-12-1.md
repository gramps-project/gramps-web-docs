# Gramps Web 26.12.1: new family tree charts, task board and heat map

URL: https://www.grampsweb.org/blog/2026/12/20/gramps-web-26-12-1/

> Gramps Web 26.12.1 adds a lifespans chart, a 2-way fan chart, a chart of how two people are related, a board for research tasks and a heat map of your places.

Just in time for the holidays, Gramps Web 26.12.1 adds several new ways to look at your family tree: the lifespans of your ancestors on one time axis, a fan chart that includes partner and children, and a chart of how any two people are related.
Research tasks can be shown as a board, the map has a heat map, and the page for managing users has been redesigned.

## Family tree charts

### Lifespans

![Lifespans chart of George V, with bars for his grandparents, parents and children on a common time axis](https://www.grampsweb.org/blog/gramps-web-26-12-1/lifespans.png)

The new [Lifespans](https://www.grampsweb.org/user-guide/tree/#lifespans) chart shows a person, their ancestors and their children as bars on a common time axis, grouped by generation.
You can see at a glance who was alive at the same time, for example whether someone could have known their great-grandparents.
Marriages and the births of children are marked on the bars, along with the parent's age.
Where a date is only approximate or missing, the bar fades out.
This chart was contributed by [@sharst](https://github.com/sharst).

### 2-way fan chart

![2-way fan chart of George V, with three generations of ancestors fanned out above him and his wife Mary of Teck and their children below](https://www.grampsweb.org/blog/gramps-web-26-12-1/two-way-fan-chart.png)

The fan chart can now show a person's partner and children below the ancestors.
To switch to it, set the fan chart type to **2-Way Fan Chart** in the [chart preferences](https://www.grampsweb.org/user-guide/tree/#fan-chart).
Names in both types of fan chart are also placed more evenly and are easier to read.
Both improvements were contributed by [@michaelarnauts](https://github.com/michaelarnauts).

### How two people are related

![Relationship graph connecting George V and Nicholas II through their mothers, the sisters Alexandra and Dagmar of Denmark, and their grandparents Christian IX and Louise of Hesse-Kassel](https://www.grampsweb.org/blog/gramps-web-26-12-1/relationship.png)

In the [relationship graph](https://www.grampsweb.org/user-guide/tree/#relationship-graph), you can now pick a second person to see how the two are connected.
The chart then shows only the people who link them, through blood or marriage, or through blood relatives only.
On a person's page, the relationship to your home person now links to this chart, so you can see what is behind a label such as “second cousin once removed”.

The relationship graph is also easier to follow in large families: parallel lines are spread further apart, and lines of different families have a small gap where they cross.

## Task board

![Task board with the columns Open, In Progress, Blocked and Done, and research tasks such as “Find the baptism record of Mary of Teck” with tags, priority and age](https://www.grampsweb.org/blog/gramps-web-26-12-1/task-board.png)

[Research tasks](https://www.grampsweb.org/user-guide/tasks/#board-view) can now be shown as a board with one column per status.
Drag a task to another column when you start working on it, get stuck or finish it.
The list is still there, and now groups the tasks by status or priority.
The board and the grouped list were contributed by [@Spenhouet](https://github.com/Spenhouet).

Done tasks are now hidden 14 days after their last change, in the list and on the board.
They are not deleted: you can show them again at any time, or [change the number of days or turn this off](https://www.grampsweb.org/user-guide/tasks/#hidden-done-tasks).

## Heat map

![Heat map of places in England and Ireland, with the most events around London and Windsor, and the layer switcher with the settings for size and intensity](https://www.grampsweb.org/blog/gramps-web-26-12-1/heat-map.png)

In a large tree, hundreds of markers on the map make it hard to tell where most of your family's life took place.
The [heat map](https://www.grampsweb.org/user-guide/map/#heat-map) shows this by the number of events at each place.
It works together with the filters and the time slider, so you can follow how a family moved over the centuries, or look at the ancestors of one person only.
The heat map was also contributed by [@Spenhouet](https://github.com/Spenhouet).

## Managing users

![Manage users page with one pending account above the list of users, who are shown with their picture or initials, e-mail address, role and linked person](https://www.grampsweb.org/blog/gramps-web-26-12-1/manage-users.png)

The page for [managing users](https://www.grampsweb.org/administration/users/) has been redesigned.
New accounts waiting for approval are now listed separately at the top, so you no longer have to look for them among all users.
The list shows the person in the tree each account is linked to, can be sorted, and is usable on a phone.

## Other improvements

- **Clearer report options.** Each option now shows its own name. Previously, reports such as the statistics chart showed the same help text next to several options.
- **Object names stay readable in lists**, such as on the dashboard, when an object has many tags.
- **Corrected relationships.** Direct ancestors, from great-grandparents up, are no longer also labelled as step-relatives.
- **Uncertain dates on the timeline** are now handled correctly when you limit it to a period.
- **Very large trees** with more than about 330,000 objects can be imported again without an error from the search index.

## Notes for administrators

**We recommend upgrading all servers, because Gramps Web API 3.27.2 includes fixes for two security issues:**

- Editors could use reports to read image files [outside the media folder](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784). Media files in S3 or other object storage were not exposed. Images in [reports](https://www.grampsweb.org/user-guide/reports/#running-a-report) were never officially supported, and the image options have been removed.
- Uploaded HTML files could [run scripts in the browser](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc) of a user who opened them. HTML files and SVG images are now downloaded instead of opened.

With the standard Docker setup, no extra upgrade steps are needed. If you run the app and API separately, upgrade both.

## Thank you

A big thank you to everyone who contributed code to this release:
[@jat255](https://github.com/jat255) (first contribution),
[@michaelarnauts](https://github.com/michaelarnauts) (first contribution),
[@sharst](https://github.com/sharst) and
[@Spenhouet](https://github.com/Spenhouet) (first contribution),
and to all translators on [Weblate](https://hosted.weblate.org/projects/gramps-project/) who keep Gramps Web available in so many languages.

## All changes

The complete list of changes, with links to every pull request, is in the [release notes on GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1).
