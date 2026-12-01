---
title: Utiliser Gramps Web pour l’analyse de l’ADN-Y
description: Comment Gramps Web détermine l’haplogroupe d’ADN-Y d’une personne à partir de données SNP brutes et affiche sa lignée paternelle dans l’arbre du chromosome Y.
---

:::note[Remarque]
Cette fonctionnalité nécessite Gramps Web API version 3.3.0 ou ultérieure et Gramps Web frontend version 25.9.0 ou ultérieure.
:::

La vue ADN-Y de Gramps Web peut utiliser des données brutes de polymorphismes mononucléotidiques (SNP) du chromosome Y pour déterminer l’haplogroupe d’ADN-Y le plus probable d’une personne et afficher les ancêtres correspondants dans l’arbre du chromosome Y humain, avec des estimations chronologiques.

## Comment obtenir et enregistrer les données SNP de l’ADN-Y

Pour obtenir les données SNP de l’ADN-Y, vous devez faire réaliser un test d’ADN-Y par un service de tests génétiques. Le résultat est représenté par un ensemble de mutations (SNP), chacune identifiée par une chaîne de caractères (par ex. `R-BY44535`) et un signe `+` ou `-` indiquant si la mutation est présente ou absente. Gramps Web s’attend à ce que la chaîne de tous les SNP testés, au format `SNP1+, SNP2-, SNP3+,...`, soit enregistrée dans un attribut de personne de type personnalisé `Y-DNA` (sensible à la casse). Vous pouvez créer manuellement cet attribut dans Gramps Web ou Gramps Desktop, ou accéder à la vue ADN-Y dans Gramps Web, cliquer sur le bouton bleu « Ajouter », sélectionner la personne à laquelle ajouter les données, puis coller la chaîne de SNP. Dans tous les cas, les données seront enregistrées comme attribut de personne dans votre base de données Gramps.

[Voir ci-dessous](#instructions-for-obtaining-snp-data-from-testing-services) pour obtenir des instructions sur la manière d’obtenir les données SNP auprès de différents services de tests.

## Fonctionnement

Lorsqu’une personne possède un attribut `Y-DNA` contenant les données SNP, Gramps Web utilise la bibliothèque Python open source [yclade](https://github.com/DavidMStraub/yclade) pour déterminer la position la plus probable de cette personne dans l’arbre du chromosome Y humain. L’arbre a été créé par le projet [YFull](https://www.yfull.com/) à partir de dizaines de milliers de tests d’ADN-Y. Notez que Gramps Web utilise une copie locale de l’arbre YFull ; aucune donnée n’est donc envoyée à un tiers.

L’arbre est parcouru de la racine vers les feuilles et, à chaque nœud, les SNP associés à ce nœud sont comparés aux SNP testés positivement et négativement chez la personne, puis la branche appropriée est suivie.

Le résultat final est une succession de clades allant de la racine de l’arbre (l’[« Adam » chromosomique Y](https://en.wikipedia.org/wiki/Y-chromosomal_Adam)) au clade le plus dérivé compatible avec les données SNP de la personne. Chaque clade possède un âge estimé, fondé sur l’âge des échantillons de la base de données YFull appartenant à ce clade.

Comme les chromosomes Y sont transmis de père en fils, cette succession correspond à un extrait de l’ascendance patrilinéaire de la personne.

## Comment interpréter les résultats

L’information la plus importante est l’haplogroupe le plus probable de la personne, affiché en haut de la page. Le nom est lié à la page correspondante du site web [YFull](https://www.yfull.com/), qui contient davantage d’informations, comme le pays d’origine des échantillons testés appartenant à cet haplogroupe.

Dans l’arbre des ancêtres patrilinéaires affiché dans Gramps Web, la case située directement au-dessus de la personne testée représente l’ancêtre commun le plus récent (MRCA) de tous les échantillons testés appartenant à l’haplogroupe de la personne. La date affichée pour cet ancêtre correspond à sa date de naissance approximative estimée. L’ancêtre situé au-dessus de lui est celui chez qui la mutation définissant cet haplogroupe est apparue pour la première fois.

En raison du faible taux de mutation des chromosomes Y, le MRCA peut remonter à plusieurs centaines d’années. Pour les haplogroupes rares (c’est-à-dire les haplogroupes pour lesquels peu de personnes ont été testées jusqu’à présent), il peut même remonter à plusieurs milliers d’années.

Entre le MRCA et la personne testée, le graphique affiche la lignée paternelle dans la mesure où elle est documentée dans votre arbre : le père, son père, et ainsi de suite, du plus ancien au plus récent. La ligne en pointillés au-dessus de l’ancêtre documenté le plus ancien représente les générations qui ne sont pas documentées, avec une estimation de leur nombre. Seuls les pères biologiques sont suivis : la lignée s’arrête à un père adoptif ou à un beau-père, puisqu’ils n’ont pas transmis le chromosome Y. Cliquez sur une personne de la lignée pour ouvrir sa page.

L’icône de chaque case de clade ouvre ce clade sur le site web YFull.

## Données privées d’ADN-Y

Les boîtes de dialogue permettant d’ajouter et de modifier les données d’ADN-Y comportent un commutateur **Privé**. Les données privées d’ADN-Y sont masquées pour les utilisateurs qui ne peuvent pas consulter les documents privés. Voir [Documents privés](../privacy/).


## Instructions pour obtenir les données SNP auprès des services de tests

### [YSEQ](https://www.yseq.net/)

Une fois connecté à « My Account », accédez à « My Results / View my Alleles » et faites défiler la page jusqu’en bas. Le champ de texte « Allele list compact » a été ajouté spécifiquement pour Gramps Web et est exactement au bon format pour être collé dans l’attribut `Y-DNA`.
