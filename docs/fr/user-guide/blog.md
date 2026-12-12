---
title: Utiliser le blog intégré
description: Comment rédiger et publier des récits sur l’histoire de votre famille avec le blog intégré de Gramps Web.
---

Le blog est destiné à présenter des récits sur vos recherches concernant l’histoire de votre famille.

Dans la base de données Gramps, les articles de blog sont représentés par des sources auxquelles est attachée une note contenant le texte du blog et, éventuellement, des fichiers multimédias pour les images de l’article. Gramps Web considère chaque source portant une étiquette `Blog` comme un article de blog.

## Ajouter un article de blog

La manière la plus rapide de rédiger un article consiste à utiliser le formulaire **Nouvel article de blog** dédié dans Gramps Web. Ouvrez-le soit à partir du bouton bleu **+** sur la page Blog, soit à partir du menu **Ajouter** (icône plus) dans la barre d’application supérieure, en choisissant **Article de blog**.

Le formulaire comporte les champs suivants :

- **Titre** – le titre de l’article (obligatoire)
- **Auteur** – la personne qui l’a rédigé
- **Date** – la date de l’article, qui détermine sa position dans le blog. La modification ultérieure d’un article ne change pas cette date.
- **Contenu** – un éditeur de texte enrichi pour l’article lui-même
- **Médias** – un ou plusieurs objets multimédias. Le premier devient l’image d’aperçu affichée au-dessus du texte ; tous apparaissent dans une galerie située en dessous.
- **Étiquettes** et un bouton bascule **privé**, comme pour tout autre objet

L’enregistrement du formulaire crée pour vous la source, la note et l’étiquette `Blog` sous-jacentes, comme décrit [ci-dessous](#relation-between-blog-and-sources).

Pour modifier ou supprimer un article, ouvrez-le en mode modification. La suppression d’un article supprime sa source, mais conserve la note avec son texte.

### Ajouter un article manuellement

Vous pouvez également créer un article en créant vous-même les objets sous-jacents. C’est la seule façon de procéder dans Gramps Desktop ([synchronisé](../../administration/sync/) avec Gramps Web), et les étapes sont les mêmes dans les deux applications :

- Ajoutez une nouvelle source. Le titre de la source sera le titre de votre article de blog, et l’auteur de la source sera l’auteur de l’article.
- Si vous le souhaitez, associez la source à un dépôt correspondant à votre blog Gramps Web.
- Ajoutez une nouvelle note à la source. Rédigez votre article de blog et copiez le texte dans la note.
- Si vous le souhaitez, ajoutez un ou plusieurs fichiers multimédias à votre source. Le premier fichier multimédia sera utilisé comme image d’aperçu de l’article, affichée au-dessus du texte. Tous les fichiers multimédias seront affichés sous le texte dans une galerie.
- Ajoutez l’étiquette `Blog` à la source (créez-la si elle n’existe pas).
- Si vous le souhaitez, ajoutez un attribut `Date` à la source avec la date de l’article, par exemple `2026-12-24`. En l’absence de cet attribut, la date de la dernière modification de la source est utilisée.

## Relation entre le blog et les sources

Comme les articles de blog ne sont que des sources, tous les articles de blog apparaissent également dans la liste des sources et dans les résultats des recherches de sources. Dans la vue d’une source, un bouton « afficher dans le blog » vous permet d’accéder à la vue du blog correspondant à cet article. L’URL de l’article de blog contient également l’identifiant Gramps de la source correspondante ; ainsi, un article à l’adresse `yourdomain.com/blog/S0123` correspond à la source située à l’adresse `yourdomain.com/source/S0123`.

Au bas de chaque article de blog, un bouton « détails » vous permet d’accéder à la vue de la source.
