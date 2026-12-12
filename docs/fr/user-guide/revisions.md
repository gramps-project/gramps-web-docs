---
title: Historique des révisions
description: Comment consulter l’historique de toutes les modifications apportées à votre arbre généalogique dans Gramps Web et les annuler.
---

La vue de l’historique des révisions affiche toutes les modifications apportées à l’arbre généalogique.

La vue en liste affiche les modifications regroupées par « transactions ». Une transaction est un groupe d’un ou plusieurs ajouts, suppressions ou modifications d’objets Gramps. Par exemple, l’ajout d’une nouvelle famille avec deux personnes existantes comme père et mère génère une transaction comprenant un objet famille ajouté et deux objets personne modifiés (car ils contiennent le lien vers le nouvel objet famille).

La liste peut être filtrée par date et par utilisateur. Le filtre utilisateur n’apparaît qu’une fois qu’au moins deux utilisateurs ont effectué des modifications et nécessite Gramps Web API 3.27 ou une version ultérieure.

Cliquer sur une transaction ouvre la vue détaillée de la transaction. Celle-ci contient la liste des ajouts, suppressions et mises à jour individuelles par objet Gramps.

La sélection d’une modification individuelle affiche les champs modifiés. **JSON** en dessous affiche la représentation JSON brute de l’objet, avec les ajouts et les suppressions mis en évidence en vert et en rouge. Un bouton situé au-dessus des modifications vous mène directement à la page de l’objet.

## Révisions d’un objet individuel

Pour consulter l’historique d’une personne, d’une famille, d’un événement ou d’un autre objet en particulier, ouvrez sa page et sélectionnez l’onglet **Révisions**. Celui-ci répertorie chaque modification apportée à cet objet, de la plus récente à la plus ancienne, avec le type de modification (ajouté, mis à jour ou supprimé), l’utilisateur qui l’a effectuée et sa date. Cliquer sur une entrée ouvre la transaction à laquelle elle appartient, où vous pouvez examiner les différences ou l’annuler.

Cliquez sur **Afficher plus** pour charger des entrées plus anciennes ; pour les objets dont l’historique est très long, seules les révisions les plus récentes sont affichées. Pour les objets modifiés pour la dernière fois avant l’enregistrement de l’historique des révisions, l’onglet affiche uniquement la date de la dernière modification.

:::note
L’onglet Révisions est visible par les membres et les utilisateurs disposant d’un niveau supérieur, et nécessite Gramps Web API version 3.22 ou ultérieure.
:::

## Annuler une révision

Sur la page détaillée de la transaction, un bouton **Annuler** vous permet d’inverser cette transaction. Cliquer dessus vérifie si l’annulation peut être effectuée proprement.

**Annulation propre** – si aucun des objets concernés par la transaction n’a été modifié depuis, l’annulation peut être effectuée sans risque. Une boîte de dialogue de confirmation s’affiche ; cliquer sur **Annuler** inverse la transaction.

**Forçage requis** – si un ou plusieurs objets concernés ont été modifiés par une transaction ultérieure, une annulation propre n’est pas possible. La boîte de dialogue vous avertit que forcer l’annulation peut entraîner des incohérences de données, car les modifications ultérieures qui dépendent des objets concernés seront conservées telles quelles, même si les objets sous-jacents sont rétablis. Vous pouvez alors soit annuler, soit cliquer sur **Forcer l’annulation** pour continuer malgré tout.

Dans les deux cas, l’annulation s’exécute en tâche d’arrière-plan et un indicateur de progression s’affiche.
