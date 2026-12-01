---
title: Étiquettes
description: Comment créer des étiquettes dans Gramps Web, les appliquer aux personnes et autres objets, et filtrer par étiquette.
---

Les étiquettes sont des libellés qui peuvent être appliqués à n’importe quel objet de la base de données Gramps : personnes, familles, événements, lieux, sources, citations, dépôts, notes et médias. Elles sont utiles pour regrouper et filtrer les objets. Les étiquettes sont stockées dans la base de données de l’arbre généalogique Gramps et sont partagées entre tous les utilisateurs ; elles sont également entièrement compatibles avec les étiquettes créées dans Gramps Desktop.


## Gestion des étiquettes

Les étiquettes sont gérées depuis la section **Étiquettes** des [Paramètres d’administration](../../administration/settings/#tags), uniquement accessible aux utilisateurs ayant le rôle de propriétaire ou d’administrateur. Elle affiche toutes les étiquettes existantes et vous permet de :

- **Créer** une nouvelle étiquette à l’aide du bouton **Nouvelle étiquette**
- **Renommer** une étiquette à l’aide de l’icône de modification (crayon)
- **Modifier la couleur** d’une étiquette à l’aide du sélecteur de couleur
- **Supprimer** une étiquette à l’aide de l’icône de suppression

:::note
La suppression d’une étiquette la retire de tous les objets auxquels elle était appliquée.
:::

## Appliquer des étiquettes aux objets

Les étiquettes peuvent être appliquées à un objet ou supprimées de celui-ci depuis sa page de détails lorsque vous êtes en mode modification. Pour étiqueter plusieurs objets à la fois, sélectionnez-les dans une liste et utilisez l’action **Ajouter une étiquette** ou **Supprimer l’étiquette** ; voir [Listes](../lists/#tags-and-privacy).

Les étiquettes sont affichées dans la colonne **Étiquettes** des listes, ainsi que dans les résultats de recherche, les favoris et l’historique. Si une liste n’affiche pas cette colonne, activez-la dans le sélecteur de colonnes.

## Filtrer par étiquette

Toutes les [pages de listes d’objets](../lists/) (Personnes, Familles, Événements, Lieux, Sources, Citations, Dépôts, Notes, Médias) incluent un filtre d’étiquette. Utilisez-le pour n’afficher que les objets auxquels une étiquette spécifique est appliquée.

## Étiquettes spéciales

Deux étiquettes ont une signification particulière dans Gramps Web :

- **`Blog`** – toute source portant l’étiquette `Blog` est traitée comme un article de blog et apparaît dans la vue [Blog](../blog/)
- **`ToDo`** – toute note portant l’étiquette `ToDo` est traitée comme une tâche de recherche et apparaît dans la vue [Tâches](../tasks/)

Ces étiquettes sont créées automatiquement lors de la première utilisation des fonctionnalités Blog ou Tâches. Les renommer ou les supprimer empêchera la fonctionnalité correspondante de fonctionner.
