---
title: Exporter des données
description: Comment exporter un arbre généalogique depuis Gramps Web au format XML Gramps, GEDCOM ou dans d’autres formats, et télécharger tous les fichiers multimédias.
---

La page Exporter vous permet de télécharger les données de l’arbre généalogique dans différents formats, ainsi qu’une archive de tous les fichiers multimédias.

## Exporter l’arbre généalogique au format XML Gramps

Pour obtenir une copie des données de l’arbre généalogique, ouvrez la page Exporter dans Gramps Web et sélectionnez le format XML Gramps. Cliquez sur **Générer** pour créer le fichier, puis sur **Télécharger** une fois qu’il est prêt. Pour un arbre volumineux, la génération du fichier peut prendre un certain temps ; vous pouvez quitter la page entre-temps et télécharger le fichier ultérieurement depuis son entrée dans les [notifications](../../user-guide/notifications/).

Notez que si votre utilisateur Gramps Web n’a pas l’autorisation de consulter les enregistrements privés, l’exportation ne contiendra aucun enregistrement privé.

## Sauvegarder votre arbre généalogique

Pour effectuer des sauvegardes complètes de l’arbre – y compris ses paramètres et ses utilisateurs –, consultez [Sauvegarder et restaurer](../backups/). Une exportation XML Gramps peut servir de sauvegarde des seules données de l’arbre généalogique et peut être restaurée via [Restaurer depuis une sauvegarde](../backups/#restore-from-backup).

## Partager votre arbre généalogique avec des utilisateurs d’autres programmes de généalogie

Lorsque le partage de données généalogiques au format XML Gramps n’est pas possible, vous pouvez également exporter un fichier GEDCOM. Notez que ce format ne convient pas comme sauvegarde de votre arbre Gramps Web.

Choisissez **GEDCOM 7** si l’autre programme peut l’importer, et **GEDCOM** (version 5.5.1) dans le cas contraire – presque tous les programmes de généalogie le peuvent. Après une exportation GEDCOM 7, la page répertorie les données qui n’ont pas pu être écrites dans le fichier.

Le fichier GEDCOM fait référence à vos fichiers multimédias, mais ne les contient pas. Pour les transmettre également, créez aussi une [archive multimédia](#back-up-your-media-files).

## Sauvegarder vos fichiers multimédias

Pour sauvegarder vos fichiers multimédias, vous pouvez créer et télécharger une archive ZIP de tous les fichiers multimédias depuis la page Exporter.

Notez que, en particulier pour les arbres volumineux, cette opération peut être coûteuse pour le serveur et ne doit être effectuée qu’en cas d’absolue nécessité. Pour cette raison, le nombre d’archives multimédias pouvant être créées est limité (par défaut, à une par heure). Si vous atteignez la limite, le message d’erreur vous l’indique.

Une meilleure option pour sauvegarder régulièrement vos fichiers multimédias consiste à utiliser l’[extension Gramps Web Sync](../sync/) (qui ne constitue pas elle-même une solution de sauvegarde) et à créer des sauvegardes incrémentielles sur votre ordinateur local.

Dans les deux cas, si votre utilisateur Gramps Web n’a pas l’autorisation de consulter les enregistrements privés, l’exportation ne contiendra pas les fichiers des objets multimédias privés.

## Passer à une autre instance Gramps Web

Gramps Web ne vous enferme pas auprès d’un fournisseur spécifique et vous pouvez toujours passer à une autre instance Gramps Web sans perdre de données, et sans avoir un accès direct à l’un ou l’autre des serveurs.

Pour effectuer une migration complète, suivez ces étapes (en supposant que vous disposez des autorisations de propriétaire de l’arbre) :

1. Accédez à la page Exporter et exportez votre arbre sous forme de fichier XML Gramps (`.gramps`). Si vous utilisez l’[extension Sync](../sync/), vous pouvez également générer l’exportation dans Gramps Desktop.
2. Sur la page Exporter, générez et téléchargez une archive multimédia. Si vous utilisez l’[extension Sync](../sync/), vous pouvez également compresser simplement au format ZIP votre dossier multimédia Gramps local.
3. Accédez à Paramètres > Administration > Gérer les utilisateurs et cliquez sur le bouton « Exporter les détails des utilisateurs ». Un fichier JSON sera téléchargé.
4. Dans la nouvelle instance Gramps Web, ouvrez la [page Importer](../import/). Importez le fichier `.gramps` exporté à l’étape 1.
5. Sur la page Importer de la nouvelle instance Gramps Web, téléversez l’archive multimédia (ZIP) sous [Importer des fichiers multimédias](../import-media/).
6. Accédez à Paramètres > Administration > Gérer les utilisateurs de la nouvelle instance Gramps Web. Cliquez sur le bouton « Importer les comptes utilisateurs » et téléversez le fichier JSON téléchargé à l’étape 3.

Notez que, bien que vos comptes utilisateurs soient migrés, tous vos utilisateurs devront définir de nouveaux mots de passe en utilisant le lien « mot de passe oublié », car les mots de passe sont stockés sous forme chiffrée et ne peuvent pas être exportés.
