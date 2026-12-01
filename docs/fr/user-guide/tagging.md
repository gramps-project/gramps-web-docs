---
title: Identifier des personnes sur les photos
---

Gramps Web permet de taguer des personnes sur des photographies, de manière similaire à Gramps Desktop, en liant la personne et l'objet média. Cela est simplifié par la détection automatique des visages.

Une région d'une image peut être liée non seulement à une personne, mais aussi à une famille, un événement, un lieu, une source ou une citation – par exemple, un bâtiment sur une photo, ou une citation sur une page numérisée. Un objet peut avoir plusieurs régions dans la même image, par exemple sur une page d'album avec plus d'une photo de la même personne.

## Lier une région

Pour lier une région d'une image à un objet, suivez ces étapes :

- Ouvrez la vue détaillée de l'objet média, par exemple en cliquant sur "afficher les détails" dans l'aperçu plein écran.
- Cliquez sur le bouton bleu d'édition dans le coin inférieur droit. Si vous ne voyez pas ce bouton, votre utilisateur n'a pas les permissions d'édition.
- Superposé à l'image, vous verrez des cases avec des bordures en pointillés correspondant aux visages détectés. Cliquez sur une case pour la sélectionner.
- Pour dessiner une région vous-même, cliquez sur le
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M13,17H17V13H19V17H23V19H19V23H17V19H13V17M11,17V19H9V17H11M7,17V19H5V17H7M19,9V11H17V9H19M19,5V7H17V5H19M15,5V7H13V5H15M11,5V7H9V5H11M7,5V7H5V5H7M7,13V15H5V13H7M7,9V11H5V9H7Z" />
</svg>
bouton et faites glisser un rectangle sur l'image. Le dessin fonctionne également sur les écrans tactiles.
- Cliquez sur le bouton "Lier" et sélectionnez une personne, une famille, un événement, un lieu, une source ou une citation existante.

Les régions liées sont affichées avec une bordure solide et une étiquette avec le nom de l'objet lié et l'icône de son type. Dans la vue plein écran de l'image, cliquer sur une région liée ouvre l'objet lié.

## Éditer une région

En mode édition, cliquez sur une région liée pour la sélectionner. Ensuite, vous pouvez :

- **déplacer** la région en la faisant glisser, ou **redimensionner** la région avec ses quatre poignées d'angle. Le changement est enregistré lorsque vous relâchez le bouton de la souris ou retirez votre doigt.
- la lier à un **autre objet** avec le bouton "Lier".
- **supprimer** la région avec le
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
</svg>
bouton, après confirmation. Cela supprime le lien entre l'objet et l'image, mais pas l'objet lui-même.

Appuyez sur Échap, ou cliquez sur le bouton "Effacer la sélection" pour effacer la sélection et quitter le mode de dessin.

Les régions peuvent également être utilisées avec le clavier : appuyez sur Tab pour naviguer entre elles et sur Entrée ou Espace pour en sélectionner une en mode édition, ou pour ouvrir l'objet lié dans la vue plein écran.
