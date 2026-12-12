---
title: Ajouter des fichiers multimédias
description: Comment ajouter des photos, des documents et d’autres fichiers multimédias à Gramps Web et les associer à des personnes et à d’autres objets, notamment grâce à la reconnaissance de texte (OCR).
---

Il existe deux façons d’ajouter un nouveau fichier multimédia (une image, un fichier audio, une vidéo ou tout autre fichier), et les fichiers multimédias existants peuvent être associés à de nouveaux objets lors de leur création :

## Ajouter un nouveau fichier multimédia autonome

Pour ajouter un fichier multimédia autonome, cliquez sur l’icône + dans la barre d’application supérieure et sélectionnez « Objet multimédia ».

Cliquez sur « sélectionner un fichier » pour sélectionner un fichier sur votre ordinateur. Sur un appareil mobile, cliquer sur ce bouton vous donnera la possibilité de prendre directement une photo avec l’appareil photo de votre appareil.

Facultativement,

- saisissez une description du fichier multimédia sous « titre »
- saisissez une date
- définissez le fichier multimédia comme privé (il ne sera alors visible que par les utilisateurs disposant d’une autorisation suffisante)

Cliquez sur « ajouter » pour téléverser le fichier et créer l’objet multimédia.

## Ajouter un nouveau fichier multimédia et l’associer à un autre objet

Les types d’objets suivants dans Gramps peuvent avoir des objets multimédias associés : personnes, familles, événements, lieux, sources et citations.

Dans la vue détaillée de n’importe quel objet, cliquez sur le bouton bleu de modification en bas à droite (si vous ne le voyez pas, votre utilisateur ne dispose pas des autorisations de modification). Cliquez sur l’onglet « galerie », puis sur le bouton bleu +.

Une boîte de dialogue s’ouvrira et proposera les mêmes champs que ceux décrits dans la section précédente. Cliquez sur « enregistrer » pour téléverser le fichier, ajouter un nouvel objet multimédia et l’associer à l’objet affiché.

Les formulaires des nouveaux objets du menu + de la barre d’application supérieure peuvent également téléverser un nouveau fichier multimédia. Les contributeurs, qui peuvent ajouter des objets mais pas les modifier, ne peuvent y sélectionner que des fichiers multimédias existants.

## Photos de profil

La première image de la galerie d’une personne est utilisée comme photo de profil. En mode modification, elle est signalée par un badge « Photo de profil ». Pour utiliser une autre image, déplacez-la en première position à l’aide des boutons fléchés sur les miniatures de la galerie, ou faites-la glisser jusque-là : avec la souris, appuyez sur la miniature et déplacez-la ; sur un écran tactile, appuyez longuement dessus jusqu’à ce qu’elle soit saisie.
Si une personne ne possède encore aucun fichier multimédia, le mode modification affiche à la place un espace réservé **Ajouter une photo de profil**. Cliquez dessus pour téléverser un nouveau fichier multimédia ou en sélectionner un existant.

## Associer des fichiers multimédias existants lors de la création d’un objet

Lorsque vous créez une nouvelle personne, une famille, un événement, un lieu, une source ou une citation, le formulaire comporte une section « Multimédia ». Vous pouvez y sélectionner un ou plusieurs objets multimédias existants, qui seront associés au nouvel objet lors de son enregistrement.

Lorsque vous créez une personne avec ses événements de naissance et de décès, les objets multimédias sélectionnés sont associés uniquement à la personne, et non aux événements.

## Parcourir les fichiers multimédias

La vue des fichiers multimédias affiche les objets multimédias sous forme de galerie de miniatures ou de liste ; votre choix est mémorisé dans votre navigateur. Comme les autres [vues en liste](../lists/), elle peut être triée (notamment par date), filtrée et utilisée pour sélectionner et supprimer plusieurs fichiers multimédias à la fois.

Cliquer sur une vignette dans la galerie ouvre le fichier multimédia dans la visionneuse. Utilisez les touches fléchées, faites glisser votre doigt ou cliquez sur les boutons fléchés pour parcourir les résultats filtrés et triés, y compris sur plusieurs pages. Le bouton **Détails** de la visionneuse ouvre la page de l’objet multimédia. Cliquer sur une ligne dans l’affichage en liste ouvre directement la page de l’objet multimédia.

Les vidéos sont affichées avec une miniature et un bouton de lecture. Les fichiers audio et vidéo peuvent être lus sur la page de l’objet multimédia, dans la visionneuse, dans les [articles de blog](../blog/) et lorsqu’ils sont intégrés à des notes.

## Reconnaissance de texte (OCR)

Si l’administrateur du serveur a activé la prise en charge de l’OCR, un bouton « Reconnaissance de texte » apparaît sous l’image dans la vue détaillée d’un objet multimédia.

Cliquez sur « Reconnaissance de texte », choisissez la langue du texte affiché dans l’image, puis cliquez sur « Exécuter ». L’image est traitée avec [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) et le texte reconnu est affiché dessous.

Si votre utilisateur dispose des autorisations de modification, cliquez sur « Enregistrer comme note » pour créer une nouvelle note (de type « Transcription ») contenant le texte reconnu et l’associer à l’objet multimédia.

:::tip
La précision de l’OCR dépend fortement de la qualité de l’image et de la langue sélectionnée. Si le résultat semble incorrect, essayez une autre langue — par exemple, les documents historiques allemands nécessitent souvent la variante Fraktur plutôt que l’allemand standard.
:::
