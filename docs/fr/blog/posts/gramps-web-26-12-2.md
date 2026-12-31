---
title: 'Gramps Web 26.12.2 : des extensions pour tout le monde et un retour sur 2026'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2 active les extensions par défaut et ajoute un choix de formats de date. Nous revenons également sur 2026 et nous tournons vers Gramps 6.1.
---

La dernière version de l’année (je vous le promets !) active les **extensions** pour tout le monde et vous permet de choisir **la manière dont les dates sont affichées**.
C’est également le bon moment pour revenir sur 2026.

## Retour sur 2026

La communauté Gramps Web s’est beaucoup développée en 2026.
**58 personnes ont contribué au code**, soit trois fois plus que l’année précédente, et **environ 70 personnes ont travaillé sur les traductions**, dans plus de 35 langues et variantes régionales.
**Plus de 900 demandes de fusion** ont été intégrées à l’application et à son serveur, contre un peu moins de 200 en 2025.

Cette croissance s’explique principalement par deux raisons.
La première est que de plus en plus de personnes utilisent Gramps Web, et que certaines commencent à l’améliorer.
L’autre est **l’IA**.
Les assistants de programmation ont changé la manière dont beaucoup d’entre nous travaillent sur Gramps Web et ont grandement facilité les débuts, même pour les personnes qui n’avaient jamais travaillé avec le code auparavant.

Tout ce que nous avons construit ensemble cette année est visible dans toute l’application.
Vous pouvez maintenant [annuler des modifications](../../../../../user-guide/revisions/#undoing-a-revision) apportées à votre arbre, les [graphiques d’arbres généalogiques](../../../../../user-guide/tree/) et la [carte](../../../../../user-guide/map/) ont été améliorés de nombreuses façons, [Gramps Web Sync](../../../../../administration/sync/) dispose d’une nouvelle interface et un serveur inactif nécessite environ un tiers de la mémoire qu’il utilisait auparavant.
L’[assistant IA](../../../../../user-guide/chat/) intégré à l’application a également beaucoup appris : il peut maintenant proposer des modifications à votre arbre, lire des numérisations et des captures d’écran et expliquer comment utiliser Gramps Web.

Et aujourd’hui, le soir du Nouvel An, Gramps Web a atteint **2 000 étoiles sur GitHub**.
C’est une étape importante pour nous tous : celles et ceux qui écrivent du code, traduisent, signalent des bugs, répondent aux questions sur le forum ou parlent de Gramps Web à d’autres personnes.
Nous pouvons être fiers de ce que nous avons accompli ensemble !

## Extensions

Les extensions **ajoutent des fonctionnalités à Gramps Web** sans modifier Gramps Web lui-même.
Elles ont été introduites en avant-première pour les développeurs dans la version 26.12.0.
À partir de cette version, **les propriétaires d’arbres peuvent les installer** sans que l’administrateur du serveur ait besoin de les activer au préalable.
Si vous n’en installez aucune, rien ne change.

### Pourquoi des extensions ?

Une communauté grandissante produit plus d’idées qu’une seule application ne peut en accueillir.
Nombre d’entre elles sont intéressantes pour certains utilisateurs, mais chaque fonctionnalité intégrée à Gramps Web doit également être maintenue, traduite et comprise par tous les autres.

Les extensions permettent de donner vie à ces idées.
Leurs développeurs décident de ce que fait une extension et du moment où publier une nouvelle version, et ils s’en occupent eux-mêmes.
Et vous avez le choix : une extension proposant un autre type de graphique ou une autre façon de saisir des données n’est disponible que pour les personnes qui le souhaitent.

### Utiliser les extensions

Les extensions peuvent ajouter de nouvelles **pages**, **cartes de tableau de bord**, **graphiques d’arbres généalogiques** ou **sections** aux pages des personnes, des lieux et d’autres objets.
La [liste des extensions](../../../../../plugins/) présente celles qui sont déjà disponibles, et nous prévoyons qu’elle s’étoffe au cours des prochains mois.

Les propriétaires d’arbres peuvent installer des extensions dans **Paramètres > Extensions**, puis chaque utilisateur décide de les charger ou non.
Une extension peut lire et modifier tout ce que vous pouvez lire et modifier ; veuillez donc [lire ceci avant d’en installer une](../../../../../administration/plugins/#before-you-install-a-plugin).

### Pour les développeurs

Les graphiques et les sections des pages d’objets sont nouveaux dans cette version.
Les extensions peuvent désormais également enregistrer des paramètres, afficher des images de l’arbre et permettre aux utilisateurs de sélectionner une personne ou un autre objet dans la même boîte de dialogue que le reste de l’application.
Pour écrire votre propre extension, commencez par le [guide du développeur](../../../../../development/plugins/).
L’interface des extensions peut encore évoluer ; vous devrez donc peut-être adapter votre extension à une nouvelle version de Gramps Web.

### La suite

Nous étendrons les possibilités des extensions en fonction des besoins de leurs développeurs.
Nous examinerons également régulièrement si une extension devrait être intégrée à Gramps Web lui-même.
Mais surtout, nous avons hâte de découvrir vos idées !
Si vous en avez une ou si vous travaillez sur une extension, partagez-la sur le [forum](https://gramps.discourse.group/c/gramps-web/28).

## Nouvelles fonctionnalités et améliorations

### Des marqueurs plus grands pour les lieux associés à davantage d’événements

![Carte de l’est et du centre des États-Unis avec de petits et de grands marqueurs, le plus grand se trouvant au sud-ouest de Chicago](/blog/gramps-web-26-12-2/map-markers.png)

Sur la carte, la taille d’un [marqueur](../../../../../user-guide/map/#place-markers) indique désormais le nombre d’événements qui ont eu lieu à cet endroit ; les lieux les plus importants pour votre famille ressortent ainsi davantage.
Comme pour la carte thermique, seuls les événements correspondant aux filtres et au curseur temporel sont comptabilisés.
Cette fonctionnalité a été proposée par [@ehochwald](https://github.com/ehochwald).

### Autres changements

- **Format de date.** Vous pouvez désormais choisir [la manière dont les dates sont affichées](../../../../../user-guide/settings/#date-format), par exemple avec le nom du mois ou dans l’ordre habituel dans votre pays. Contribution de [@Nazivon](https://github.com/Nazivon).
- **Les liens vers une page fonctionnent lorsque vous êtes déconnecté.** Si un proche vous envoie un lien vers une personne ou une photo, vous accédez désormais à cette page après vous être connecté, et non plus à la page d’accueil. Contribution de [@kjiwa](https://github.com/kjiwa).
- **Citations et notes pour les associations.** Les associations entre personnes peuvent désormais avoir leurs propres citations et notes, et le lien entre une source et un dépôt peut avoir ses propres notes. Les onglets **Citations** et **Notes** répertorient désormais également celles qui sont associées aux noms, attributs et autres parties d’une fiche. Si vous supprimez une telle partie, les éléments qui seraient supprimés avec elle vous sont indiqués. Contribution de [@petermgrund](https://github.com/petermgrund).
- **Inviter des proches.** Lorsque vous [créez un compte](../../../../../administration/users/#invite-users) pour une personne, vous pouvez directement sélectionner qui elle est dans l’arbre. Cette personne devient alors sa personne d’accueil dès sa première connexion.
- **Noms complets des lieux dans les listes.** Les listes de personnes, de familles et d’événements affichent le nom complet des lieux, afin que vous puissiez distinguer les lieux portant le même nom. Contribution de [@Goldloli](https://github.com/Goldloli).
- **Résultats de recherche plus rapides**, en particulier pour les personnes ayant de nombreux événements et proches.
- **La suppression d’un parent ou d’un enfant** sur la page d’une personne met désormais également à jour la famille. Auparavant, la famille conservait sa partie du lien. Contribution de [@akysil](https://github.com/akysil).

## En route vers Gramps 6.1

La première version candidate de [Gramps 6.1](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1) est disponible, et l’une des prochaines versions de Gramps Web sera basée dessus.
La mise à niveau vers cette version **nécessitera une migration de la base de données**. Nous communiquerons les détails à l’avance.

## Notes pour les administrateurs

**Nous vous recommandons d’effectuer la mise à niveau**, car le composant serveur, l’API Gramps Web, inclut un correctif de sécurité depuis la version 3.27.3.
Avec la configuration Docker standard, aucune étape supplémentaire de mise à niveau n’est nécessaire.
Si vous exécutez l’application et l’API séparément, mettez les deux à niveau.

**Les extensions sont désormais activées par défaut**, mais aucune n’est installée tant qu’un propriétaire d’arbre n’en a pas installé une.
Pour les désactiver sur l’ensemble du serveur, définissez [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins) sur `false`.
Si votre serveur web envoie une politique de sécurité du contenu, celle-ci doit autoriser les extensions, comme indiqué à cet endroit.

## Merci

Un grand merci à toutes les personnes qui ont contribué du code à cette version :
[@akysil](https://github.com/akysil) (première contribution),
[@andrew-blake](https://github.com/andrew-blake) (première contribution),
[@ehochwald](https://github.com/ehochwald) (première contribution),
[@Goldloli](https://github.com/Goldloli) (première contribution),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (première contribution),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (première contribution),
[@Nazivon](https://github.com/Nazivon) et
[@petermgrund](https://github.com/petermgrund),
ainsi qu’à toutes les personnes qui traduisent sur [Weblate](https://hosted.weblate.org/projects/gramps-project/).

Bonne année !

## Tous les changements

La liste complète des changements, avec des liens vers chaque demande de fusion, se trouve dans les [notes de version sur GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2).
