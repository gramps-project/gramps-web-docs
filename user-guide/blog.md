# Use the built-in blog

URL: https://www.grampsweb.org/user-guide/blog/

> How to write and publish stories about your family history with the built-in blog of Gramps Web.

The blog is meant for presenting stories about your family history research.

In the Gramps database, blog posts are represented as sources with a note attached, containing the blog's text, and optionally, media files for the images of the blog post. Gramps Web treats every source with a tag `Blog` as blog article.

## Add a blog post

The quickest way to write a post is the dedicated **New Blog Post** form in Gramps Web. Open it either from the blue **+** button on the Blog page, or from the **Add** menu (plus icon) in the top app bar by choosing **Blog Post**.

The form has fields for:

- **Title** – the title of the post (required)
- **Author** – who wrote it
- **Date** – the date of the post, which determines its position in the blog. Editing a post later doesn't change it.
- **Content** – a rich-text editor for the post itself
- **Media** – one or more media objects. The first one becomes the preview picture shown above the text; all of them appear as a gallery below it.
- **Tags** and a **private** switch, as for any other object

Saving the form creates the underlying source, note, and `Blog` tag for you, as described [below](https://www.grampsweb.org/user-guide/blog/#relation-between-blog-and-sources).

To edit or delete a post, open it in edit mode. Deleting a post deletes its source, but keeps the note with its text.

### Adding a post manually

You can also create a post by building the underlying objects yourself. This is the only way to do it in Gramps Desktop ([synchronized](https://www.grampsweb.org/administration/sync/) with Gramps Web), and the steps are the same in both applications:

- Add a new source. The title of the source will be the title of your blog post, the author of the source will be the author of the post.
- Optionally, associate the source with a repository corresponding to your Gramps Web blog
- Add a new note to the source. Write your blog post and copy the text into the note.
- Optionally, add one or more media files to your source. The first media file will be taken as the post preview picture shown above the text. All media files will be shown below the text as a gallery.
- Add the label `Blog` to the source (create it if it doesn't exist)
- Optionally, add an attribute `Date` to the source with the date of the post, such as `2026-12-24`. Without it, the date of the last change to the source is used.

## Relation between blog and sources

Since blog posts are just sources, all blog articles also appear on the list of sources and show up as sources in searches. In the source view, there is a button "show in blog" that will take you to the blog view for that blog post. The URL of the blog post also contains the Gramps ID of the corresponding source, so an article at `yourdomain.com/blog/S0123` corresponds to the source at `yourdomain.com/source/S0123`.

At the bottom of every blog post, there is a button "details" that will take you to the source view.
