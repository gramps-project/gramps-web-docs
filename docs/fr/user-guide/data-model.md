---
title: Comment Gramps organise les données
description: Comment Gramps et Gramps Web organisent un arbre généalogique sous forme de personnes, familles, événements, lieux et sources liés, et comment saisir les dates.
---

Gramps Web stocke un arbre généalogique non pas sous forme de graphique, mais sous forme d’objets distincts – personnes, familles, événements, lieux, sources, etc. – qui sont liés les uns aux autres. Une fois que vous savez comment ces objets s’articulent, la saisie des données devient prévisible : tout élément auquel vous souhaitez établir un lien doit d’abord exister.

Gramps Web utilise le même modèle de données que Gramps Desktop, donc tout ce qui figure sur cette page s’applique aux deux applications.

## Les éléments constitutifs

| Objet | Ce qu’il représente | Exemples |
|---|---|---|
| Personne | Un individu | Vous, votre grand-mère |
| Famille | Un couple, leurs enfants, ou les deux | Vos parents et leurs enfants |
| Événement | Quelque chose qui s’est produit, avec une date et un lieu | Naissance, mariage, recensement, émigration |
| Lieu | Un emplacement géographique | Un village, une paroisse, un pays |
| Source | Un document ou un ensemble d’informations | Un registre paroissial, un recensement, un livre |
| Citation | Une référence précise dans une source | Page 12, entrée 3 du registre paroissial |
| Dépôt | L’endroit où une source est conservée | Une archive, une bibliothèque, un site web |
| Note | Du texte libre | Une transcription, des remarques de recherche |
| Objet multimédia | Un fichier | Une photo, un certificat numérisé |

Chaque type d’objet possède sa propre liste dans Gramps Web ; consultez [Listes](../lists/).

## Personnes et familles

Les parents et les enfants ne sont pas liés directement entre eux, mais par l’intermédiaire d’une **famille**. Une famille peut compter jusqu’à deux partenaires et un nombre quelconque d’enfants :

- Vos parents et vous êtes liés par la famille dans laquelle vous êtes un enfant.
- Vos frères et sœurs sont les autres enfants de cette même famille.
- Vous et votre conjoint formez une autre famille, dans laquelle vous êtes un partenaire, avec vos enfants.

Une personne peut être un enfant dans une famille et un partenaire dans plusieurs autres. Chaque enfant a une relation avec chacun de ses parents, comme biologique, adopté ou enfant d’un conjoint, et chaque famille possède un type de relation, comme mariés ou union civile.

C’est pourquoi « ajouter des parents » à une personne signifie ajouter cette personne comme enfant à une famille – ce que le [graphique de l’arbre](../tree-edit/) fait pour vous en une seule étape.

## Événements

Une naissance, un décès ou un mariage n’est pas un champ d’une personne, mais un **événement** distinct, avec un type, une date, un lieu et une description. Les personnes sont liées à un événement par un **rôle** : la personne dont c’est la naissance possède le rôle « Principal », tandis qu’une autre personne peut être liée au même événement en tant que témoin.

Les événements qui concernent un couple, comme un mariage, appartiennent à la famille plutôt qu’à l’un ou l’autre des partenaires. Un événement peut également être partagé par plusieurs personnes – par exemple un recensement listant tout un ménage – au lieu d’être saisi une fois par personne.

Cela a des conséquences sur la modification. L’événement lui-même – son type, sa date, son lieu et sa description – est le même pour toutes les personnes qui y sont liées ; modifier un événement partagé depuis la page d’une personne le modifie donc pour toutes les personnes concernées. La boîte de dialogue de modification répertorie donc d’abord les autres participants, et les champs deviennent modifiables uniquement après avoir sélectionné **Modifier pour tout le monde**. Ce qui appartient au lien d’une personne avec l’événement – le rôle, ainsi que les citations, notes et attributs qui ne s’appliquent qu’à cette personne – se modifie sur la page de l’événement, dans l’onglet **Participants**, en mode modification. Vous pouvez également y ajouter et supprimer des participants. Par exemple, le rôle d’un parrain ou d’une marraine et la note « signé d’une marque » appartiennent au lien de cette personne avec le baptême, et non au baptême lui-même.

La même règle s’applique aux autres éléments d’un enregistrement. Les noms, attributs, adresses, le lien entre un enfant et sa famille et le lien vers un objet multimédia peuvent avoir leurs propres citations et notes – par exemple, une citation pour un nom qui ne figure que dans une seule source. Ajoutez-les dans la boîte de dialogue de modification de la ligne ; pour un lien multimédia, utilisez le crayon sur sa vignette dans la galerie.

## Objets partagés : lieux et sources

Les lieux, sources, citations, dépôts, notes et objets multimédias existent indépendamment, et un nombre quelconque d’autres objets peut faire référence au même objet. Cela entraîne quelques conséquences :

- **Créez une fois, sélectionnez plusieurs fois.** Le village où dix de vos ancêtres sont nés constitue un seul lieu, sélectionné dans dix événements de naissance. Si vous corrigez son nom ou ses coordonnées, la correction s’applique partout.
- **Créez-le avant de le sélectionner.** Les formulaires de Gramps Web permettent de sélectionner des lieux et des sources qui existent déjà. Créez d’abord un nouveau lieu ou une nouvelle source à l’aide du bouton **+** (Ajouter) dans la barre d’application supérieure.
- **Les lieux sont imbriqués.** Un lieu peut être contenu dans un lieu plus grand – un village dans un département, le département dans un pays – afin que vous n’ayez pas à répéter toute la hiérarchie pour chaque village.
- **Les sources et les citations sont distinctes.** Une source est le registre paroissial dans son ensemble ; une citation est l’entrée précise qui étaye un fait, avec sa page, sa date et votre degré de confiance. Plusieurs citations peuvent pointer vers la même source.

Si vous avez créé par erreur deux fois le même lieu ou la même source, vous pouvez [fusionner les doublons](../lists/#merge).

## Modifier la page d’un objet

Sur la page d’une source, d’un dépôt ou d’un objet multimédia, cliquez sur le titre en mode modification pour le changer (pour un objet multimédia, il s’agit de sa description). Appuyez sur Entrée, cliquez sur ✓ ou cliquez ailleurs pour enregistrer ; appuyez sur Échap ou cliquez sur ✕ pour annuler.

La plupart des listes de la page d’un objet conservent l’ordre que vous leur donnez, par exemple les événements, noms, attributs, adresses, citations ou enfants d’une famille. En mode modification, sélectionnez une ligne et déplacez-la à l’aide des boutons vers le haut et vers le bas, ou faites-la glisser vers sa nouvelle position : avec la souris, appuyez sur la ligne et déplacez-la ; sur un écran tactile, appuyez sur la ligne et maintenez-la jusqu’à ce qu’elle soit saisie. Appuyez sur Échap pendant le déplacement pour annuler. Les éléments multimédias de la galerie peuvent être réordonnés de la même manière ; consultez [Photos de profil](../media/#profile-pictures).

## La personne de référence

La personne de référence est la personne à partir de laquelle commencent les graphiques de l’arbre généalogique et le point de départ par défaut des rapports. Consultez [Première connexion](../first-login/) pour savoir comment la définir.

:::note[Différent de Gramps Desktop]
Dans Gramps Desktop, la personne de référence est enregistrée dans la base de données de l’arbre généalogique ; elle est donc la même pour toute personne qui ouvre cette base de données. Gramps Web ne l’utilise pas. À la place, la personne de référence est enregistrée dans votre navigateur, séparément pour chaque arbre : elle n’est pas partagée avec les autres utilisateurs et ne vous suit pas dans un autre navigateur ou sur un autre appareil. Après avoir importé un arbre depuis Gramps Desktop, ou lorsque vous utilisez Gramps Web sur un autre appareil, vous devez la définir à nouveau.
:::

## Un ordre recommandé

Lorsque vous saisissez manuellement une nouvelle famille, cet ordre vous évite de passer constamment d’un formulaire à l’autre :

1. **Lieux et sources.** Créez les lieux dont vous avez besoin et, si vous consignez les sources, la source que vous utilisez.
2. **Personnes.** Ajoutez les personnes avec leurs dates et lieux de naissance et de décès. Le plus rapide est d’utiliser le mode modification du graphique Arbre généalogique, qui crée les familles pour vous – consultez [Commencer un nouvel arbre](../start-tree/) et [Modifier l’arbre généalogique](../tree-edit/).
3. **Événements supplémentaires.** Ouvrez une famille (par exemple depuis l’onglet Relations d’une personne) pour ajouter le mariage, et la page d’une personne pour ajouter d’autres événements.
4. **Citations.** Dans l’onglet Citations de sources de la personne, de l’événement ou de tout autre objet étayé par une source, ajoutez une nouvelle citation, sélectionnez la source et saisissez la page.
5. **Notes et éléments multimédias.** Joignez des transcriptions, des photos et des numérisations – consultez [Ajouter des fichiers multimédias](../media/).

## Saisir les dates

Une date est saisie dans des champs distincts pour l’année, le mois et le jour, qui peuvent également être remplis à l’aide d’un sélecteur de date. Laissez de côté les éléments que vous ne connaissez pas : une année seule constitue une date valide.
Au lieu de deviner un jour exact, décrivez ce que vous savez réellement en choisissant le type de date à l’aide des pastilles situées au-dessus des champs. Une indication sous les pastilles explique le type sélectionné :

| Ce que vous savez | Type | Exemple |
|---|---|---|
| La date exacte, ou une partie de celle-ci | Régulière | 12 mars 1850, ou simplement 1850 |
| Une date approximative | Environ | environ 1850 |
| Une limite | Avant, Après | avant 1900 |
| La date se situe quelque part dans une période | Intervalle | entre 1850 et 1855 (champs « Au plus tôt » et « Au plus tard ») |
| Quelque chose a duré pendant une période | Durée | de 1850 à 1855 |

Pour une Durée, l’une ou l’autre des deux dates (« De » et « À ») peut être laissée vide ; « à partir de 1850 » ou « jusqu’en 1855 » constitue donc une Durée avec une seule date.

Les champs **Qualité** et **Calendrier** se trouvent sous **Plus d’options**, qui s’ouvre automatiquement lorsqu’une date utilise l’un ou l’autre. La qualité indique comment vous êtes parvenu à une date : « Estimée » pour une estimation éclairée, « Calculée » pour une date déduite d’autres informations, comme une année de naissance calculée à partir d’un âge au décès.

:::caution[Les dates « environ » et estimées couvrent 50 ans de part et d’autre]
Lorsque Gramps compare des dates, il traite une date de type « environ » – ainsi que toute date dont la qualité est « Estimée » – comme un intervalle allant de 50 ans avant à 50 ans après la date indiquée. Par exemple, filtrer la liste des personnes pour celles nées entre 1840 et 1860 renvoie également une personne née « environ 1880 », car cette date est considérée comme couvrant la période de 1830 à 1930. De la même manière, « avant » et « après » sont considérés comme s’étendant jusqu’à 50 ans avant ou après la date.

Cela peut produire des résultats surprenants ; utilisez donc « environ » et « Estimée » uniquement lorsque vous ne pouvez pas restreindre davantage la date. Si vous connaissez une période plus courte, un Intervalle tel que « entre 1878 et 1882 » est plus précis.
:::

Le calendrier vous permet de saisir une date dans le calendrier utilisé dans le document original, comme le calendrier julien, au lieu de la convertir vous-même.
