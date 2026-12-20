---
title: 'Gramps Web 26.12.1 : nouveaux graphiques d’arbre généalogique, tableau de tâches et carte thermique'
date: 2026-12-20
author: David Straub
description: Gramps Web 26.12.1 ajoute un graphique des durées de vie, un graphique en éventail bidirectionnel, un graphique des liens entre deux personnes, un tableau pour les tâches de recherche et une carte thermique de vos lieux.
---

Juste à temps pour les fêtes, Gramps Web 26.12.1 ajoute plusieurs nouvelles façons d’explorer votre arbre généalogique : les durées de vie de vos ancêtres sur un axe temporel unique, un graphique en éventail qui inclut le conjoint et les enfants, ainsi qu’un graphique montrant les liens entre deux personnes.
Les tâches de recherche peuvent être affichées sous forme de tableau, la carte dispose d’une carte thermique et la page de gestion des utilisateurs a été remaniée.

## Graphiques d’arbre généalogique

### Durées de vie

![Graphique des durées de vie de George V, avec des barres pour ses grands-parents, ses parents et ses enfants sur un axe temporel commun](/blog/gramps-web-26-12-1/lifespans.png)

Le nouveau graphique des [durées de vie](../../../../../user-guide/tree/#lifespans) affiche une personne, ses ancêtres et ses enfants sous forme de barres sur un axe temporel commun, regroupées par génération.
Vous pouvez voir en un coup d’œil qui était en vie à la même époque, par exemple si une personne aurait pu connaître ses arrière-grands-parents.
Les mariages et les naissances des enfants sont marqués sur les barres, ainsi que l’âge du parent.
Lorsqu’une date est seulement approximative ou manquante, la barre s’estompe.
Ce graphique a été proposé par [@sharst](https://github.com/sharst).

### Graphique en éventail bidirectionnel

![Graphique en éventail bidirectionnel de George V, avec trois générations d’ancêtres déployées au-dessus de lui et son épouse Mary de Teck ainsi que leurs enfants en dessous](/blog/gramps-web-26-12-1/two-way-fan-chart.png)

Le graphique en éventail peut désormais afficher le conjoint et les enfants d’une personne sous les ancêtres.
Pour l’utiliser, définissez le type de graphique en éventail sur **Graphique en éventail bidirectionnel** dans les [préférences du graphique](../../../../../user-guide/tree/#fan-chart).
Dans les deux types de graphiques en éventail, les noms sont également répartis plus uniformément et sont plus faciles à lire.
Ces deux améliorations ont été proposées par [@michaelarnauts](https://github.com/michaelarnauts).

### Liens entre deux personnes

![Graphe des liens reliant George V et Nicolas II par leurs mères, les sœurs Alexandra et Dagmar de Danemark, ainsi que leurs grands-parents Christian IX et Louise de Hesse-Cassel](/blog/gramps-web-26-12-1/relationship.png)

Dans le [graphe des liens](../../../../../user-guide/tree/#relationship-graph), vous pouvez désormais sélectionner une deuxième personne pour voir comment les deux personnes sont liées.
Le graphique affiche alors uniquement les personnes qui les relient, par le sang ou par mariage, ou uniquement par des liens de parenté.
Sur la page d’une personne, le lien de parenté avec votre personne de référence renvoie désormais vers ce graphique, afin que vous puissiez voir ce qui se cache derrière une indication telle que « cousin issu de germain à un degré près ».

Le graphe des liens est également plus facile à suivre dans les grandes familles : les lignes parallèles sont davantage espacées et les lignes de familles différentes présentent un petit espace à leur intersection.

## Tableau des tâches

![Tableau des tâches avec les colonnes Ouvertes, En cours, Bloquées et Terminées, ainsi que des tâches de recherche telles que « Trouver l’acte de baptême de Mary de Teck », avec leurs étiquettes, leur priorité et leur ancienneté](/blog/gramps-web-26-12-1/task-board.png)

Les [tâches de recherche](../../../../../user-guide/tasks/#board-view) peuvent désormais être affichées sous forme de tableau, avec une colonne par statut.
Faites glisser une tâche vers une autre colonne lorsque vous commencez à travailler dessus, lorsque vous êtes bloqué ou lorsque vous la terminez.
La liste est toujours disponible et regroupe désormais les tâches par statut ou par priorité.
Le tableau et la liste regroupée ont été proposés par [@Spenhouet](https://github.com/Spenhouet).

Les tâches terminées sont désormais masquées 14 jours après leur dernière modification, dans la liste comme sur le tableau.
Elles ne sont pas supprimées : vous pouvez les afficher à nouveau à tout moment ou [modifier le nombre de jours ou désactiver cette fonctionnalité](../../../../../user-guide/tasks/#hidden-done-tasks).

## Carte thermique

![Carte thermique des lieux en Angleterre et en Irlande, avec la plupart des événements autour de Londres et de Windsor, ainsi que le sélecteur de couches avec les réglages de taille et d’intensité](/blog/gramps-web-26-12-1/heat-map.png)

Dans un grand arbre, les centaines de marqueurs sur la carte rendent difficile l’identification des lieux où s’est déroulée la plus grande partie de la vie de votre famille.
La [carte thermique](../../../../../user-guide/map/#heat-map) représente cette information selon le nombre d’événements à chaque lieu.
Elle fonctionne avec les filtres et le curseur temporel : vous pouvez ainsi suivre les déplacements d’une famille au fil des siècles ou examiner uniquement les ancêtres d’une personne.
La carte thermique a également été proposée par [@Spenhouet](https://github.com/Spenhouet).

## Gestion des utilisateurs

![Page de gestion des utilisateurs avec un compte en attente au-dessus de la liste des utilisateurs, qui sont affichés avec leur photo ou leurs initiales, leur adresse e-mail, leur rôle et la personne associée](/blog/gramps-web-26-12-1/manage-users.png)

La page de [gestion des utilisateurs](../../../../../administration/users/) a été remaniée.
Les nouveaux comptes en attente d’approbation sont désormais listés séparément en haut de la page, afin que vous n’ayez plus à les chercher parmi tous les utilisateurs.
La liste indique la personne de l’arbre à laquelle chaque compte est associé, peut être triée et est utilisable sur un téléphone.

## Autres améliorations

- **Options des rapports plus claires.** Chaque option affiche désormais son propre nom. Auparavant, des rapports tels que le graphique statistique affichaient le même texte d’aide à côté de plusieurs options.
- **Les noms des objets restent lisibles dans les listes**, par exemple sur le tableau de bord, lorsqu’un objet possède de nombreuses étiquettes.
- **Relations corrigées.** Les ancêtres directs, à partir des arrière-grands-parents, ne sont plus également étiquetés comme des beaux-parents.
- **Les dates incertaines sur la chronologie** sont désormais correctement traitées lorsque vous limitez celle-ci à une période.
- **Très grands arbres** contenant plus d’environ 330 000 objets peuvent à nouveau être importés sans erreur provenant de l’index de recherche.

## Notes pour les administrateurs

**Nous vous recommandons de mettre à niveau tous les serveurs, car Gramps Web API 3.27.2 corrige deux problèmes de sécurité :**

- Les éditeurs pouvaient utiliser les rapports pour lire des fichiers image [en dehors du dossier multimédia](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784). Les fichiers multimédias stockés dans S3 ou dans un autre stockage d’objets n’étaient pas exposés. Les images dans les [rapports](../../../../../user-guide/reports/#running-a-report) n’ont jamais été officiellement prises en charge et les options d’image ont été supprimées.
- Les fichiers HTML téléversés pouvaient [exécuter des scripts dans le navigateur](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc) d’un utilisateur qui les ouvrait. Les fichiers HTML et les images SVG sont désormais téléchargés au lieu d’être ouverts.

Avec la configuration Docker standard, aucune étape de mise à niveau supplémentaire n’est nécessaire. Si vous exécutez séparément l’application et l’API, mettez les deux à niveau.

## Remerciements

Un grand merci à toutes les personnes qui ont contribué du code à cette version :
[@jat255](https://github.com/jat255) (première contribution),
[@michaelarnauts](https://github.com/michaelarnauts) (première contribution),
[@sharst](https://github.com/sharst) et
[@Spenhouet](https://github.com/Spenhouet) (première contribution),
ainsi qu’à toutes les personnes qui traduisent sur [Weblate](https://hosted.weblate.org/projects/gramps-project/) et qui permettent à Gramps Web de rester disponible dans tant de langues.

## Toutes les modifications

La liste complète des modifications, avec des liens vers chaque demande de fusion, se trouve dans les [notes de version sur GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1).
