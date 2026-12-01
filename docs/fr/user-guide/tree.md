---
title: Arbre généalogique
description: 'Comment afficher et parcourir les graphiques interactifs de l’arbre généalogique de Gramps Web : arbre des ancêtres, arbre des descendants, graphique en sablier, graphique des relations et arbre circulaire.'
---

La page Arbre généalogique est accessible depuis la barre latérale et affiche des graphiques interactifs centrés sur une personne sélectionnée. Cinq types de graphiques sont disponibles via les onglets en haut de la page.

## Sélection de la personne de départ

Tous les graphiques commencent par la personne actuellement sélectionnée dans l’arbre (affichée dans la barre d’outils). La personne actuellement au centre est mise en évidence par une ombre portée. Utilisez le bouton **Personne de référence** pour revenir à votre personne de référence, ou le bouton **Retour** pour revenir à la personne consultée précédemment. Cliquer sur la fiche d’une personne dans un graphique recentre le graphique sur cette personne.

Si aucune personne de référence n’a été définie, la page propose un bouton **Définir comme personne de référence** permettant d’en rechercher et d’en sélectionner une directement. Si l’arbre ne contient encore aucune personne, les utilisateurs ayant le rôle Éditeur ou un rôle supérieur voient à la place un bouton **Nouvelle personne** : la première personne créée dans un arbre vide devient automatiquement votre personne de référence, et le graphique s’affiche immédiatement.

## Types de graphiques

### Arbre des ancêtres

Un arbre généalogique affichant les ancêtres de la personne sélectionnée. Les parents apparaissent à gauche (ou à droite, selon la disposition), les grands-parents plus loin, et ainsi de suite.

### Arbre des descendants

Affiche les descendants de la personne sélectionnée : enfants, petits-enfants, et ainsi de suite.

### Graphique en sablier

Combine les ancêtres au-dessus et les descendants au-dessous de la personne sélectionnée dans une seule vue.

### Graphique des relations

Affiche le chemin de relation entre deux personnes. La personne sélectionnée constitue l’une des extrémités ; cliquez sur une autre personne du graphique pour définir la seconde extrémité et afficher le chemin de relation le plus court entre elles.

Chaque couple est relié par un petit nœud familial situé entre les deux partenaires. Survolez-le, cliquez dessus ou appuyez dessus pour voir les détails de la famille, tels que la date et le lieu du mariage ainsi que les enfants, sans quitter le graphique. Le bouton **Ouvrir** de l’aperçu mène à la page de la famille. Le nœud d’un couple non marié est entouré d’une bordure en pointillés.

:::note
La même personne peut apparaître plusieurs fois dans le graphique, par exemple lorsqu’une personne a été mariée plusieurs fois et apparaît dans plusieurs unités familiales le long du chemin. C’est intentionnel, et non un bogue.
:::

### Arbre circulaire

Un arbre généalogique circulaire. Les ancêtres rayonnent vers l’extérieur à partir de la personne sélectionnée au centre.

Le bouton **Couleur** de la barre d’outils colore les segments selon une propriété de chaque personne : le nombre d’événements ou de notes, l’année de naissance, l’année de décès, l’âge, le nom de famille, la religion ou la fréquence d’apparition d’un ancêtre (la fréquence à laquelle une personne apparaît dans le graphique). La coloration par nom de famille utilise le nom de famille de la naissance de la personne, ou celui de son nom principal si aucun nom de naissance n’est défini. Pour supprimer la coloration, effacez la puce affichant la couleur choisie.

## Accéder aux proches et développer les branches

Dans l’Arbre des ancêtres et l’Arbre circulaire, la personne sélectionnée dispose d’un bouton en forme de chevron qui ouvre un menu contenant ses enfants. Dans l’Arbre des descendants, il ouvre à la place un menu contenant ses parents. Choisir une personne dans le menu recentre le graphique sur cette personne.

Dans l’Arbre des ancêtres, l’Arbre des descendants et le Graphique en sablier, les personnes situées à la limite du graphique dont les parents ou les enfants ne sont pas affichés disposent d’un chevron du côté où leur branche se poursuit. Cliquer dessus ajoute une génération supplémentaire à cette branche, tandis que la personne sélectionnée reste la même. Ainsi, vous pouvez par exemple consulter tous les grands-parents, puis suivre une seule lignée plus loin dans le passé. Les branches développées sont réinitialisées lorsque vous sélectionnez une autre personne ou passez à un autre graphique.

## Commandes de navigation

Tous les types de graphiques partagent une barre d’outils avec les boutons suivants :

- **Personne de référence** – revenir à votre personne de référence
- **Retour** – revenir à la personne précédemment centrée
- **Détails de la personne** – ouvrir la page de profil complète de la personne actuellement centrée
- **Préférences** – ouvrir une boîte de dialogue permettant d’ajuster les options d’affichage propres au graphique (voir ci-dessous)

Tous les graphiques prennent en charge le **déplacement** (cliquer et faire glisser) et le **zoom** (molette de la souris ou pincement).

## Préférences des graphiques

La boîte de dialogue **Préférences** (icône en forme d’engrenage dans la barre d’outils) vous permet d’ajuster les options suivantes, selon le type de graphique :

- **Nombre maximal de générations d’ancêtres** – nombre de générations d’ancêtres à afficher
- **Nombre maximal de générations de descendants** – nombre de générations de descendants à afficher
- **Degré maximal de séparation** – pour le Graphique des relations, longueur maximale du chemin à rechercher. Des valeurs élevées peuvent ralentir le chargement du graphique dans les grands arbres.
- **Nombre maximal d’images affichées** – limite le nombre de photos de profil affichées dans le graphique afin d’améliorer les performances
- **Format d’affichage des noms** – contrôle la manière dont les noms sont affichés sur les fiches des personnes

Cliquez sur **Réinitialiser** pour restaurer les valeurs par défaut, ou sur **Fermer** pour appliquer vos modifications.

Les paramètres de préférences des graphiques sont stockés dans le stockage local du navigateur ; ils sont donc conservés d’une session à l’autre sur le même appareil.

## Type de graphique par défaut

Le type de graphique affiché lorsque vous ouvrez la page Arbre généalogique pour la première fois peut être configuré dans les [Paramètres utilisateur](../settings/). Le type par défaut que vous avez choisi s’applique sur tous vos appareils.

## Modifier l’arbre

Les utilisateurs ayant le rôle Éditeur ou un rôle supérieur peuvent ajouter et relier des personnes directement depuis l’Arbre des ancêtres. Consultez [Modifier l’arbre généalogique](../tree-edit/) pour plus de détails.
