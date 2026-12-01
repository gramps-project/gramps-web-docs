# Family Tree

URL: https://www.grampsweb.org/user-guide/tree/

> How to view and navigate the interactive family tree charts of Gramps Web: ancestor tree, descendant tree, hourglass graph, relationship graph and fan chart.

The Family Tree page is accessible from the sidebar and displays interactive charts centred on a selected person. Five chart types are available via tabs at the top of the page.

## Selecting the starting person

All charts start from the person currently selected in the tree (shown in the toolbar). The currently centred person is highlighted with a drop shadow. Use the **Home Person** button to jump back to your home person, or the **Back** button to return to the previously viewed person. Clicking a person's card in any chart re-centres the chart on that person.

If no home person has been set, the page offers a **Set Home Person** button to search for and select one directly. If the tree does not contain any people yet, users with the Editor role or above instead see a **New Person** button – the first person created in an empty tree automatically becomes your home person, so the chart is shown straight away.

## Chart types

### Ancestor Tree

A pedigree chart showing the ancestors of the selected person. Parents appear to the left (or right, depending on layout), grandparents further out, and so on.

### Descendant Tree

Shows the descendants of the selected person – children, grandchildren, and so on.

### Hourglass Graph

Combines ancestors above and descendants below the selected person in a single view.

### Relationship Graph

Shows the relationship path between two people. The selected person is one endpoint; click any other person in the chart to set the second endpoint and display the shortest relationship path between them.

Each couple is joined by a small family node between the two partners. Hover over it, or click or tap it, to see the family's details – such as the marriage date and place and the children – without leaving the chart. The **Open** button in the preview leads to the family's page. The node of a couple who are not married has a dashed outline.

:::note
The same person may appear more than once in the graph – for example when someone has been married multiple times and appears in several family units along the path. This is intentional, not a bug.
:::

### Fan Chart

A circular pedigree chart. Ancestors radiate outward from the selected person at the centre.

The **Color** button in the toolbar colours the segments by a property of each person: the number of events or notes, birth year, death year, age, surname, religion, or ancestor frequency (how often a person appears in the chart). Colouring by surname uses the surname of the person's birth name, or of the primary name if there is no birth name. To remove the colouring, clear the chip that shows the chosen colour.

## Moving to relatives and expanding branches

In the Ancestor Tree and the Fan Chart, the selected person has a chevron button that opens a menu of their children. In the Descendant Tree, it opens a menu of their parents instead. Choosing a person from the menu centres the chart on them.

In the Ancestor Tree, Descendant Tree and Hourglass Graph, people at the edge of the chart whose parents or children are not shown have a chevron on the side where their branch continues. Clicking it adds one more generation to that branch, while the selected person stays the same. This way, you can for example look at all grandparents and then follow just one line further back. Expanded branches are reset when you select another person or switch to a different chart.

## Navigation controls

All chart types share a toolbar with the following buttons:

- **Home Person** – jump back to your home person
- **Back** – go back to the previously centred person
- **Person Details** – open the full profile page of the currently centred person
- **Preferences** – open a dialog to adjust chart-specific display options (see below)

All charts support **pan** (click and drag) and **zoom** (scroll wheel or pinch).

## Chart preferences

The **Preferences** dialog (gear icon in the toolbar) lets you adjust the following options, depending on the chart type:

- **Max Ancestor Generations** – how many generations of ancestors to display
- **Max Descendant Generations** – how many generations of descendants to display
- **Max Degree of Separation** – for the Relationship Graph, the maximum path length to search. High values can make the chart slow to load on large trees.
- **Max Number of Images displayed** – limits profile photos shown in the chart for performance
- **Name Display Format** – controls how names are shown on person cards

Click **Reset** to restore the defaults, or **Close** to apply your changes.

Chart preference settings are stored in the browser's local storage, so they persist across sessions on the same device.

## Default chart type

The chart type shown when you first open the Family Tree page can be configured in [User Settings](https://www.grampsweb.org/user-guide/settings/). Your chosen default applies on all your devices.

## Editing the tree

Users with the Editor role or above can add and link people directly from the Ancestor Tree. See [Editing the family tree](https://www.grampsweb.org/user-guide/tree-edit/) for details.
