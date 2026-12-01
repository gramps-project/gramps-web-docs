---
title: Modifier l’arbre généalogique
description: Comment ajouter des parents, des enfants, des conjoints et des frères et sœurs directement dans le graphique de l’arbre généalogique de Gramps Web.
---

La vue Arbre des ancêtres offre un moyen rapide de créer et d’étendre la structure de votre arbre généalogique directement depuis le graphique, sans quitter la vue de l’arbre.

:::note
La modification de l’arbre est disponible dans les onglets Arbre des ancêtres, Arbre des descendants, Graphique en sablier et Graphique des relations. Elle n’est pas disponible dans le Graphique en éventail. Seuls les utilisateurs disposant du rôle Éditeur ou d’un rôle supérieur peuvent l’utiliser.
:::

## Entrer en mode modification et le quitter

Les utilisateurs disposant des autorisations de modification voient un bouton flottant représentant un crayon (en bas à droite) sur les pages de graphiques prises en charge. Cliquez dessus pour entrer en mode modification, ou appuyez sur le raccourci clavier `e` [raccourci clavier](../shortcuts/). La barre d’application affiche un indicateur de mode modification.

Chaque modification (ajout ou association d’une personne) est enregistrée immédiatement dans la base de données lorsque vous la confirmez dans la boîte de dialogue. Pour quitter le mode modification, cliquez sur le bouton de fermeture dans la barre d’application ou passez à un autre onglet de graphique.

:::note
Le passage à un autre onglet de graphique fait automatiquement quitter le mode modification.
:::

## Ajouter un membre de la famille

En mode modification, chaque fiche de personne du graphique affiche un petit bouton **+**. Cliquez dessus pour ouvrir la boîte de dialogue **Ajouter un membre de la famille** correspondant à cette personne, avec une ou deux icônes pour chaque relation disponible :

- **Père** – affiché uniquement si la personne n’a pas encore de père dans sa famille parentale principale
- **Mère** – affiché uniquement si la personne n’a pas encore de mère dans sa famille parentale principale
- **Enfant**
- **Conjoint**

Chaque relation propose deux options côte à côte :

- **Icône de lien** – associer une personne existante déjà présente dans la base de données
- **Icône +** – créer une personne entièrement nouvelle

## Associer une personne existante

Choisissez l’icône de lien et recherchez la personne par son nom. Sélectionnez-la dans les résultats pour créer le lien familial.

Pour un **enfant**, vous pouvez également définir le type de relation avec le père et la mère (Naissance, Adopté, Enfant d’un beau-parent, etc.).

Pour un **conjoint**, vous pouvez définir le type de relation familiale (Marié, Union civile, Inconnu, etc.).

## Créer une personne

Choisissez l’icône + pour ouvrir un formulaire de création minimal. Les champs disponibles sont les suivants :

- **Nom** (prénom et nom)
- **Sexe** (Inconnu, Homme, Femme, Autre)
- **Date et lieu de naissance**
- **Date et lieu de décès**

La nouvelle personne est enregistrée et immédiatement associée à la personne sélectionnée dans le graphique.

## Limitations

La vue de modification de l’arbre sert à créer rapidement l’ossature d’un arbre généalogique. Utilisez la page de détails de la personne pour tout ce qui dépasse les informations de base : citations, notes, médias, attributs, noms alternatifs, détails d’événements existants, familles parentales multiples (seule la famille principale est accessible ici) et gestion de plusieurs conjoints.

Utilisez **Détails de la personne** (l’icône de fiche de compte dans la barre d’outils) pour accéder directement à la vue de modification complète de la personne actuellement centrée.
