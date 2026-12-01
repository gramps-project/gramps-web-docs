---
title: 'Novembre 2026 : une nouvelle apparence, un assistant IA qui modifie votre arbre, et plus encore'
date: 2026-11-18
author: David Straub
description: Une apparence renouvelée, un assistant IA capable de modifier votre arbre, une édition simplifiée et un serveur qui nécessite un tiers de la mémoire.
---

Novembre a apporté l’une des plus importantes mises à jour de l’histoire de Gramps Web.
L’application bénéficie d’une **apparence renouvelée**, avec un nouveau menu et un champ de recherche, l’**assistant IA peut proposer des modifications** de votre arbre, et de nombreuses tâches courantes – modifier des événements, ajouter des étiquettes, filtrer, réorganiser – sont devenues plus simples.
En arrière-plan, l’image Docker du serveur fait **moins de la moitié de sa taille précédente** et un serveur inactif nécessite environ un tiers de la mémoire.

Cet article présente quatre versions de Gramps Web, de 26.11.0 à 26.11.3, ainsi que Gramps Web API 3.25 et 3.26.

## Une apparence renouvelée

![Page d’une personne avec le menu principal développé affichant le nom de l’arbre et la recherche de la barre d’application affichant les résultats pour « Windsor » pendant la saisie](/blog/gramps-web-november-2026/app-bar.png)

Le menu principal et la barre d’application supérieure ont été reconstruits, et le style de toute l’application a été renouvelé au passage.

- Le **menu** peut être réduit à une barre d’icônes et affiche le nom de l’arbre en haut.
- La **barre d’application** affiche le titre de la page actuelle.
- Le **champ de recherche** de la barre d’application affiche les résultats au fur et à mesure de votre saisie et peut être limité à certains types d’objets. Appuyez sur `s` pour y accéder.
- La **cloche** ouvre un menu contenant les tâches en cours et les dernières notifications – notamment une notification lorsque **d’autres utilisateurs modifient l’arbre**.
- Le tableau de bord comporte un en-tête avec le nom de l’arbre et une image d’accueil.

Si vous avez des commentaires sur cette nouvelle apparence, veuillez les partager dans [ce sujet du forum](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177).

## L’assistant IA peut modifier votre arbre

![Carte de modifications proposées par l’assistant, listant de nouveaux enregistrements avec des champs mis en évidence et un bouton Appliquer](/blog/gramps-web-november-2026/ai-proposal.png)

Jusqu’à présent, l’[assistant IA](../../../../../user-guide/chat/) pouvait uniquement répondre aux questions.
Désormais, il peut également proposer des modifications.
Supposons que vous trouviez une personne dans une source : collez-en une **capture d’écran** dans la conversation et demandez à l’assistant d’ajouter la personne et une citation.
L’assistant lit l’image, vérifie ce qui existe déjà dans votre arbre et affiche les modifications qu’il propose sous forme de carte sous sa réponse, en listant chaque enregistrement qu’il ajouterait, modifierait ou supprimerait.
Rien n’est enregistré tant que vous ne cliquez pas sur **Appliquer**, et les modifications peuvent être annulées comme toute autre modification.

L’assistant est également devenu plus efficace pour les questions nécessitant un filtrage, telles que « quels couples ont eu au moins cinq enfants ? ».

Les propositions et les images doivent toutes deux être activées par l’administrateur du serveur ; consultez la section [Remarques pour les administrateurs](#notes-for-administrators) ci-dessous.

## Une recherche plus rapide, plus légère et plus efficace

La partie serveur de Gramps Web a été considérablement allégée :

- L’image Docker fait environ **750 Mo** à télécharger, contre 1,95 Go auparavant.
- Un serveur inactif avec les paramètres par défaut utilise environ **0,6 Go de mémoire**, contre 1,8 Go auparavant.
- Les **listes** de personnes et d’événements sont environ 4 à 7 fois plus rapides sur les grands arbres, et le filtrage prend quelques secondes au lieu de plusieurs minutes.
- La **recherche** a été reconstruite de zéro. Elle est plus rapide et plus précise – « naissance » ne correspond plus à chaque personne – et trouve les types standard par leur nom dans votre langue ; ainsi, « Taufe » trouve les baptêmes en allemand.

Cela a été rendu possible par la suppression de la recherche sémantique, une fonctionnalité qui alimentait la première version de l’assistant IA, mais qui nécessitait beaucoup de ressources serveur.
L’assistant n’en a plus besoin.

## Une édition simplifiée

- **Glisser-déposer** pour réorganiser les lignes et les médias de la galerie en mode édition, avec un appui prolongé sur les écrans tactiles.
- Un **éditeur de dates** remanié explique chaque type de date et détecte les jours et mois invalides.
- Cliquez sur le **titre** d’une tâche, d’une source, d’un dépôt ou d’un objet multimédia pour le modifier directement dans l’en-tête.
- La modification d’un **événement** depuis la page d’une personne ou d’une famille modifie désormais l’événement lui-même, avec son type, sa date, sa description et son lieu. Une confirmation vous est demandée si d’autres personnes partagent l’événement.
- Sur la page d’un événement, les **participants** peuvent être ajoutés, supprimés et associés à un rôle différent ; leur lien avec l’événement peut avoir ses propres citations, notes et attributs.

## Travailler avec de nombreux objets

- Les objets sélectionnés dans les vues en liste peuvent être **étiquetés** et **rendus privés ou publics** en une seule fois, et **tout sélectionner** sélectionne tout ce qui correspond aux filtres actuels.
- Les [étiquettes](../../../../../user-guide/tags/) sont affichées dans tous les tableaux et dans les résultats de recherche.
- Les listes comportent **davantage de filtres**, par exemple les personnes par nom ou les sources par auteur, et les filtres avancés peuvent être enregistrés sur votre appareil.
- La [liste des tâches](../../../../../user-guide/tasks/) peut être filtrée et triée, et chaque ligne comporte un menu d’état.
- Les liens peuvent être ouverts dans un nouvel onglet.

## Confidentialité

Les événements, noms, attributs, adresses et autres éléments d’un enregistrement affichent désormais un **cadenas** lorsqu’ils sont [privés](../../../../../user-guide/privacy/), et leurs boîtes de dialogue de modification comportent un commutateur de confidentialité.
Un cadenas plein signifie que l’objet lui-même est privé ; un cadenas en contour signifie que seul le lien vers celui-ci est privé.
Les correspondances ADN et les données Y-ADN peuvent également être rendues privées.

## ADN

- Les [correspondances ADN](../../../../../user-guide/dna-matches/) affichent une **relation estimée** basée sur leurs segments communs, avec un avertissement lorsqu’elle ne correspond pas à la relation enregistrée dans l’arbre.
- Le [navigateur de chromosomes](../../../../../user-guide/chromosome-browser/) peut colorer les correspondances selon les ancêtres communs, ne masque plus les segments qui se chevauchent et peut être téléchargé au format SVG.
- La lignée [Y-ADN](../../../../../user-guide/y-dna/) comprend la lignée paternelle documentée de votre arbre, et chaque clade contient un lien vers l’arbre YFull.

## Importation et exportation

L’[importation](../../../../../administration/import/) dispose de sa propre page, et un arbre vide affiche un bloc **Commencer** qui y mène.
Les importations affichent leur progression, vous avertissent lorsque l’arbre contient déjà des personnes et indiquent ce qui n’a pas pu être importé – le rapport peut être copié ou téléchargé afin d’être partagé sur le forum.
Les importations GEDCOM 7 sont plus complètes et incluent désormais les témoins, les relations adoptives et nourricières, les résidences et les professions.
Les fichiers multimédias provenant d’autres programmes sont associés par nom de fichier ; ainsi, un chemin tel que `C:\Users\…\grandpa.jpg` trouve `grandpa.jpg` dans l’archive ZIP.

Les [exportations](../../../../../administration/export/) proposent un bouton **Télécharger** dès que le fichier est prêt.

## Aide dans l’application

Les écrans qui nécessitent des connaissances que l’interface ne peut pas fournir affichent désormais un **bouton d’aide** à côté de leur en-tête, qui ouvre la page correspondante de cette documentation dans votre langue.
La documentation comporte de nouvelles pages consacrées à l’[index de recherche](../../../../../administration/search-index/), à la [vérification et réparation](../../../../../administration/check-repair/) et aux [sauvegardes](../../../../../administration/backups/).

## Autres améliorations

- La vue des médias ouvre les médias dans la **visionneuse**, les vidéos reçoivent des miniatures, et les fichiers audio et vidéo sont lus dans la visionneuse, dans les articles de blog et dans les notes.
- La **carte historique** suit le curseur d’année en temps réel, son opacité peut être modifiée et elle peut être alignée plus précisément.
- La **chronologie** et la **carte** incluent les événements familiaux tels que les mariages.
- Le **diagramme des relations** ouvre un aperçu de la famille, et son degré de séparation n’est plus limité à 6.
- Les événements affichent le **nom historique** de leur lieu à la date de l’événement.
- Le **diagramme en éventail** utilise la couleur du nom de famille de naissance et ne manque plus de mémoire avec de nombreuses générations.
- La modification de votre mot de passe **vous laisse connecté** et vous déconnecte partout ailleurs.
- Une nouvelle connexion propose les méthodes de connexion associées à votre compte.

## Remarques pour les administrateurs

**Avec la configuration Docker standard, aucune action n’est nécessaire.**
L’index de recherche de chaque arbre est reconstruit en arrière-plan la première fois qu’il est ouvert ; les résultats de recherche peuvent donc être incomplets pendant un court moment après la mise à niveau.

Vous devez intervenir uniquement dans les cas suivants :

- **PostgreSQL antérieur à la version 12 :** mettez-le à niveau, car le nouvel index de recherche nécessite PostgreSQL 12 ou une version ultérieure.
- **Modèles Cohere, Hugging Face ou xAI pour l’assistant IA :** passez à un autre fournisseur. Les modèles Hugging Face restent utilisables via son point de terminaison compatible avec OpenAI.
- **Point d’entrée personnalisé :** exécutez `python3 -m gramps_webapi --config <config> user migrate`.
- **Installation avec pip :** `gramps-gedcom7` 0.6.0 ou une version ultérieure est requis.

Nouvelles options pour l’[assistant IA](../../../../../install_setup/chat/) :

- `LLM_ALLOW_WRITE_PROPOSALS` permet à l’assistant de proposer des modifications aux utilisateurs disposant de droits d’édition. Cela ajoute environ 3 300 jetons par requête pour ces utilisateurs.
- `LLM_VISION` doit être défini si votre modèle accepte les images. Chaque image compte comme une unité d’utilisation de l’IA.

Les options `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` et `VECTOR_EMBEDDING_API_KEY` sont ignorées et peuvent être supprimées.
Avec SQLite, vous pouvez supprimer `search_index.db` avant la mise à niveau afin de libérer de l’espace disque, puisqu’il sera de toute façon reconstruit.

La carte nécessite désormais un navigateur prenant en charge WebGL2.

Les images de publication de Gramps Web 26.11.3 contiennent Gramps Web API 3.26, dont plusieurs nouvelles fonctionnalités ont besoin. Si vous exécutez l’application et l’API séparément, mettez les deux à niveau.

## Remerciements

Ces versions contiennent largement plus de 100 demandes de fusion.
Un grand merci à toutes les personnes qui ont contribué au code, en particulier à celles qui l’ont fait pour la première fois :
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (première contribution),
[@igordutra](https://github.com/igordutra) (première contribution),
[@jayhemnani9910](https://github.com/jayhemnani9910) (première contribution),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (première contribution),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (première contribution),
[@pcc0x](https://github.com/pcc0x) (première contribution),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) et
[@thobgg](https://github.com/thobgg) (première contribution),
ainsi qu’à toutes les personnes qui traduisent sur [Weblate](https://hosted.weblate.org/projects/gramps-project/) et qui permettent à Gramps Web d’être disponible dans autant de langues.

## Toutes les modifications

La liste complète des modifications, avec des liens vers chaque demande de fusion, se trouve dans les notes de version sur GitHub :

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)
