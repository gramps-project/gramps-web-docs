---
title: Historique des révisions
description: Comment consulter l’historique de toutes les modifications apportées à votre arbre généalogique dans Gramps Web et les annuler.
---

La vue de l’historique des révisions affiche toutes les modifications apportées à l’arbre généalogique.

La vue en liste affiche les modifications regroupées par « transactions ». Une transaction est un ensemble d’un ou plusieurs ajouts, suppressions ou modifications d’objets Gramps. Par exemple, l’ajout d’une nouvelle famille avec deux personnes existantes comme père et mère génère une transaction comprenant un objet famille ajouté et deux objets personne modifiés (car ils contiennent le lien vers le nouvel objet famille).

Cliquer sur une transaction ouvre la vue détaillée de la transaction. Celle-ci contient la liste des ajouts, suppressions et mises à jour individuelles par objet Gramps.

La sélection d’une modification individuelle ouvre une vue de la représentation JSON brute de l’objet Gramps, avec les ajouts et les suppressions mis en évidence en vert et en rouge, respectivement. Un bouton situé au-dessus du diff vous mène directement à la page de l’objet.

## Révisions d’un objet spécifique

Pour consulter l’historique d’une personne, d’une famille, d’un événement ou de tout autre objet spécifique, ouvrez sa page et sélectionnez l’onglet **Révisions**. Celui-ci répertorie toutes les modifications apportées à cet objet, de la plus récente à la plus ancienne, avec le type de modification (ajouté, mis à jour ou supprimé), l’utilisateur qui l’a effectuée et sa date. Cliquer sur une entrée ouvre la transaction à laquelle elle appartient, où vous pouvez examiner le diff ou l’annuler.

Cliquez sur **Afficher plus** pour charger les entrées plus anciennes ; pour les objets ayant un historique très long, seules les révisions les plus récentes sont affichées. Pour les objets dont la dernière modification est antérieure à l’enregistrement de l’historique des révisions, l’onglet affiche uniquement la date de la dernière modification.

:::note
L’onglet Révisions est visible par les membres et les utilisateurs de niveau supérieur et nécessite la version 3.22 ou ultérieure de l’API Gramps Web.
:::

## Annuler une révision

Sur la page détaillée de la transaction, un bouton **Annuler** vous permet d’annuler cette transaction. Cliquer dessus vérifie si l’annulation peut être effectuée proprement.

**Annulation propre** – si aucun des objets concernés par la transaction n’a été modifié depuis, l’annulation peut être effectuée sans risque. Une boîte de dialogue de confirmation s’affiche ; cliquer sur **Annuler** annule la transaction.

**Forçage requis** – si un ou plusieurs objets concernés ont été modifiés par une transaction ultérieure, une annulation propre n’est pas possible. La boîte de dialogue avertit que le forçage de l’annulation peut entraîner des incohérences de données, car les modifications ultérieures qui dépendent des objets concernés seront conservées telles quelles, même si les objets sous-jacents sont rétablis. Vous pouvez alors annuler ou cliquer sur **Forcer l’annulation** pour continuer malgré tout.

Dans les deux cas, l’annulation s’exécute en tâche de fond et un indicateur de progression s’affiche.
