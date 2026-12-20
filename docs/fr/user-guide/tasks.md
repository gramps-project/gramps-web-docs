---
title: Utiliser la gestion intégrée des tâches
description: Comment planifier, hiérarchiser et documenter vos recherches généalogiques avec la gestion intégrée des tâches de Gramps Web.
---

Gramps Web contient un outil intégré de gestion des tâches généalogiques. Il est conçu pour permettre aux chercheurs de planifier et de hiérarchiser leurs tâches, mais aussi de les documenter. C'est pourquoi les tâches sont représentées sous forme de sources dans la base de données Gramps. Après avoir terminé une tâche, le contenu associé peut servir de source documentant le processus de recherche.

## Principes de base des tâches

Les tâches possèdent les propriétés suivantes :

- Statut. Il peut être « Ouvert », « En cours », « Bloqué » ou « Terminé »
- Priorité. Elle peut être « Faible », « Moyenne » ou « Élevée »
- Étiquettes. Les étiquettes sont des étiquettes Gramps normales de la source sous-jacente. (Notez que toutes les tâches possèdent également l'étiquette `ToDo` pour les identifier comme tâches, mais cette étiquette est masquée dans la liste des tâches afin d'éviter de l'encombrer.)
- Titre. Affiché dans la liste des tâches
- Description. Un champ de texte enrichi qui peut être utilisé pour décrire le problème, mais aussi pour documenter les progrès réalisés
- Médias. Tous les fichiers multimédias joints à la tâche

## Créer une tâche

Puisque les tâches sont des objets Gramps normaux, elles peuvent être modifiées ou créées par le même groupe d'utilisateurs que ceux qui peuvent modifier ou créer d'autres objets (comme des personnes ou des événements).

Pour créer une tâche, cliquez sur le bouton + de la page de la liste des tâches. Saisissez au moins un titre et, éventuellement, une priorité, une description, des pièces jointes et des étiquettes. Le statut sera toujours « Ouvert » lors de la création.

## La liste des tâches

Par défaut, la liste des tâches est triée par statut – les tâches terminées en dernier – et, au sein de chaque statut, par priorité, de la plus élevée à la plus faible. Le menu de tri de la barre de filtres permet également de trier par priorité, par titre ou par dernière modification (de la plus récente à la plus ancienne).

Cliquez sur une tâche pour l'ouvrir. Les utilisateurs disposant des droits de modification peuvent également cliquer sur l'icône de statut d'une tâche pour modifier directement son statut dans la liste, par exemple pour la marquer comme terminée.

Le bouton **filtrer** situé au-dessus de la liste filtre les tâches par titre, statut, priorité ou étiquette, avec une expression [GOQL](../goql/) ou avec le [filtre avancé](../lists/#advanced-filter). Cocher plusieurs statuts ou priorités affiche les tâches correspondant à l'un d'entre eux, par exemple toutes les tâches ouvertes et bloquées.

### Vue en tableau

Les boutons situés à l'extrémité de la barre de filtres permettent de basculer entre la liste et un tableau comportant une colonne par statut. Les utilisateurs disposant des droits de modification peuvent faire glisser une tâche vers une autre colonne pour modifier son statut. Au sein d'une colonne, les tâches sont toujours triées par priorité, puis par dernière modification. Pour modifier plusieurs tâches à la fois, utilisez la liste.

### Tâches terminées masquées

Les tâches terminées sont masquées 14 jours après leur dernière modification, aussi bien dans la liste que dans le tableau. Le bouton **Afficher … les tâches terminées plus anciennes** les affiche temporairement à nouveau. Le bouton **Masquer les tâches terminées** de la barre de filtres permet de définir un nombre de jours différent ou de toutes les afficher définitivement.

Ce paramètre ainsi que le choix entre la liste et le tableau sont enregistrés dans votre navigateur, séparément pour chaque arbre, et n'affectent pas les autres utilisateurs.

## Modifier une tâche

La page de la tâche ne possède pas de « mode modification » distinct comme les autres objets Gramps :

- Cliquez sur le titre pour le modifier. Appuyez sur Entrée, cliquez sur ✓ ou cliquez ailleurs pour enregistrer ; appuyez sur Échap ou cliquez sur ✕ pour annuler.
- Les modifications du statut et de la priorité sont appliquées immédiatement.
- Pour modifier la description ou les pièces jointes, cliquez sur le bouton de modification situé à côté du titre de la section. La description est enregistrée avec le bouton « enregistrer » situé en dessous ; la modification des pièces jointes se termine en cliquant sur **Terminé**.
- Le bouton de verrouillage permet de définir si la tâche est privée. La description de la tâche bénéficie du même niveau de confidentialité.

Les utilisateurs ne disposant pas des droits de modification voient le statut et la priorité sous forme de texte, et les sections sans contenu sont masquées.

Sous le titre, les éditeurs voient deux boutons supplémentaires : **Modifier la source** ouvre la source qui représente la tâche, où ses autres notes, citations et attributs peuvent être modifiés. **Supprimer** supprime la tâche après confirmation et revient à la liste des tâches ; le message qui s'affiche comporte un bouton d'annulation permettant de restaurer la tâche.

## Modification groupée des propriétés des tâches

Les utilisateurs disposant des droits de modification voient une case à cocher sur chaque ligne de la liste des tâches. Sélectionnez des tâches et utilisez **Définir la priorité** ou **Définir le statut** au-dessus de la liste pour modifier toutes les tâches sélectionnées en une seule fois.

## Tâches dans Gramps Desktop

Lorsque vous ajoutez des tâches via Gramps Web, les sources et les notes reçoivent toutes deux l'étiquette `ToDo`, de sorte que les tâches apparaissent dans le [Gramplet Notes à faire](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) du bureau ainsi que dans le [rapport des tâches à faire](https://gramps-project.org/wiki/index.php/Addon:ToDoReport).

Pour ajouter ou modifier une tâche dans Gramps Desktop, suivez les directives suivantes

- Ajoutez une source avec l'étiquette `ToDo` et le titre de la tâche comme titre
- Si vous le souhaitez, ajoutez à la source une note portant l'étiquette `ToDo`, de type « À faire », et dont le texte est la description
- Ajoutez un attribut « Statut » et définissez-le sur « Ouvert », « En cours », « Bloqué » ou « Terminé »
- Ajoutez un attribut « Priorité » et définissez-le sur 9 pour une priorité faible, 5 pour une priorité moyenne ou 1 pour une priorité élevée (ces valeurs contre-intuitives sont tirées de la spécification iCalendar)
