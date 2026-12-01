---
title: Travailler avec les correspondances ADN
description: Comment saisir, consulter et modifier les données de correspondances ADN autosomales dans Gramps Web, et comment vérifier les estimations de parenté par rapport à votre arbre.
---

Les correspondances ADN sont des segments d’ADN qui concordent entre deux personnes, identifiés par la présence de marqueurs, appelés SNP (acronyme de « single nucleotide polymorphisms », prononcé « snips »).

Pour obtenir ces données, vous devez avoir accès à un test ADN téléversé vers une base de données de correspondances permettant de consulter les données des segments ADN correspondants (par exemple MyHeritage, Gedmatch, FamilytreeDNA). Gramps Web n’effectue pas lui-même les correspondances, car il n’a accès qu’aux données que vous téléversez.

## Saisir des données de correspondances ADN

Pour saisir des données de correspondances ADN, vous devez disposer de [permissions de modification](../../install_setup/users/), car les données sont enregistrées sous forme de note dans la base de données Gramps. La vue ADN, accessible depuis le menu principal, offre un moyen pratique de saisir ces données dans le format approprié.

Pour saisir une nouvelle correspondance, cliquez sur le bouton + en bas à droite. Dans la boîte de dialogue qui s’ouvre, sélectionnez les deux personnes. Notez que la « Première personne » et la « Seconde personne » sont traitées différemment : la correspondance est enregistrée comme une association de la première personne vers la seconde. Seule la première personne pourra être sélectionnée dans la vue des correspondances ADN et le navigateur de chromosomes. Généralement, la première personne est celle dont vous pouvez consulter le test ADN et la seconde est un parent plus éloigné.

Si la seconde personne ne figure pas dans la base de données, vous devez d’abord la créer en utilisant le bouton « Créer une personne » situé dans le coin supérieur droit de l’interface utilisateur. Une fois la personne créée, vous pouvez revenir à la vue des correspondances ADN et sélectionner la personne nouvellement créée.

Collez ensuite les données brutes dans le champ de texte. Les données doivent être un tableau de correspondances séparées par des virgules ou des tabulations, contenant généralement le numéro du chromosome, les positions de début et de fin de la correspondance, le nombre de SNP dans la correspondance et la longueur de la correspondance en centimorgans (cM). Vous pouvez également faire glisser-déposer un fichier contenant les données de correspondances dans le champ de texte.

Voici un exemple minimal d’un tel tableau :

```csv
Chromosome,Start Location,End Location,Centimorgans,SNPs
6,6358001,18115715,19.6,7424
7,150135758,154205894,10.9,2816
```

Si le format est valide, un aperçu est affiché sous le champ de texte sous forme de tableau.

Enfin, cliquez sur le bouton « Enregistrer » pour stocker la correspondance dans la base de données.

## Consulter les données de correspondances ADN

La vue des correspondances ADN comporte une liste déroulante qui permet de sélectionner chaque personne de la base de données ayant une correspondance ADN associée. Une fois une personne sélectionnée, ses correspondances sont répertoriées dans un tableau : le nom de la correspondance, sa relation avec la personne sélectionnée, la longueur totale de l’ADN partagé en centimorgans (cM), le nombre de segments partagés et la longueur du plus grand de ces segments.

Pour les correspondances déjà placées dans l’arbre, la colonne de relation affiche la relation enregistrée dans l’arbre (déterminée automatiquement à partir de la base de données Gramps). Pour les correspondances qui ne sont pas apparentées à la personne sélectionnée dans l’arbre, elle affiche la relation estimée à partir de l’ADN partagé, marquée par « ≈ ».

Cliquer sur une correspondance ouvre sa page, avec un résumé de l’ADN partagé, l’[estimation de la relation](#estimation-de-la-relation), un graphique de la relation dans l’arbre et la liste des segments. Chaque segment indique s’il se trouve du côté paternel ou maternel. Le côté peut être saisi manuellement (en indiquant `P` pour paternel ou `M` pour maternel dans une colonne nommée `Side` des données brutes) ou déterminé automatiquement à partir de l’ancêtre commun le plus récent. Le bouton de téléchargement situé à côté des segments les enregistre au format CSV accepté par la boîte de dialogue des correspondances.

## Estimation de la relation

L’ADN partagé ne constitue pas la preuve d’une relation particulière : la quantité d’ADN partagée par deux parents varie considérablement et différentes relations se chevauchent. Gramps Web affiche donc une plage de relations possibles avec leurs probabilités, calculées à partir du nombre et de la longueur des segments partagés (nécessite Gramps Web API 3.26 ou une version ultérieure).

Les relations sont regroupées par leur *degré* :

- **Parent ou enfant** et **Frère ou sœur germain(e)** sont affichés séparément.
- **Parent de degré 2** inclut les demi-frères et demi-sœurs, les grands-parents et petits-enfants, ainsi que les oncles, tantes, neveux et nièces.
- **Parent de degré 3** inclut les cousins germains, les arrière-grands-parents, les grands-oncles et grandes-tantes, ainsi que les demi-oncles et demi-tantes.
- Chaque degré supplémentaire correspond environ à une génération d’écart en plus ; par exemple, les cousins germains à une génération d’écart sont de degré 4 et les cousins issus de germains sont de degré 5. Le degré 9 et les degrés supérieurs sont regroupés sous la mention « 9+ ».

Les relations ayant le même degré partagent en moyenne à peu près la même quantité d’ADN ; l’ADN seul ne permet donc pas de les distinguer. Utilisez l’âge des personnes pour choisir entre elles : un parent de degré 2 âgé de 30 ans par rapport à une personne âgée de 60 ans est plus probablement une nièce ou un neveu qu’un grand-parent.

L’estimation est la plus fiable pour les parents proches. Pour les relations éloignées, les correspondances ne partagent que quelques segments et les probabilités s’étendent sur plusieurs degrés.

### Vérifier l’arbre par rapport à l’ADN

Si la correspondance est placée dans l’arbre, Gramps Web vérifie si l’ADN partagé est compatible avec la relation qui y est enregistrée. Si l’ADN est très improbable pour cette relation, une icône d’avertissement est affichée dans le tableau des correspondances ainsi qu’un avertissement sur la page de la correspondance. Le nombre entre parenthèses, par exemple « 1 : 500 », compare la probabilité que l’ADN corresponde à la relation enregistrée avec celle qu’il corresponde à la relation la plus probable.

Un avertissement est une raison d’examiner la situation plus attentivement, et non la preuve d’une erreur. Les causes courantes sont les suivantes :

- une erreur dans l’arbre, telle qu’un parent incorrect ;
- une filiation attribuée à tort, par exemple une adoption inconnue ou un père biologique différent ;
- des données de correspondances incomplètes, par exemple si seuls les segments dépassant un seuil élevé ont été copiés depuis le service de test ;
- des relations par plusieurs lignées, par exemple des personnes apparentées à la fois par leur mère et leur père (« effondrement de pedigree »), qui partagent plus d’ADN que prévu.

Les relations qui ne sont pas des relations biologiques, comme celles résultant d’une adoption, ne sont pas vérifiées.

## Modifier une correspondance

Pour modifier une correspondance, ouvrez sa page et cliquez sur le bouton de modification, ou appuyez sur `e`. Notez que vous pouvez modifier les données brutes, mais pas les personnes associées à la correspondance : si vous souhaitez modifier les personnes, vous devez supprimer la correspondance et en créer une nouvelle.

## Correspondances privées

Les boîtes de dialogue permettant d’ajouter et de modifier une correspondance comportent un bouton **Privée**. Une correspondance privée, y compris ses segments, est masquée pour les utilisateurs qui ne peuvent pas consulter les données privées. Les correspondances privées sont signalées par un cadenas pour tous les autres utilisateurs. Consultez [Données privées](../privacy/) pour plus d’informations sur la confidentialité.

## Travailler avec les données de correspondances dans Gramps Desktop

Les données de correspondances ADN sont stockées sous forme de note dans la base de données Gramps. Le format est compatible avec le module complémentaire [DNA Segment Map Addon](https://gramps-project.org/wiki/index.php/Addon:DNASegmentMapGramplet) disponible pour Gramps Desktop. Sa page wiki contient davantage d’informations sur l’obtention des données, leur interprétation et leur saisie dans Gramps.

:::note
Gramps Web API v2.8.0 a introduit des modifications permettant d’accepter une gamme plus étendue de données brutes de correspondances ADN, qui ne sont pas encore disponibles dans le module complémentaire Gramps Desktop. Celui-ci sera mis à jour à l’avenir afin de prendre également en charge les mêmes formats.
:::
