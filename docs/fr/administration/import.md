---
title: Importer des données
description: Comment importer un arbre généalogique dans Gramps Web depuis GEDCOM, Gramps XML ou d’autres programmes de généalogie, et comment résoudre les problèmes d’importation courants.
---

Vous pouvez importer un arbre généalogique existant dans Gramps Web en téléversant un fichier exporté depuis un autre programme de généalogie, un service en ligne ou Gramps Desktop.

L’importation dispose de sa propre page, accessible aux propriétaires et aux administrateurs d’arbres. Ouvrez-la avec **Importer un arbre généalogique** dans la section **Données** des [paramètres d’administration](../settings/) (icône utilisateur dans la barre d’application supérieure ▸ Administration). Tant que l’arbre est vide, le bouton **Importer un arbre généalogique** de la carte « Commencer » sur la page d’accueil, dans l’arbre généalogique et dans les listes y mène également.

## Quel fichier utiliser

| Provenance | Exportez votre arbre sous | Extension de fichier |
|---|---|---|
| Autre programme de généalogie ou service en ligne | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Tableur | Gramps CSV | `.csv` |
| Carnet d’adresses | vCard | `.vcf` |

GEDCOM est le format d’échange courant que presque tous les programmes de généalogie et services en ligne peuvent exporter. Recherchez une option « Exporter » ou « Télécharger » dans votre programme ou sur le site web, puis choisissez GEDCOM si plusieurs formats vous sont proposés. La page du Gramps Wiki [Importer depuis un autre programme de généalogie](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) contient des informations sur certains programmes.

Si vous utilisez Gramps Desktop, choisissez Gramps XML (`.gramps`) plutôt que GEDCOM. Ce format contient toutes les données Gramps sans perte, et vos arbres en ligne et hors ligne conservent les mêmes identifiants, ce qui permet de les [synchroniser](../sync/). Consultez la section [Depuis Gramps Desktop](#coming-from-gramps-desktop) ci-dessous.

## Importer un fichier d’arbre généalogique

1. Ouvrez la page d’importation comme décrit ci-dessus.
2. Sous « Importer un arbre généalogique », choisissez votre fichier et cliquez sur **Importer**. La progression du téléversement s’affiche.
3. Le fichier est d’abord lu, puis une boîte de dialogue « Confirmer l’importation » indique le nombre d’objets qu’il contient (personnes, familles, événements, lieux, etc.), ainsi que le [rapport](#the-import-report) de l’importateur s’il en existe un. Rien n’a encore été ajouté à votre arbre. Vérifiez que les nombres semblent plausibles, puis cliquez sur **Importer** pour continuer ou sur **Annuler** pour interrompre l’opération sans rien modifier. Si votre arbre contient déjà des personnes, la boîte de dialogue vous avertit que l’importation des mêmes données une nouvelle fois crée des doublons.
4. L’importation s’exécute en arrière-plan et un indicateur de progression s’affiche. Une fois les données importées, l’index de recherche est mis à jour, ce qui peut prendre un certain temps pour un arbre volumineux. Si l’importation échoue, la raison est indiquée.
5. Si l’arbre n’a pas encore de personne de référence, vous êtes invité à en choisir une.

Une fois l’importation terminée, vérifiez le résultat : comparez le nombre de personnes affiché dans le panneau **Statistiques** de la page d’accueil avec le nombre indiqué dans votre ancien programme, puis ouvrez une famille que vous connaissez bien pour vérifier que les parents, les enfants, les dates et les lieux ont été importés comme prévu. Si le fichier fait référence à des photos ou à d’autres fichiers multimédias, ajoutez-les ensuite dans la section [Importer des fichiers multimédias](../import-media/) de la même page.

:::caution
Une importation normale est purement additive : elle crée toujours de nouveaux objets et ne met jamais à jour ni ne supprime les objets existants, même pour les objets qui existent déjà dans votre arbre avec le même identifiant Gramps ou la même référence. L’importation deux fois du même fichier – ou l’importation d’un fichier qui se chevauche avec des données déjà présentes dans l’arbre – duplique chaque objet correspondant au lieu de le fusionner ou de l’ignorer.

Si vous devez intégrer des modifications effectuées ailleurs dans un arbre déjà importé, utilisez plutôt [Restaurer depuis une sauvegarde](../backups/#restore-from-backup), qui remplace l’arbre afin qu’il corresponde au fichier téléversé au lieu d’y ajouter des données. Cela nécessite un fichier Gramps XML ou une sauvegarde Gramps Web.
:::

## Le rapport d’importation

Les importateurs indiquent ce qu’ils n’ont pas pu importer complètement, par exemple les lignes GEDCOM qu’ils n’ont pas comprises, les références à des enregistrements absents du fichier ou un format de fichier obsolète. Le rapport est affiché sous **Rapport**, à la fois dans la boîte de dialogue de confirmation et après l’importation. Lisez-le avant de confirmer : il explique souvent des problèmes que vous ne remarqueriez autrement que plus tard dans l’arbre.

Tous les messages ne signalent pas un problème – de nombreux fichiers GEDCOM contiennent des données propres à un programme qui sont signalées mais conservées ; consultez [Données propres au programme](#program-specific-data). Utilisez les boutons situés à côté du rapport pour le copier ou le télécharger sous forme de fichier texte, par exemple pour demander de l’aide sur le [forum](../../help/help/).

## Quotas d’utilisation

L’administrateur du serveur peut définir des limites pour votre arbre (voir [Configuration du serveur](../../install_setup/configuration/)). Le haut de la section **Données** affiche l’utilisation actuelle par rapport à ces limites :

- **Personnes** – nombre d’objets personne dans l’arbre par rapport au maximum configuré (∞ si illimité)
- **Stockage multimédia** – taille totale des fichiers multimédias téléversés par rapport au quota de stockage configuré (∞ si illimité)

Toute importation qui dépasserait la limite du nombre de personnes est refusée dans son ensemble.

## Fichiers GEDCOM

Les fichiers GEDCOM 5.5.1 et GEDCOM 7 peuvent être importés. Quelques points sont à prendre en compte.

### Encodage des caractères

Un fichier GEDCOM 5.5.1 déclare son encodage de caractères dans son en-tête. Les encodages UTF-8, UTF-16, ANSEL et Windows (ANSI) sont pris en charge. Si les noms comportant des accents ou d’autres caractères spéciaux apparaissent déformés après l’importation (par exemple `MÃ¼ller` au lieu de `Müller`), le fichier a probablement été exporté avec un encodage différent de celui qu’il déclare. Exportez à nouveau le fichier depuis votre ancien programme, en choisissant UTF-8 si cette option est proposée, puis [recommencez](#starting-over).

Les fichiers GEDCOM 7 doivent toujours être encodés en UTF-8 ; les autres fichiers sont rejetés avec l’erreur « Fichier GEDCOM non valide ».

### Données propres au programme

De nombreux programmes ajoutent à GEDCOM leurs propres extensions que les autres programmes ne comprennent pas. Gramps ne supprime pas silencieusement ces données : les lignes qu’il ne peut pas interpréter sont rassemblées dans une note de type « Importation GEDCOM », associée à la personne, à la famille ou à tout autre objet auquel elles appartiennent. Examinez ces notes pour vérifier qu’aucune information importante n’a été perdue.

### Fichiers multimédias

Un fichier GEDCOM contient des références à des fichiers multimédias (tels que des photos ou des documents numérisés), mais pas les fichiers eux-mêmes. Après l’importation, les objets multimédias existent dans votre arbre, mais leurs fichiers sont manquants, ce qui est indiqué sous [État des fichiers multimédias](../import-media/#media-file-status). Pour ajouter les fichiers, consultez [Importer des fichiers multimédias](../import-media/).

## Depuis Gramps Desktop

Si vous utilisez Gramps Desktop, deux étapes sont nécessaires pour préparer votre base de données et vous assurer que tout fonctionnera correctement par la suite.

1. Vérifiez et réparez la base de données
    - Facultatif : créez une sauvegarde de la base de données en l’exportant au format Gramps XML
    - Exécutez l’[outil de vérification et de réparation de la base de données](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database). Cet outil corrige certaines incohérences internes susceptibles de provoquer des problèmes dans Gramps Web.
2. Convertissez les chemins des fichiers multimédias en chemins relatifs
    - Utilisez le gestionnaire de fichiers multimédias de Gramps pour [convertir tous les chemins multimédias d’absolus en relatifs](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Notez que même avec des chemins relatifs, les fichiers multimédias situés en dehors de votre répertoire multimédia Gramps ne fonctionneront pas correctement lors de la synchronisation avec Gramps Web.

Exportez ensuite votre arbre au format Gramps XML (`.gramps`), importez-le comme décrit ci-dessus, puis [téléversez vos fichiers multimédias](../import-media/). Pour continuer à travailler sur le même arbre sur votre ordinateur et sur le web, utilisez l’[extension Gramps Web Sync](../sync/).

### Pourquoi les paquets Gramps XML ne sont-ils pas pris en charge ?

Bien que Gramps XML (`.gramps`) soit le format privilégié pour importer des données, les *paquets* Gramps XML (`.gpkg`) ne sont pas pris en charge par Gramps Web. En effet, les routines d’importation et d’exportation des fichiers multimédias ne sont pas adaptées à une utilisation sur un serveur web.

## Problèmes courants

**« Format non pris en charge ».** Seules les extensions de fichier répertoriées [ci-dessus](#which-file-to-use) peuvent être importées. Si votre programme ou service en ligne vous a fourni une archive ZIP, décompressez-la et téléversez le fichier `.ged` qu’elle contient.

**Tout apparaît en double.** Le même fichier a été importé deux fois. Comme les importations ne fusionnent jamais les données, [recommencez](#starting-over).

**Caractères spéciaux déformés.** Consultez [Encodage des caractères](#character-encoding).

**Les photos sont manquantes.** Consultez [Importer des fichiers multimédias](../import-media/).

### Recommencer

Si une importation s’est mal déroulée ou si vous souhaitez corriger un élément dans votre ancien programme et l’importer à nouveau, videz d’abord l’arbre à l’aide de [Supprimer tous les objets](#delete-all-objects), puis importez le fichier corrigé. Notez que cette opération supprime également toutes les modifications que vous avez effectuées dans Gramps Web depuis l’importation.

### Supprimer tous les objets

:::danger
La suppression d’objets est **irréversible**. Effectuez une [sauvegarde](../backups/) avant de continuer.
:::

La commande **Supprimer tous les objets** se trouve dans la section **Zone dangereuse** des [paramètres d’administration](../settings/). En cliquant sur **Supprimer**, vous ouvrez une boîte de dialogue dans laquelle vous pouvez choisir de supprimer :

- **Tous les objets** – efface complètement l’arbre
- **Types d’objets spécifiques** – par exemple, uniquement les événements ou uniquement les objets multimédias

Vous devrez vous réauthentifier (vous reconnecter) pour confirmer l’action. La suppression s’exécute en arrière-plan et un indicateur de progression s’affiche.

:::caution
La suppression d’un sous-ensemble de types d’objets uniquement (plutôt que de tous les objets en une seule fois) peut prendre beaucoup de temps pour les arbres volumineux, car le serveur doit vérifier et mettre à jour toutes les relations entre les objets.
:::
