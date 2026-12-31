---
title: Arbre généalogique
description: 'Comment afficher et parcourir les graphiques interactifs de l’arbre généalogique de Gramps Web : arbre des ancêtres, arbre des descendants, graphique en sablier, graphique des relations, graphique en éventail et durées de vie.'
---

La page Arbre généalogique est accessible depuis la barre latérale et affiche des graphiques interactifs centrés sur une personne sélectionnée. Six types de graphiques sont disponibles via les onglets en haut de la page.

## Sélection de la personne de départ

Tous les graphiques commencent par la personne actuellement sélectionnée dans l’arbre (affichée dans la barre d’outils). La personne actuellement au centre est mise en évidence par une ombre portée. Utilisez le bouton **Personne d’accueil** pour revenir à votre personne d’accueil, ou le bouton **Retour** pour revenir à la personne consultée précédemment. Cliquez sur la fiche d’une personne dans un graphique pour recentrer le graphique sur cette personne.

Si aucune personne d’accueil n’a été définie, la page propose un bouton **Définir comme personne d’accueil** permettant d’en rechercher et d’en sélectionner une directement. Si l’arbre ne contient encore aucune personne, les utilisateurs ayant le rôle Éditeur ou un rôle supérieur voient à la place un bouton **Nouvelle personne** – la première personne créée dans un arbre vide devient automatiquement votre personne d’accueil, afin que le graphique s’affiche immédiatement.

## Types de graphiques

### Arbre des ancêtres

Un arbre généalogique présentant les ancêtres de la personne sélectionnée. Les parents apparaissent à gauche (ou à droite, selon la disposition), les grands-parents plus à l’extérieur, et ainsi de suite.

### Arbre des descendants

Affiche les descendants de la personne sélectionnée – enfants, petits-enfants, etc.

### Graphique en sablier

Combine les ancêtres au-dessus et les descendants au-dessous de la personne sélectionnée dans une seule vue.

### Graphique des relations

Affiche la personne sélectionnée avec ses proches dans toutes les directions, jusqu’au **Degré maximal de séparation** défini dans les [préférences](#chart-preferences).

Pour voir le lien de parenté entre deux personnes, choisissez la seconde personne avec le bouton **Relation avec une autre personne** dans la barre d’outils. Le graphique n’affiche alors que les personnes situées sur les chaînes de liens familiaux les plus courtes entre les deux, y compris les liens par mariage. **Parents par le sang uniquement** limite les liens à ceux établis par la naissance, de sorte que les relations adoptives, par alliance et d’accueil sont également exclues. Sur la page d’une personne, le lien vers la relation avec votre personne d’accueil renvoie à ce graphique. Les deux fonctionnalités nécessitent Gramps Web API 3.27 ou une version ultérieure.

Chaque couple est relié par un petit nœud familial entre les deux partenaires. Survolez-le, cliquez dessus ou touchez-le pour afficher les détails de la famille – comme la date et le lieu du mariage ainsi que les enfants – sans quitter le graphique. Le bouton **Ouvrir** dans l’aperçu mène à la page de la famille. Le nœud d’un couple non marié possède un contour en tirets.

:::note
Une même personne peut apparaître plusieurs fois dans le graphique – par exemple lorsqu’une personne a été mariée plusieurs fois et apparaît dans plusieurs unités familiales. C’est intentionnel, et non un bogue.
:::

### Graphique en éventail

Un arbre généalogique circulaire. Les ancêtres rayonnent vers l’extérieur à partir de la personne sélectionnée au centre.

Pour afficher également le partenaire et les enfants de la personne, définissez **Type de graphique en éventail** sur **Graphique en éventail bidirectionnel** dans les [préférences](#chart-preferences). Si la personne appartient à plusieurs familles ou a plus d’enfants que ne peut en contenir le graphique, un onglet situé à côté du partenaire ou des enfants ouvre un menu permettant d’effectuer une sélection.

Le bouton **Couleur** dans la barre d’outils colore les segments selon une propriété de chaque personne : le nombre d’événements ou de notes, l’année de naissance, l’année de décès, l’âge, le nom de famille, la religion ou la fréquence d’apparition des ancêtres (la fréquence à laquelle une personne apparaît dans le graphique). La coloration par nom de famille utilise le nom de famille de naissance ou, s’il n’existe pas de nom de naissance, celui du nom principal. Pour supprimer la coloration, effacez la pastille indiquant la couleur choisie.

### Durées de vie

Affiche les vies de la personne sélectionnée, de ses ancêtres et de ses enfants sous forme de barres sur un axe temporel commun, afin que vous puissiez voir qui était en vie au même moment.

- Une barre s’estompe lorsqu’une date est incertaine ou manquante, et `~` indique un âge calculé à partir d’une telle date.
- Une personne née il y a plus de 100 ans est considérée comme décédée même si aucun décès n’est enregistré.
- La molette de défilement permet de parcourir les personnes. Pour zoomer sur l’axe temporel, maintenez la touche Ctrl (ou Cmd) enfoncée pendant le défilement, ou utilisez les boutons de zoom.

## Accéder aux proches et développer les branches

Dans l’Arbre des ancêtres et le Graphique en éventail, la personne sélectionnée possède un bouton en forme de chevron qui ouvre un menu contenant ses enfants. Dans l’Arbre des descendants, il ouvre à la place un menu contenant ses parents. Sélectionner une personne dans le menu centre le graphique sur cette personne.

Dans l’Arbre des ancêtres, l’Arbre des descendants et le Graphique en sablier, les personnes situées au bord du graphique dont les parents ou les enfants ne sont pas affichés possèdent un chevron du côté où leur branche se poursuit. Cliquez dessus pour ajouter une génération à cette branche, tandis que la personne sélectionnée reste la même. Vous pouvez ainsi, par exemple, consulter tous les grands-parents, puis suivre une seule lignée plus loin dans le passé. Les branches développées sont réinitialisées lorsque vous sélectionnez une autre personne ou passez à un autre graphique.

## Contrôles de navigation

Tous les types de graphiques partagent une barre d’outils avec les boutons suivants :

- **Personne d’accueil** – revenir à votre personne d’accueil
- **Retour** – revenir à la personne précédemment centrée
- **Détails de la personne** – ouvrir la page de profil complète de la personne actuellement au centre
- **Préférences** – ouvrir une boîte de dialogue pour ajuster les options d’affichage propres au graphique (voir ci-dessous)

Tous les graphiques prennent en charge le **déplacement** (cliquer et faire glisser) et, à l’exception des [Durées de vie](#lifespans), le **zoom** avec la molette de défilement ou en pinçant.

## Préférences des graphiques

La boîte de dialogue **Préférences** (icône d’engrenage dans la barre d’outils) vous permet d’ajuster les options suivantes, selon le type de graphique :

- **Nombre maximal de générations d’ancêtres** – nombre de générations d’ancêtres à afficher
- **Nombre maximal de générations de descendants** – nombre de générations de descendants à afficher
- **Degré maximal de séparation** – pour le Graphique des relations, nombre de liens familiaux séparant les personnes affichées de la personne sélectionnée. Des valeurs élevées peuvent ralentir le chargement du graphique dans les grands arbres.
- **Nombre maximal d’images affichées** – limite le nombre de photos de profil affichées dans le graphique afin d’améliorer les performances
- **Format d’affichage des noms** – contrôle la manière dont les noms sont affichés sur les fiches des personnes

Cliquez sur **Réinitialiser** pour restaurer les valeurs par défaut, ou sur **Fermer** pour appliquer vos modifications.

Les paramètres des préférences des graphiques sont stockés dans le stockage local du navigateur ; ils sont donc conservés entre les sessions sur le même appareil.

## Type de graphique par défaut

Le type de graphique affiché lors de la première ouverture de la page Arbre généalogique peut être configuré dans les [Paramètres utilisateur](../settings/). Il est stocké dans votre navigateur ; vous devez donc le sélectionner à nouveau sur les autres appareils.

## Modification de l’arbre

Les utilisateurs ayant le rôle Éditeur ou un rôle supérieur peuvent ajouter et relier directement des personnes dans l’Arbre des ancêtres, l’Arbre des descendants, le Graphique en sablier et le Graphique des relations. Consultez [Modifier l’arbre généalogique](../tree-edit/) pour plus de détails.
