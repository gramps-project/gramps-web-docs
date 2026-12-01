---
title: Identifier des personnes sur des photos
description: Comment associer des personnes et d’autres objets à des zones de photos dans Gramps Web, avec détection automatique des visages.
---

Gramps Web permet d’identifier des personnes sur des photographies, comme dans Gramps Desktop, en associant la personne et l’objet multimédia. La détection automatique des visages simplifie cette opération.

Une zone d’une image peut être associée non seulement à une personne, mais également à une famille, un événement, un lieu, une source ou une citation – par exemple un bâtiment sur une photo ou une citation sur une page numérisée. Un objet peut comporter plusieurs zones dans la même image, par exemple sur une page d’album contenant plusieurs photos de la même personne.

## Associer une zone

Pour associer une zone d’une image à un objet, procédez comme suit :

- Ouvrez la vue détaillée de l’objet multimédia, par exemple en cliquant sur « afficher les détails » dans l’aperçu en plein écran.
- Cliquez sur le bouton bleu de modification dans l’angle inférieur droit. Si ce bouton ne s’affiche pas, vous ne disposez pas des autorisations de modification.
- Des cadres à bordure en pointillés correspondant aux visages détectés s’affichent par-dessus l’image. Cliquez sur un cadre pour le sélectionner.
- Pour dessiner vous-même une zone, cliquez plutôt sur le bouton
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M13,17H17V13H19V17H23V19H19V23H17V19H13V17M11,17V19H9V17H11M7,17V19H5V17H7M19,9V11H17V9H19M19,5V7H17V5H19M15,5V7H13V5H15M11,5V7H9V5H11M7,5V7H5V5H7M7,13V15H5V13H7M7,9V11H5V9H7Z" />
</svg>
et faites glisser un rectangle sur l’image. Le dessin fonctionne également sur les écrans tactiles.
- Cliquez sur le bouton « Associer » et sélectionnez une personne, une famille, un événement, un lieu, une source ou une citation existante.

Les zones associées sont affichées avec une bordure continue et une étiquette indiquant le nom de l’objet associé ainsi que l’icône correspondant à son type. Dans la vue plein écran de l’image, cliquer sur une zone associée ouvre l’objet associé.

## Modifier une zone

En mode modification, cliquez sur une zone associée pour la sélectionner. Vous pouvez ensuite :

- la **déplacer** en la faisant glisser ou la **redimensionner** à l’aide de ses quatre poignées d’angle. La modification est enregistrée lorsque vous relâchez le bouton de la souris ou retirez votre doigt.
- l’associer à un **autre objet** à l’aide du bouton « Associer ».
- la **supprimer** à l’aide du bouton
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
</svg>
après confirmation. Cela supprime l’association entre l’objet et l’image, mais pas l’objet lui-même.

Appuyez sur Échap ou cliquez sur le bouton « Effacer la sélection » pour effacer la sélection et quitter le mode de dessin.

Les zones peuvent également être utilisées avec le clavier : appuyez sur Tabulation pour passer de l’une à l’autre et sur Entrée ou Espace pour en sélectionner une en mode modification, ou pour ouvrir l’objet associé dans la vue plein écran.
