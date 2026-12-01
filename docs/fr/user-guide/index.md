---
title: Guide de l’utilisateur
description: 'Comment utiliser Gramps Web : naviguer dans l’interface, consulter la page d’accueil et installer Gramps Web comme application.'
---

Cette section décrit les fonctionnalités disponibles pour les utilisateurs de Gramps Web.

:::note[Certaines fonctionnalités ne sont pas disponibles ?]
Gramps Web utilise un système d’autorisations basé sur les rôles. Certaines fonctionnalités – telles que la modification des données, la gestion des étiquettes ou l’affichage des enregistrements privés – sont uniquement disponibles pour les utilisateurs disposant d’autorisations suffisantes. Vous pouvez vérifier votre rôle actuel dans les [Paramètres utilisateur](settings/). Si vous avez besoin de davantage d’accès, contactez le propriétaire de votre arbre ou votre administrateur. Consultez [Système des utilisateurs](../install_setup/users/) pour obtenir une description de tous les rôles.
:::

## Naviguer dans l’interface

### Navigation principale

La barre latérale (ou le menu hamburger sur mobile) est le principal moyen de passer d’une section à l’autre :

- **Accueil** – le tableau de bord (voir ci-dessous)
- **Blog** – récits d’histoire familiale rédigés sous forme d’articles de blog
- **Arbre généalogique** – arbres généalogiques interactifs
- **Chronologie** – vue chronologique des événements de l’arbre (nécessite une version suffisamment récente de l’API Gramps Web)
- **Carte** – vue géographique des lieux de l’arbre
- **ADN** – outils d’analyse des correspondances ADN
- **Listes** – parcourir tous les objets de chaque type : personnes, familles, événements, lieux, sources, citations, dépôts, notes
- **Médias** – parcourir tous les fichiers multimédias (photos, documents, etc.)
- **Assistant** – assistant de conversation IA (s’il est activé par l’administrateur)
- **Historique** – objets récemment modifiés
- **Signets** – vos signets enregistrés
- **Tâches** – tâches de recherche
- **Rapports** – générer des rapports
- **Exporter** – exporter l’arbre généalogique
- **Révisions** – historique complet des transactions (visible par les membres et les utilisateurs ayant un rôle supérieur)

:::note
Les étiquettes ne sont plus gérées depuis la barre latérale – leur gestion a été déplacée dans les [Paramètres d’administration](../administration/settings/#tags) (propriétaire/administrateur uniquement). Consultez [Étiquettes](tags/) pour savoir comment les étiquettes sont utilisées.
:::

### Barre d’application supérieure

La barre située en haut de chaque page contient :

- **Ajouter** (icône plus, visible pour les contributeurs et les utilisateurs ayant un rôle supérieur) – ouvre un menu permettant de créer un nouvel objet : personne, famille, événement, lieu, source, citation, dépôt, note, objet multimédia ou tâche
- **Rechercher** (loupe) – ouvre la page de recherche
- **Cloche** – ouvre les [notifications](notifications/), notamment les modifications effectuées par d’autres utilisateurs et les tâches en arrière-plan terminées
- **Icône utilisateur** – ouvre le menu des paramètres : Paramètres utilisateur, Administration (propriétaires uniquement), Gérer les utilisateurs (propriétaires uniquement), Informations système

## La page d’accueil (tableau de bord)

Le tableau de bord s’affiche lors de votre première connexion. Il comporte deux colonnes :

**Colonne de gauche :**

- **Carte de la personne d’accueil** – affiche le nom, la photo (si disponible) et les informations principales de la personne d’accueil que vous avez choisie, avec un lien vers son profil complet et une navigation rapide vers l’arbre généalogique. Cliquez sur le bouton **Définir la personne d’accueil** de la carte pour rechercher et sélectionner une autre personne.
- **Anniversaires** – prochains anniversaires de naissance et de mariage de l’arbre, en fonction de la date du jour.
- **Modifications récentes** – courte liste des objets les plus récemment modifiés, utile pour suivre les modifications collaboratives.

**Colonne de droite :**

- **Articles de blog récents** – dernières entrées du [blog](blog/), s’il en existe.
- **Statistiques** – récapitulatif du nombre d’objets dans l’arbre (nombre de personnes, familles, événements, etc.).

Tant que l’arbre est vide, le tableau de bord masque les panneaux qui n’auraient rien à afficher et présente à la place une carte **Pour commencer** aux utilisateurs disposant d’autorisations de modification : elle propose d’abord de créer une personne ou d’importer un fichier d’arbre généalogique, puis, dès que des personnes existent, de les relier en créant une famille. La carte disparaît dès que l’arbre contient une famille.

Si l’administrateur de l’arbre a configuré une **note de la page d’accueil** et/ou une **image de la page d’accueil**, celles-ci sont affichées bien en évidence au-dessus des colonnes principales. Lorsque les deux sont configurées, l’image apparaît à côté du texte de la note. Consultez les [Paramètres d’administration](../administration/customization/) pour savoir comment les configurer.

:::tip
Si l’arbre est vide et que vous disposez d’autorisations de modification, le tableau de bord affiche une invite « Pour commencer » avec des boutons permettant d’ajouter votre première personne ou d’importer un fichier d’arbre généalogique.
:::

## Installer Gramps Web comme application

Gramps Web est une application web progressive (PWA), ce qui signifie que votre navigateur peut l’installer avec vos autres applications au lieu de la conserver dans un onglet de navigateur. Elle dispose alors de sa propre icône et s’ouvre dans sa propre fenêtre, sans barre d’adresse ni barres d’outils du navigateur.

La procédure d’installation dépend de votre navigateur :

- **Android (Chrome)** – ouvrez le menu et choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».
- **iOS/iPadOS (Safari)** – touchez le bouton de partage et choisissez « Ajouter à l’écran d’accueil ».
- **Ordinateur (Chrome, Edge)** – cliquez sur l’icône d’installation à l’extrémité droite de la barre d’adresse ou utilisez l’entrée « Installer » du menu du navigateur.
- **Ordinateur (Firefox, Safari)** – l’installation n’est pas prise en charge ; utilisez un onglet ou une fenêtre de navigateur standard.

Le fonctionnement de Gramps Web ne change pas et aucune donnée n’est stockée différemment : il s’agit de la même application, simplement présentée comme une application autonome.

:::note
Gramps Web doit toujours pouvoir accéder à votre serveur pour afficher vos données ; une application installée ne vous permet donc pas de consulter votre arbre généalogique hors ligne.
:::
