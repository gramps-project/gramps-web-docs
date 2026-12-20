---
title: Arbre généalogique
description: 'Comment afficher et parcourir les graphiques interactifs de l’arbre généalogique de Gramps Web : arbre des ancêtres, arbre des descendants, graphique en sablier, graphique des relations, graphique en éventail et durées de vie.'
---

La page Arbre généalogique est accessible depuis la barre latérale et affiche des graphiques interactifs centrés sur une personne sélectionnée. Six types de graphiques sont disponibles via des onglets en haut de la page.

## Sélection de la personne de départ

Tous les graphiques commencent par la personne actuellement sélectionnée dans l’arbre (affichée dans la barre d’outils). La personne actuellement au centre est mise en évidence par une ombre portée. Utilisez le bouton **Personne d’accueil** pour revenir à votre personne d’accueil, ou le bouton **Retour** pour revenir à la personne précédemment consultée. Cliquer sur la fiche d’une personne dans un graphique recentre le graphique sur cette personne.

Si aucune personne d’accueil n’a été définie, la page propose un bouton **Définir comme personne d’accueil** pour en rechercher et en sélectionner une directement. Si l’arbre ne contient encore aucune personne, les utilisateurs ayant le rôle Éditeur ou un rôle supérieur voient à la place un bouton **Nouvelle personne** – la première personne créée dans un arbre vide devient automatiquement votre personne d’accueil, de sorte que le graphique s’affiche immédiatement.

## Types de graphiques

### Arbre des ancêtres

Un arbre généalogique présentant les ancêtres de la personne sélectionnée. Les parents apparaissent à gauche (ou à droite, selon la disposition), les grands-parents plus à l’extérieur, et ainsi de suite.

### Arbre des descendants

Affiche les descendants de la personne sélectionnée – enfants, petits-enfants, et ainsi de suite.

### Graphique en sablier

Combine les ancêtres au-dessus et les descendants au-dessous de la personne sélectionnée dans une seule vue.

### Graphique des relations

Affiche la personne sélectionnée avec ses proches dans toutes les directions, jusqu’au **Degré maximal de séparation** défini dans les [préférences](#chart-preferences).

Pour voir comment deux personnes sont apparentées, choisissez la seconde personne à l’aide du bouton **Connexion à une autre personne** dans la barre d’outils. Le graphique affiche alors uniquement les personnes situées sur les chaînes de liens familiaux les plus courtes entre les deux, y compris les liens par mariage. **Parents biologiques uniquement** limite les résultats aux liens par naissance, excluant également les relations adoptives, par alliance et d’accueil. Sur la page d’une personne, le lien vers le graphique des relations avec votre personne d’accueil permet d’y accéder. Les deux fonctionnalités nécessitent Gramps Web API 3.27 ou une version ultérieure.

Chaque couple est relié par un petit nœud familial entre les deux partenaires. Survolez-le, cliquez dessus ou touchez-le pour afficher les détails de la famille – comme la date et le lieu du mariage et les enfants – sans quitter le graphique. Le bouton **Ouvrir** dans l’aperçu mène à la page de la famille. Le nœud d’un couple non marié possède un contour en pointillés.

:::note
La même personne peut apparaître plusieurs fois dans le graphique – par exemple lorsqu’une personne a été mariée plusieurs fois et apparaît dans plusieurs unités familiales. C’est intentionnel, ce n’est pas un bogue.
:::

### Graphique en éventail

Un arbre généalogique circulaire. Les ancêtres rayonnent vers l’extérieur à partir de la personne sélectionnée au centre.

Pour afficher également le partenaire et les enfants de la personne, définissez **Type de graphique en éventail** sur **Graphique en éventail bidirectionnel** dans les [préférences](#chart-preferences). Si la personne a plusieurs familles ou davantage d’enfants que la place disponible, un onglet situé à côté du partenaire ou des enfants ouvre un menu de sélection.

Le bouton **Couleur** dans la barre d’outils colore les segments selon une propriété de chaque personne : le nombre d’événements ou de notes, l’année de naissance, l’année de décès, l’âge, le nom de famille, la religion ou la fréquence d’apparition des ancêtres (la fréquence à laquelle une personne apparaît dans le graphique). La coloration par nom de famille utilise le nom de famille du nom de naissance de la personne ou, en l’absence de nom de naissance, celui du nom principal. Pour supprimer la coloration, effacez la pastille qui affiche la couleur choisie.

### Durées de vie

Affiche les vies de la personne sélectionnée, de ses ancêtres et de ses enfants sous forme de barres sur un axe temporel commun, afin de voir qui était en vie au même moment.

- Une barre s’estompe lorsqu’une date est incertaine ou manquante, et `~` indique un âge calculé à partir d’une telle date.
- Une personne née il y a plus de 100 ans est considérée comme décédée même si aucun décès n’est enregistré.
- La molette fait défiler les personnes. Pour zoomer sur l’axe temporel, maintenez Ctrl (ou Cmd) en faisant défiler, ou utilisez les boutons de zoom.

## Accéder aux proches et développer les branches

Dans l’Arbre des ancêtres et le Graphique en éventail, la personne sélectionnée dispose d’un bouton en forme de chevron qui ouvre un menu contenant ses enfants. Dans l’Arbre des descendants, ce bouton ouvre à la place un menu contenant ses parents. Choisir une personne dans le menu centre le graphique sur celle-ci.

Dans l’Arbre des ancêtres, l’Arbre des descendants et le Graphique en sablier, les personnes situées au bord du graphique dont les parents ou les enfants ne sont pas affichés disposent d’un chevron du côté où leur branche se poursuit. Cliquer dessus ajoute une génération à cette branche, tandis que la personne sélectionnée reste la même. Vous pouvez ainsi, par exemple, afficher tous les grands-parents, puis suivre une seule branche plus loin. Les branches développées sont réinitialisées lorsque vous sélectionnez une autre personne ou passez à un autre graphique.

## Commandes de navigation

Tous les types de graphiques partagent une barre d’outils contenant les boutons suivants :

- **Personne d’accueil** – revenir à votre personne d’accueil
- **Retour** – revenir à la personne précédemment centrée
- **Détails de la personne** – ouvrir la page de profil complète de la personne actuellement centrée
- **Préférences** – ouvrir une boîte de dialogue permettant d’ajuster les options d’affichage propres au graphique (voir ci-dessous)

Tous les graphiques prennent en charge le **déplacement** (cliquer et faire glisser) et, à l’exception des [Durées de vie](#lifespans), le **zoom** avec la molette ou par pincement.

## Préférences des graphiques

La boîte de dialogue **Préférences** (icône d’engrenage dans la barre d’outils) vous permet d’ajuster les options suivantes, selon le type de graphique :

- **Nombre maximal de générations d’ancêtres** – nombre de générations d’ancêtres à afficher
- **Nombre maximal de générations de descendants** – nombre de générations de descendants à afficher
- **Degré maximal de séparation** – pour le Graphique des relations, nombre de liens familiaux séparant les personnes affichées de la personne sélectionnée. Des valeurs élevées peuvent ralentir le chargement du graphique dans les grands arbres.
- **Nombre maximal d’images affichées** – limite le nombre de photos de profil affichées dans le graphique pour améliorer les performances
- **Format d’affichage des noms** – contrôle la manière dont les noms sont affichés sur les fiches des personnes

Cliquez sur **Réinitialiser** pour restaurer les valeurs par défaut, ou sur **Fermer** pour appliquer vos modifications.

Les paramètres des préférences des graphiques sont enregistrés dans le stockage local du navigateur et sont donc conservés d’une session à l’autre sur le même appareil.

## Type de graphique par défaut

Le type de graphique affiché lors de la première ouverture de la page Arbre généalogique peut être configuré dans les [Paramètres utilisateur](../settings/). Le type par défaut que vous avez choisi s’applique sur tous vos appareils.

## Modifier l’arbre

Les utilisateurs ayant le rôle Éditeur ou un rôle supérieur peuvent ajouter et relier des personnes directement depuis l’Arbre des ancêtres. Consultez [Modifier l’arbre généalogique](../tree-edit/) pour plus de détails.
