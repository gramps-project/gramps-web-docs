# Tag people in photos

URL: https://www.grampsweb.org/user-guide/tagging/

> How to link people and other objects to regions of photos in Gramps Web, with automatic face detection.

Gramps Web allows tagging people in photographs, similar to Gramps Desktop, linking the person and the media object. This is simplified by automated face detection.

A region of an image can be linked not only to a person, but also to a family, event, place, source or citation – for example a building in a photo, or a citation on a scanned page. An object can have several regions in the same image, for instance on an album page with more than one photo of the same person.

## Linking a region

To link a region of an image to an object, follow these steps:

- Open the detail view of the media object, e.g. by clicking on "show details" in the full-screen preview.
- Click the blue edit button in the bottom-right corner. If you do not see this button, your user does not have edit permissions.
- Overlayed on the image, you will see boxes with dashed border corresponding to detected faces. Click on a box to select it.
- To draw a region yourself instead, click the
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M13,17H17V13H19V17H23V19H19V23H17V19H13V17M11,17V19H9V17H11M7,17V19H5V17H7M19,9V11H17V9H19M19,5V7H17V5H19M15,5V7H13V5H15M11,5V7H9V5H11M7,5V7H5V5H7M7,13V15H5V13H7M7,9V11H5V9H7Z" />
</svg>
button and drag a rectangle over the image. Drawing also works on touch screens.
- Click the "Link" button and select an existing person, family, event, place, source or citation.

Linked regions are shown with a solid border and a label with the name of the linked object and the icon of its type. In the full-screen view of the image, clicking a linked region opens the linked object.

## Editing a region

In edit mode, click a linked region to select it. Then you can:

- **move** it by dragging it, or **resize** it with its four corner handles. The change is saved when you release the mouse button or lift your finger.
- link it to a **different object** with the "Link" button.
- **delete** it with the
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
</svg>
button, after confirming. This removes the link between the object and the image, but not the object itself.

Press Escape, or click the "Clear selection" button, to clear the selection and leave draw mode.

Regions can also be used with the keyboard: press Tab to move between them and Enter or Space to select one in edit mode, or to open the linked object in the full-screen view.
