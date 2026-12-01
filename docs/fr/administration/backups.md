---
title: Sauvegarder et restaurer
description: Comment les propriétaires d’arbres créent, téléchargent et restaurent des sauvegardes d’un arbre généalogique, y compris ses paramètres et ses utilisateurs, dans Gramps Web.
---

Les propriétaires d’arbres peuvent créer, télécharger et restaurer des sauvegardes de l’arbre dans la section **Sauvegardes** des [paramètres d’administration](../settings/).

Une sauvegarde contient les données de l’arbre généalogique, y compris les fiches privées, les paramètres de l’arbre et les utilisateurs de l’arbre. Les fichiers multimédias ne sont pas inclus ; consultez [Sauvegarder vos fichiers multimédias](../export/#back-up-your-media-files).

## Sauvegardes stockées

Si l’administrateur du serveur a défini un répertoire de sauvegarde (`BACKUP_DIR`, voir [Configuration du serveur](../../install_setup/configuration/)), les sauvegardes peuvent être stockées sur le serveur. Sinon, la section affiche un message indiquant que le stockage des sauvegardes n’est pas configuré et seule la restauration à partir d’un fichier téléversé est disponible.

Cliquez sur **Créer une sauvegarde...** pour créer une sauvegarde. Elle est créée en tant que tâche en arrière-plan, puis apparaît dans la liste des sauvegardes stockées, avec sa date, le nombre de personnes et sa taille. Le serveur conserve uniquement les sauvegardes les plus récentes (cinq par défaut) et supprime automatiquement les plus anciennes. Le nombre de sauvegardes pouvant être créées par jour est également limité.

Pour chaque sauvegarde stockée, vous pouvez :

- **La télécharger** sous forme de fichier `.tar`, par exemple pour en conserver une copie ailleurs.
- **La restaurer**, comme décrit ci-dessous.
- **La supprimer**, après confirmation.

Une sauvegarde créée avec une version de Gramps Web plus récente que celle exécutée sur le serveur est signalée par une icône d’avertissement et ne peut pas être restaurée.

## Restaurer à partir d’une sauvegarde

Restaure l’arbre à partir d’une sauvegarde stockée ou d’un fichier téléversé. Pour restaurer une sauvegarde stockée, cliquez sur le bouton de restauration à côté de celle-ci. Pour restaurer à partir d’un fichier, sélectionnez une sauvegarde Gramps Web (`.tar`) ou un fichier XML Gramps (`.gramps`), puis cliquez sur **Restaurer**.

:::danger
La restauration des données est un remplacement destructif, et non une fusion. Tout objet existant qui n’est pas présent dans la sauvegarde est supprimé.
:::

Pour une sauvegarde Gramps Web, une boîte de dialogue indique quand la sauvegarde a été créée, pour quel arbre et avec quelle version, et vous permet de choisir les éléments à restaurer :

- **Données** – les objets de l’arbre généalogique
- **Paramètres de l’arbre** – les paramètres de la page d’administration, tels que les couleurs du thème, le titre de l’application et la note de la page d’accueil
- **Utilisateurs** – les utilisateurs de l’arbre

Cliquez sur **Aperçu** pour voir les modifications qu’entraînerait la restauration. Un fichier XML Gramps contient uniquement des données ; pour un tel fichier, l’aperçu démarre donc immédiatement. Il vous sera demandé de vous authentifier à nouveau si votre session n’est pas suffisamment récente. L’aperçu s’exécute comme une tâche en arrière-plan et, une fois terminé, ouvre une boîte de dialogue résumant les modifications par type d’objet (personnes, familles, événements, lieux, citations, sources, dépôts, objets multimédias, notes, étiquettes), ainsi que les modifications des paramètres de l’arbre et des utilisateurs s’ils ont été sélectionnés :

- **Ajouter** – objets présents dans la sauvegarde, mais absents de l’arbre actuel
- **Mettre à jour** – objets présents dans les deux, mais qui diffèrent
- **Supprimer** – objets présents dans l’arbre actuel, mais absents de la sauvegarde
- **Inchangés** – objets identiques dans les deux

Si des objets doivent être supprimés, la boîte de dialogue indique combien. Examinez le résumé, puis cliquez sur **Restaurer** pour appliquer les modifications ou sur **Annuler** pour abandonner.

Après la restauration, la liste des utilisateurs ajoutés depuis la sauvegarde s’affiche. Un mot de passe aléatoire leur est attribué ; ils doivent donc réinitialiser leur mot de passe avant de pouvoir se connecter. Les utilisateurs qui existent déjà sur le serveur ne sont jamais modifiés. Les objets multimédias dont les fichiers sont absents du serveur sont également répertoriés ; téléversez-les via [Importer des fichiers multimédias](../import-media/).

:::note
La restauration des données restaure uniquement les données des objets et les références aux fichiers multimédias. Les fichiers multimédias binaires eux-mêmes et les métadonnées de l’arbre (personne par défaut, signets, groupes de noms) ne sont pas affectés.
:::

:::tip
Utilisez cette fonction pour rétablir un arbre à partir d’une sauvegarde connue comme fiable, par exemple après une mauvaise importation ou une modification groupée indésirable.
:::

## XML Gramps comme sauvegarde

Si le stockage des sauvegardes n’est pas disponible ou si vous souhaitez uniquement conserver une copie des données de l’arbre généalogique, [exportez](../export/) l’arbre au format XML Gramps. Un tel fichier peut également être restauré via [Restaurer à partir d’une sauvegarde](#restore-from-backup).

Notez que si votre utilisateur Gramps Web n’a pas l’autorisation d’afficher les fiches privées, l’exportation ne constituera pas une sauvegarde complète, car elle ne contiendra aucune fiche privée.
