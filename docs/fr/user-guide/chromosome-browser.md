---
title: Navigateur de chromosomes
description: Comment afficher les segments d’ADN qu’une personne partage avec ses correspondants dans le navigateur de chromosomes de Gramps Web.
---

Le navigateur de chromosomes est un outil permettant de visualiser les correspondances ADN d’une personne. Il affiche les segments d’ADN partagés avec d’autres personnes de l’arbre sous forme de barres colorées sur les chromosomes.

Vous le trouverez dans l’onglet &ldquo;Navigateur de chromosomes&rdquo; de la vue ADN.

Pour chaque chromosome, la barre supérieure (bleu clair) représente la copie héritée du père, tandis que la barre inférieure (rouge clair) représente celle héritée de la mère. Les segments partagés sont affichés sous forme de barres colorées par-dessus ces dernières. Les segments dont le côté (paternel ou maternel) n’est pas connu sont affichés sur une piste distincte entre les deux. Lorsque les segments de plusieurs correspondants se chevauchent, ils sont dessinés sur des voies distinctes et plus fines, afin que chaque segment reste visible.

Si vous cliquez sur le nom d’un correspondant dans la légende, seuls les segments partagés de cette personne sont affichés.

## Regroupement par ancêtres communs

Au-dessus de la légende, vous pouvez choisir de colorer les segments par **Correspondants** ou par **Ancêtres communs**. Avec l’option « Ancêtres communs », les correspondants qui descendent des mêmes ancêtres communs les plus récents que la personne sélectionnée partagent une couleur et une ligne dans la légende. Cela permet de voir d’un coup d’œil quelles parties des chromosomes ont été héritées de quel couple d’ancêtres : un segment d’un autre correspondant qui chevauche ceux d’un groupe du même côté provient probablement des mêmes ancêtres, ce qui aide à situer un nouveau correspondant inconnu.

Les groupes sont classés en commençant par la relation la plus proche. Les correspondants sans ancêtres communs connus sont regroupés sous « Inconnu ». Un correspondant lié par plusieurs branches est regroupé selon la relation la plus proche.

## Enregistrement du graphique

Pour enregistrer le graphique, cliquez sur le bouton de téléchargement à côté du sélecteur de personne. Un fichier SVG avec un arrière-plan blanc et la légende est téléchargé, y compris le nombre total de centimorgans partagés de chaque correspondant. Si un correspondant ou un groupe est sélectionné dans la légende, seul celui-ci est inclus.
