---
title: Vérifier et contrôler les données
description: Comment trouver et corriger les erreurs de base de données et les données invraisemblables dans un arbre généalogique avec les outils Vérifier et réparer et Vérifier les données.
---

La section **Traitement de l’arbre généalogique** des [paramètres d’administration](../settings/) contient deux outils qui vérifient l’arbre généalogique : l’un recherche les problèmes techniques dans la base de données et l’autre les données invraisemblables.

## Vérifier et réparer la base de données

Cet outil vérifie la base de données Gramps à la recherche d’incohérences internes et corrige celles qu’il peut corriger – de manière analogue à l’[outil Vérifier et réparer la base de données](https://www.gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) de Gramps Desktop.

Cliquez sur **Vérifier et réparer** et attendez que l’indicateur de progression arrive à son terme. Le résultat s’affiche sous le bouton :

- Si aucune erreur n’a été trouvée, un message de confirmation s’affiche.
- Si des erreurs ont été trouvées, un résumé des corrections appliquées s’affiche.

Exécutez cet outil si vous rencontrez des erreurs ou un comportement inattendus pouvant être causés par des incohérences dans la base de données, telles que des relations manquantes entre des objets.

## Vérifier les données

Alors que [Vérifier et réparer la base de données](#check-and-repair-database) recherche les incohérences *techniques*, cet outil recherche les données *invraisemblables* – de manière analogue à l’[outil Vérifier les données](https://gramps-project.org/wiki/index.php/Gramps_5.0_Wiki_Manual_-_Tools#Verify_the_Data) de Gramps Desktop. Il signale des éléments qui ne sont pas impossibles, mais qui sont suffisamment improbables pour mériter un second examen, comme une mère âgée de 12 ans ou une personne ayant vécu jusqu’à 130 ans.

Sous **Options**, vous pouvez ajuster les seuils utilisés par les tests – âge maximal, âge minimal et maximal pour se marier ou avoir des enfants, nombre maximal d’enfants, etc. – ainsi que choisir s’il faut estimer les dates manquantes ou imprécises et signaler les dates invalides, comme le 31 février. Les options que vous modifiez sont mémorisées dans votre navigateur pour la prochaine exécution ; **Réinitialiser** restaure les valeurs par défaut.

Cliquez sur **Vérifier les données** pour commencer. La vérification s’exécute comme une tâche en arrière-plan, puis les résultats sont listés sous **Résultats de la vérification des données**. Cet outil ne modifie rien : il signale uniquement ce qu’il trouve.

:::note
Un résultat ne constitue pas la preuve d’une erreur. Les vies longues et les écarts d’âge importants existent bel et bien ; considérez donc les résultats comme une liste d’éléments à vérifier plutôt que comme une liste d’éléments à corriger.
:::
