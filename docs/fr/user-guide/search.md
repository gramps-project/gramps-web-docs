---
title: Recherche
description: Comment trouver des personnes, des lieux, des sources et d’autres fiches avec la recherche en texte intégral de Gramps Web, ainsi que la syntaxe de recherche.
---

La page de recherche est accessible en cliquant sur l’icône de loupe dans la barre d’application supérieure, ou en appuyant sur la touche `s` [raccourci clavier](../shortcuts/).

## Recherche en texte intégral

Saisissez une requête dans le champ de recherche. Les résultats s’affichent au fur et à mesure de la saisie, à partir du deuxième caractère ; appuyez sur Entrée pour rechercher un seul caractère. Gramps Web effectue une recherche dans tous les types d’objets – personnes, familles, événements, lieux, sources, citations, dépôts, notes et médias – et renvoie les résultats correspondants classés par pertinence. Pour effacer la recherche, cliquez sur le bouton d’effacement dans le champ ou appuyez sur Échap.

Chaque résultat indique le type d’objet, son nom et certains détails, par exemple la naissance et le décès d’une personne, le mariage d’une famille, l’auteur d’une source ou la première ligne d’une note. Cliquez sur un résultat pour ouvrir la page de détails correspondante.

## Syntaxe de recherche

- **Tous les mots doivent correspondre.** `Müller Berlin` trouve les objets qui contiennent les deux mots.
- **`or`** trouve les objets qui contiennent l’un ou l’autre mot, par exemple `Meyer or Maier`. Vous pouvez également saisir `and` entre les mots, mais cela ne fait aucune différence.
- **`or`** s’applique aux mots qui le précèdent et le suivent directement : `Meyer or Maier Berlin` signifie « (Meyer ou Maier) et Berlin ». Les parenthèses ne sont pas prises en charge.
- **Les guillemets** recherchent une expression, c’est-à-dire des mots dans cet ordre : `"Johann Georg"`.
- **Caractère générique :** un `*` final correspond à n’importe quelle terminaison, par exemple `Mey*` correspond à « Meyer », « Meyers », « Meyerhofer », etc. Cela fonctionne également pour les expressions : `"Johann Georg"*`.
- **Le dernier mot est complété.** Si la requête se termine par une lettre ou un chiffre, celui-ci est recherché comme si la requête se terminait par `*`, ainsi `Anna Smi` trouve déjà « Anna Smith ». Pour rechercher le dernier mot exactement, terminez la requête par une espace ou placez le mot entre guillemets. Cela s’applique également aux champs de recherche des sélecteurs d’objets et à la [carte](../map/#search).
- `or` et `and` sont reconnus quelle que soit leur casse. Pour rechercher l’un de ces mots lui-même, placez-le entre guillemets.
- Les mots ne peuvent pas être exclus ; il n’existe pas d’opérateur « not ».

## Ce que la recherche trouve

- Les accents ne doivent pas nécessairement correspondre : « Müller » trouve également « Muller », et « muller » trouve « Müller ».
- Les familles et les événements sont également trouvés grâce aux noms des personnes qui leur sont associées, par exemple « Müller » trouve les familles et les événements de toutes les personnes nommées Müller. Ces résultats sont classés après les correspondances directes.
- Les types standard sont trouvés grâce à leur nom dans la langue de votre interface, par exemple « Taufe » trouve les baptêmes dans l’interface allemande.
- Les traits de soulignement séparent les mots ; ainsi, « microfilm » trouve un fichier multimédia nommé `scanned_microfilm.png`.
- Les utilisateurs qui ne peuvent pas afficher les fiches privées ne trouvent pas les objets grâce aux informations privées, par exemple une famille grâce au nom d’un membre privé.

## Filtrage par type d’objet

Sous le champ de recherche, des boutons bascule pour chaque type d’objet (Personnes, Familles, Événements, Lieux, …) vous permettent de limiter les résultats à un ou plusieurs types spécifiques. Par défaut, tous les types font l’objet d’une recherche. L’activation d’un ou de plusieurs boutons bascule limite les résultats à ces seuls types.
