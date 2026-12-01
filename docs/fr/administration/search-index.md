---
title: Index de recherche
description: Comment l’index de recherche en texte intégral d’un arbre Gramps Web est maintenu à jour et comment le reconstruire.
---

La section **Index de recherche** des [paramètres d’administration](../settings/) affiche l’état de l’index de recherche en texte intégral et vous permet de le reconstruire.

## Gérer l’index de recherche

Gramps Web maintient un index de recherche en texte intégral qui est normalement mis à jour automatiquement chaque fois que les données sont modifiées. L’indicateur d’état affiche le nombre d’objets actuellement indexés par rapport au nombre total d’objets.

Cliquez sur **Mettre à jour l’index de recherche** pour déclencher une reconstruction complète. Un indicateur de progression s’affiche pendant l’exécution de la tâche en arrière-plan. Cette opération est rarement nécessaire.

Si un arbre ne possède pas encore d’index de recherche, par exemple après une mise à niveau du serveur ayant modifié le format de l’index, Gramps Web le construit en arrière-plan lors de la première ouverture de l’arbre. Pendant la construction, la section affiche « L’index de recherche est en cours de construction. » à la place des nombres, **Mettre à jour l’index de recherche** est désactivé et les résultats de recherche peuvent être incomplets. La construction apparaît dans les [notifications](../../user-guide/notifications/) comme la tâche « Mettre à jour l’index de recherche ».
