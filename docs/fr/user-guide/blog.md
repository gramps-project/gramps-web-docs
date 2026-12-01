---
title: Utiliser le blog intégré
description: Comment rédiger et publier des récits sur l’histoire de votre famille avec le blog intégré de Gramps Web.
---

Le blog est destiné à présenter des récits sur vos recherches concernant l’histoire de votre famille.

Dans la base de données Gramps, les articles de blog sont représentés par des sources auxquelles est jointe une note contenant le texte du blog et, facultativement, des fichiers multimédias pour les images de l’article. Gramps Web considère toute source comportant l’étiquette `Blog` comme un article de blog.

## Ajouter un article de blog

La manière la plus rapide de rédiger un article consiste à utiliser le formulaire dédié **Nouvel article de blog** dans Gramps Web. Ouvrez-le soit à partir du bouton bleu **+** sur la page Blog, soit à partir du menu **Ajouter** (icône plus) dans la barre d’application supérieure, en choisissant **Article de blog**.

Le formulaire comporte les champs suivants :

- **Titre** – le titre de l’article (obligatoire)
- **Auteur** – la personne qui l’a rédigé
- **Contenu** – un éditeur de texte enrichi pour l’article lui-même
- **Médias** – un ou plusieurs objets multimédias. Le premier devient l’image d’aperçu affichée au-dessus du texte ; ils apparaissent tous sous celui-ci sous forme de galerie.
- **Étiquettes** et un interrupteur **privé**, comme pour tout autre objet

L’enregistrement du formulaire crée pour vous la source, la note et l’étiquette `Blog` sous-jacentes, comme décrit [ci-dessous](#relation-between-blog-and-sources).

### Ajouter manuellement un article

Vous pouvez également créer un article en créant vous-même les objets sous-jacents. C’est la seule manière de procéder dans Gramps Desktop ([synchronisé](../../administration/sync/) avec Gramps Web), et les étapes sont les mêmes dans les deux applications :

- Ajoutez une nouvelle source. Le titre de la source sera le titre de votre article de blog, et l’auteur de la source sera l’auteur de l’article.
- Facultativement, associez la source à un référentiel correspondant à votre blog Gramps Web
- Ajoutez une nouvelle note à la source. Rédigez votre article de blog et copiez le texte dans la note.
- Facultativement, ajoutez un ou plusieurs fichiers multimédias à votre source. Le premier fichier multimédia sera utilisé comme image d’aperçu de l’article, affichée au-dessus du texte. Tous les fichiers multimédias seront affichés sous le texte sous forme de galerie.
- Ajoutez l’étiquette `Blog` à la source (créez-la si elle n’existe pas)

## Relation entre le blog et les sources

Puisque les articles de blog ne sont que des sources, tous les articles de blog apparaissent également dans la liste des sources et dans les résultats des recherches en tant que sources. Dans la vue d’une source, un bouton « afficher dans le blog » vous permet d’accéder à la vue du blog correspondant à cet article. L’URL de l’article de blog contient également l’identifiant Gramps de la source correspondante ; ainsi, un article à l’adresse `yourdomain.com/blog/S0123` correspond à la source située à `yourdomain.com/source/S0123`.

Au bas de chaque article de blog, un bouton « détails » vous permet d’accéder à la vue de la source.
