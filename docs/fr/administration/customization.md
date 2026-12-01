---
title: Personnaliser l’arbre
description: Comment les propriétaires d’un arbre modifient le nom, les couleurs, le titre de l’application et la page d’accueil d’un arbre Gramps Web pour tous les utilisateurs.
---

Les propriétaires et les administrateurs d’un arbre peuvent adapter le nom et l’apparence de l’arbre, ainsi que sa page d’accueil, pour tous les utilisateurs. Ces paramètres se trouvent dans les sections **Paramètres de l’arbre** et **Personnalisation** des [paramètres d’administration](../settings/).

## Nom de l’arbre généalogique

:::note
Le changement de nom de l’arbre ne fonctionne que dans une [configuration multi-arbres](../../install_setup/multi-tree/) ou lorsque `TREE_ID` est explicitement défini dans la [configuration du serveur](../../install_setup/configuration/). Dans une installation par défaut à arbre unique sans `TREE_ID` défini, cette opération génère une erreur.
:::

Cette option permet de modifier le nom de la base de données de l’arbre généalogique Gramps sous-jacent. Saisissez un nouveau nom et cliquez sur **Renommer** pour appliquer la modification.

:::tip
Si vous souhaitez uniquement modifier le nom affiché dans la barre de l’application sans renommer la base de données, utilisez plutôt le paramètre [Titre de l’application](#app-title).
:::

## Informations sur le chercheur

Définissez le nom, l’adresse et les coordonnées du chercheur principal. Ces informations sont intégrées aux exportations (par exemple, aux fichiers GEDCOM).

## Couleurs du thème

Définissez une **couleur primaire** et une **couleur d’accentuation** personnalisées pour l’interface Gramps Web. Ces couleurs sont appliquées à tous les utilisateurs de cet arbre et prennent effet immédiatement après l’enregistrement.

Utilisez les sélecteurs de couleur pour choisir les couleurs, puis cliquez sur **Enregistrer**. Cliquez sur **Réinitialiser** pour rétablir les valeurs par défaut.

## Titre de l’application

Définissez un titre personnalisé pour l’application. S’il est défini, celui-ci remplace le nom de l’arbre généalogique dans la barre de titre du navigateur et dans la barre supérieure de l’application.

Saisissez un titre et cliquez sur **Enregistrer**. Laissez le champ vide pour utiliser la valeur par défaut (le nom de l’arbre généalogique).

## Note de la page d’accueil

Sélectionnez un objet **Note** Gramps à afficher sur la page d’accueil du tableau de bord. Le contenu de la note est affiché sous les colonnes principales du tableau de bord et est visible par tous les utilisateurs ayant accès à l’arbre.

Utilisez le sélecteur d’objets pour rechercher et sélectionner une note, puis enregistrez. Cliquez sur **Supprimer** pour effacer la note actuelle de la page d’accueil.

## Image de la page d’accueil

Sélectionnez un objet **Média** Gramps à afficher comme image sur la page d’accueil du tableau de bord. Lorsqu’elle est associée à une note de la page d’accueil, l’image apparaît à côté du texte de la note. Sans note, seule l’image est affichée.

Utilisez le sélecteur d’objets pour rechercher et sélectionner un objet média, puis enregistrez. Cliquez sur **Supprimer** pour effacer l’image actuelle de la page d’accueil.

## Paramètres d’exportation/importation

Les paramètres au niveau de l’arbre (titre de l’application, couleurs du thème, note/image de la page d’accueil, etc.) peuvent être exportés sous forme de fichier JSON à des fins de sauvegarde ou pour être copiés vers une autre instance de Gramps Web.

- Cliquez sur **Exporter les paramètres** pour télécharger les paramètres actuels sous forme de fichier JSON.
- Cliquez sur **Importer les paramètres de l’arbre** pour importer un fichier JSON précédemment exporté et appliquer les paramètres.
