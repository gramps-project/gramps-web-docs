---
title: Listes
description: Comment trier, filtrer, supprimer, étiqueter et fusionner des objets dans les vues en liste de Gramps Web, y compris les filtres avancés et enregistrés.
---

Chaque type d’objet dans Gramps Web possède une vue en liste : personnes, familles, événements, lieux, sources, citations, dépôts, notes et médias. Elles fonctionnent toutes de la même manière et partagent les mêmes outils pour trier, filtrer et modifier plusieurs objets à la fois.

## Tri et pagination

Cliquez sur un en-tête de colonne pour trier selon cette colonne ; cliquez de nouveau dessus pour inverser l’ordre. Le tri est effectué par le serveur : il s’applique donc à l’ensemble de la liste, et pas uniquement à la page que vous consultez.

Les longues listes sont réparties sur plusieurs pages. Utilisez les commandes de pagination en bas pour passer de l’une à l’autre.

Sur les écrans étroits, le tableau adopte automatiquement une mise en page compacte, afin que les vues en liste restent utilisables sur un téléphone.

## Choix des colonnes

Cliquez sur l’icône d’engrenage à l’extrémité droite de la barre d’outils située au-dessus de la liste pour ouvrir la boîte de dialogue **Colonnes**. Cochez ou décochez une colonne pour l’afficher ou la masquer. **Réinitialiser** restaure la sélection par défaut pour cette liste.

Au moins une colonne doit rester visible : la dernière colonne restante ne peut donc pas être décochée.

En plus des colonnes par défaut, chaque liste propose une colonne **Étiquettes** et, pour les utilisateurs qui peuvent consulter les enregistrements privés, une colonne **Confidentialité** qui affiche un cadenas pour chaque objet privé. Si vous avez déjà modifié la sélection des colonnes d’une liste, les nouvelles colonnes telles que **Étiquettes** ne sont pas ajoutées automatiquement ; cochez-les dans la boîte de dialogue.

Votre sélection de colonnes est mémorisée pour chaque type d’objet et chaque arbre généalogique. Elle est stockée dans votre navigateur : elle n’est donc pas visible par les autres utilisateurs, mais elle ne vous suit pas non plus lorsque vous utilisez un autre navigateur ou appareil.

## Filtrage

Cliquez sur le bouton **filtre** pour ouvrir le panneau de filtrage. Celui-ci propose trois méthodes de filtrage, qui peuvent être combinées :

- **Filtres prédéfinis** dans des sections réductibles qui dépendent du type d’objet. Pour les personnes, par exemple, vous pouvez filtrer par nom, année de naissance, année de décès, diverses propriétés de personne, nombre d’associations, étiquettes, et selon qu’un objet est privé ou public. Les familles peuvent être filtrées par le nom du père, de la mère ou d’un enfant, les sources par auteur, et les lieux et dépôts par leur type.
- **Filtre avancé** – un générateur de conditions pour les filtres que les filtres prédéfinis ne peuvent pas exprimer, décrit [ci-dessous](#filtre-avancé).
- **GOQL** – un champ de texte destiné à une expression dans le [langage de requête des objets Gramps](../goql/), avec coloration syntaxique. Saisissez l’expression et appuyez sur Entrée ou cliquez sur **Appliquer**. Si l’expression n’est pas valide, le champ est marqué comme comportant une erreur. Une expression s’applique en plus des autres filtres.

Les filtres actifs sont affichés sous forme de pastilles sur une ligne située sous la barre d’outils. Supprimez un filtre individuel en cliquant sur le bouton d’effacement de sa pastille, ou utilisez **Effacer tous les filtres** pour tous les supprimer en une seule fois.

### Filtre avancé

Cliquez sur **Filtre avancé** en bas du panneau de filtrage pour ouvrir le générateur de conditions. Ses conditions correspondent aux règles de filtrage connues de Gramps Desktop, telles que « Personnes avec le &lt;nom&gt; » ou « Ancêtres de &lt;personne&gt; ».

- Cliquez sur **Ajouter une condition** pour choisir une règle. Les règles sont regroupées par catégories et peuvent être recherchées par nom ou par description.
- Renseignez les paramètres de la règle. Chaque paramètre possède un champ correspondant, par exemple un champ de date, un sélecteur d’étiquette ou un sélecteur d’objet pour une personne ou un lieu.
- Choisissez comment les conditions d’un groupe sont combinées : **Toutes les conditions**, **Au moins une condition** ou – via le menu situé à côté – **Exactement une condition**.
- Cliquez sur **Ajouter un groupe** pour ajouter un groupe de conditions à l’intérieur d’un autre groupe, avec son propre mode de combinaison.
- Sélectionnez **Pas** sur une condition ou un groupe pour l’inverser.

Cliquez sur **Appliquer** pour filtrer la liste.

Les filtres prédéfinis et l’expression GOQL actifs lorsque vous ouvrez le générateur y apparaissent sous forme de conditions. Une expression GOQL peut également être ajoutée comme condition indépendante, par exemple pour combiner plusieurs expressions avec **Au moins une condition**. Si le filtre que vous créez peut être exprimé avec les filtres prédéfinis, il est affiché avec ceux-ci après son application. Sinon, il apparaît sous la forme d’une seule pastille **Filtre avancé**, et le panneau de filtrage propose un bouton **Modifier** pour rouvrir le générateur.

:::note
Les règles qui font référence à des filtres personnalisés enregistrés dans Gramps Desktop ne sont pas disponibles dans le générateur. Les règles sont affichées dans votre langue avec Gramps Web API 3.24 ou version ultérieure.
:::

#### Filtres enregistrés

Pour réutiliser un filtre que vous avez créé, cliquez sur **Enregistrer** dans le générateur de conditions et donnez-lui un nom. Un enregistrement sous un nom existant remplace ce filtre. La section **Filtres enregistrés** du générateur répertorie les filtres enregistrés pour le type d’objet actuel ; choisissez-en un pour le charger dans le générateur, où vous pouvez le modifier avant de cliquer sur **Appliquer**.

Les filtres enregistrés sont stockés dans votre navigateur, pour chaque arbre généalogique et type d’objet. Ils ne sont donc pas disponibles pour les autres utilisateurs ni sur vos autres appareils.

Un filtre enregistré peut cesser de fonctionner lorsque l’arbre est modifié, par exemple s’il fait référence à une personne qui a depuis été supprimée (le sélecteur d’objet affiche alors « Introuvable »). Un tel filtre ne peut pas être appliqué ni enregistré tant que la condition n’est pas corrigée.

## Sélection d’objets et opérations groupées

Les utilisateurs disposant des autorisations de modification voient un bouton **Sélectionner** à côté du bouton de filtrage. Cliquez dessus pour passer en mode sélection, ce qui ajoute une case à cocher à chaque ligne.

Cochez les objets souhaités ; une barre d’outils apparaît alors, indiquant le nombre d’objets sélectionnés, ainsi qu’une liste déroulante **Action** et un bouton **Appliquer**.

La case à cocher dans l’en-tête du tableau sélectionne tous les objets de la page actuelle. Si davantage d’objets correspondent aux filtres actuels, la barre d’outils propose ensuite **Tout sélectionner (N)**, ce qui sélectionne les N objets correspondants sur toutes les pages. Décocher une ligne, changer de page ou modifier les filtres, ou quitter le mode sélection met fin à cette sélection.

### Suppression

Sélectionnez un ou plusieurs objets, choisissez **Supprimer**, puis cliquez sur **Appliquer**. Une boîte de dialogue de confirmation vous demande de confirmer l’opération et vous avertit qu’elle ne peut pas être annulée.

La suppression de plus de dix objets s’exécute comme une tâche en arrière-plan. Sa progression est affichée à côté du bouton **Appliquer** et dans les [Notifications](../notifications/), et la liste est rechargée une fois l’opération terminée.

:::tip
Les suppressions sont consignées dans l’[historique des révisions](../revisions/) comme toute autre modification ; une suppression groupée effectuée par erreur peut donc être annulée en annulant la transaction correspondante.
:::

### Étiquettes et confidentialité

Les actions **Ajouter une étiquette**, **Supprimer une étiquette** et **Confidentialité** modifient tous les objets sélectionnés en une seule fois (nécessite Gramps Web API 3.26 ou version ultérieure) :

- **Ajouter une étiquette** ajoute une étiquette existante ou une nouvelle étiquette que vous créez dans la boîte de dialogue.
- **Supprimer une étiquette** supprime une étiquette des objets sélectionnés qui la possèdent.
- **Confidentialité** marque les objets sélectionnés comme privés ou publics. Cela ne modifie que les objets eux-mêmes, et non leurs parties ni les enregistrements vers lesquels ils renvoient – consultez [Enregistrements privés](../privacy/).

Comme pour la suppression, la modification de plus de dix objets s’exécute comme une tâche en arrière-plan. Les modifications sont consignées dans l’[historique des révisions](../revisions/) sous la forme d’une seule transaction ; elles peuvent donc être annulées ensemble.

### Fusion

Sélectionnez **exactement deux** objets, choisissez **Fusionner**, puis cliquez sur **Appliquer**. Une boîte de dialogue vous demande lequel des deux doit fournir les données principales de l’objet fusionné ; cliquez sur celui que vous souhaitez conserver comme objet principal. Les données de l’autre objet y sont fusionnées et les références sont mises à jour.

La fusion est disponible pour les personnes, familles, événements, lieux, sources et citations. Elle n’est pas disponible pour les dépôts, les notes et les objets multimédias.

Dans la vue des médias, la sélection fonctionne à la fois dans la galerie et dans la mise en page en liste : en mode sélection, cliquer sur une vignette ou une ligne permet de la sélectionner ou de la désélectionner. Les objets multimédias ne peuvent pas être fusionnés.

Si vous choisissez une action sans sélection valide – par exemple une fusion avec un seul objet sélectionné – une boîte de dialogue explique ce qui est requis.
