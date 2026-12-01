# Import data

URL: https://www.grampsweb.org/administration/import/

> How to import a family tree into Gramps Web from GEDCOM, Gramps XML or other genealogy programs, and how to solve common import problems.

You can bring an existing family tree into Gramps Web by uploading a file exported from another genealogy program, from an online service, or from Gramps Desktop.

Importing has its own page, available to tree owners and administrators. Open it with **Import Family Tree** in the **Data** section of the [Administration settings](https://www.grampsweb.org/administration/settings/) (user icon in the top app bar ▸ Administration). While the tree is still empty, the **Import Family Tree** button of the "Get started" card on the home page, in the family tree, and in the lists leads there as well.

## Which file to use

| Coming from | Export your tree as | File extension |
|---|---|---|
| Another genealogy program or online service | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| A spreadsheet | Gramps CSV | `.csv` |
| An address book | vCard | `.vcf` |

GEDCOM is the common exchange format that almost every genealogy program and online service can export. Look for an "Export" or "Download" option in your program or on the website, and choose GEDCOM if you are offered several formats. The Gramps Wiki page [Import from another genealogy program](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) has notes on specific programs.

If you use Gramps Desktop, choose Gramps XML (`.gramps`) rather than GEDCOM. It carries all Gramps data without loss, and your online and offline trees keep the same identifiers, so they can be [synchronized](https://www.grampsweb.org/administration/sync/). See [Coming from Gramps Desktop](https://www.grampsweb.org/administration/import/#coming-from-gramps-desktop) below.

## Import a family tree file

1. Open the Import page as described above.
2. Under "Import Family Tree", choose your file and click **Import**. The upload progress is shown.
3. The file is read first, and a "Confirm Import" dialog shows how many objects it contains (people, families, events, places, and so on), and the importer's [report](https://www.grampsweb.org/administration/import/#the-import-report) if it has one. Nothing has been added to your tree yet. Check that the counts look plausible, then click **Import** to proceed, or **Cancel** to abort without changing anything. If your tree already contains people, the dialog warns that importing the same data again creates duplicates.
4. The import runs in the background and a progress indicator is shown. Once the data is imported, the search index is updated, which can take a while for a large tree. If the import fails, the reason is shown.
5. If the tree has no home person yet, you are offered to choose one.

When the import has finished, check the result: compare the number of people in the **Statistics** panel on the home page with the number in your old program, and open a family you know well to see that parents, children, dates, and places came across as expected. If the file refers to photos or other media files, add them next, under [Import Media Files](https://www.grampsweb.org/administration/import-media/) on the same page.

:::caution
A regular import is purely additive: it always creates new objects and never updates or deletes existing ones, even for objects that already exist in your tree under the same Gramps ID or handle. Importing the same file twice – or importing a file that overlaps with data already in the tree – will duplicate every matching object rather than merge or skip it.

If you need to bring in changes made elsewhere to a tree that was already imported, use [Restore from Backup](https://www.grampsweb.org/administration/backups/#restore-from-backup) instead, which replaces the tree to match the uploaded file rather than adding to it. This requires a Gramps XML file or a Gramps Web backup.
:::

## The import report

Importers report what they could not import completely, for example GEDCOM lines they didn't understand, references to records missing from the file, or an outdated file format. The report is shown under **Report**, both in the confirmation dialog and after the import. Read it before confirming: it often explains problems you would otherwise only notice later in the tree.

Not every message is a problem – many GEDCOM files contain program-specific data that is reported but kept, see [Program-specific data](https://www.grampsweb.org/administration/import/#program-specific-data). Use the buttons next to the report to copy it or download it as a text file, for example to ask for help in the [forum](https://www.grampsweb.org/help/help/).

## Usage quotas

The server administrator can set limits for your tree (see [Server configuration](https://www.grampsweb.org/install_setup/configuration/)). The top of the **Data** section shows the current usage relative to these limits:

- **People** – the number of person objects in the tree versus the configured maximum (∞ if unlimited)
- **Media storage** – total size of uploaded media files versus the configured storage quota (∞ if unlimited)

An import that would exceed the limit on the number of people is refused as a whole.

## GEDCOM files

Both GEDCOM 5.5.1 and GEDCOM 7 files can be imported. There are a few things to be aware of.

### Character encoding

A GEDCOM 5.5.1 file declares its character encoding in its header. UTF-8, UTF-16, ANSEL, and Windows (ANSI) encodings are supported. If names with accents or other special characters look garbled after the import (for example `MÃ¼ller` instead of `Müller`), the file was probably exported with a different encoding than the one it declares. Export the file again from your old program, choosing UTF-8 if it offers a choice, and [start over](https://www.grampsweb.org/administration/import/#starting-over).

GEDCOM 7 files must always be encoded as UTF-8; other files are rejected with an "Invalid GEDCOM file" error.

### Program-specific data

Many programs add their own extensions to GEDCOM that other programs don't understand. Gramps does not silently drop such data: lines it cannot interpret are collected in a note of the type "GEDCOM import", attached to the person, family, or other object they belong to. Review these notes to see whether anything important didn't come across.

### Media files

A GEDCOM file contains references to media files (such as photos or scanned documents), but not the files themselves. After the import, the media objects exist in your tree, but their files are missing, which is shown under [Media file status](https://www.grampsweb.org/administration/import-media/#media-file-status). To add the files, see [Import media files](https://www.grampsweb.org/administration/import-media/).

## Coming from Gramps Desktop

If you are using Gramps Desktop, there are two steps to prepare your database to make sure everything will run smoothly in the following.

1. Check and repair the database
    - Optional: create a database backup by exporting to Gramps XML
    - Run the [Check and repair database tool](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database). This fixes some internal inconsistencies that could lead to problems in Gramps Web.
2. Convert media paths to relative
    - Use the Gramps Media Manager to [convert all media paths from absolute to relative](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Note that even with relative paths, any media files outside of your Gramps media directory will not work properly when synchronized with Gramps Web.

Then export your tree to Gramps XML (`.gramps`), import it as described above, and [upload your media files](https://www.grampsweb.org/administration/import-media/). To keep working on the same tree on your computer and on the web, use the [Gramps Web Sync addon](https://www.grampsweb.org/administration/sync/).

### Why no support for Gramps XML package?

While Gramps XML (`.gramps`) is the preferred format for importing data, Gramps XML *package* (`.gpkg`) is not supported by Gramps Web. This is because the import and export routines for media files are not suited for use on a web server.

## Common problems

**"Unsupported format".** Only the file extensions listed [above](https://www.grampsweb.org/administration/import/#which-file-to-use) can be imported. If your program or online service gave you a ZIP archive, unpack it and upload the `.ged` file inside.

**Everything appears twice.** The same file was imported twice. Since imports never merge, [start over](https://www.grampsweb.org/administration/import/#starting-over).

**Garbled special characters.** See [Character encoding](https://www.grampsweb.org/administration/import/#character-encoding).

**Photos are missing.** See [Import media files](https://www.grampsweb.org/administration/import-media/).

### Starting over

If an import went wrong, or you want to fix something in your old program and import again, first empty the tree using [Delete all objects](https://www.grampsweb.org/administration/import/#delete-all-objects), then import the corrected file. Note that this also deletes any changes you have made in Gramps Web since the import.

### Delete all objects

:::danger
Deleting objects is **irreversible**. Make a [backup](https://www.grampsweb.org/administration/backups/) before proceeding.
:::

**Delete all objects** is found in the **Danger Zone** section of the [Administration settings](https://www.grampsweb.org/administration/settings/). Clicking **Delete** opens a dialog where you can choose to delete:

- **All objects** – completely clears the tree
- **Specific object types** – for example, only events or only media objects

You will be asked to re-authenticate (log in again) to confirm the action. The deletion runs as a background task and a progress indicator is shown.

:::caution
Deleting only a subset of object types (rather than all objects at once) can take a very long time for large trees, as the server must check and update all relationships between objects.
:::
