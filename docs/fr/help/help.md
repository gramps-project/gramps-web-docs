---
title: Obtenir de l’aide
description: Où poser des questions sur Gramps Web, comment obtenir de meilleures réponses des assistants IA, comment signaler des problèmes et comment suggérer de nouvelles fonctionnalités.
---

Si vous rencontrez des problèmes ou avez besoin d’aide avec Gramps Web, veuillez choisir l’une des options suivantes.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Problèmes du backend</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Problèmes du frontend</a>

Vous trouverez ci-dessous quelques indications sur la première destination à choisir.

## Poser des questions

Le forum officiel Gramps Discourse comporte une [catégorie distincte pour Gramps Web](https://gramps.discourse.group/c/gramps-web/). Veuillez l’utiliser pour poser toutes vos questions concernant Gramps Web, par exemple :

- Questions sur l’utilisation de Gramps Web
- Questions sur la configuration de Gramps Web
- Résolution des problèmes liés au déploiement de Gramps Web
- Idées d’amélioration de Gramps Web
- ...

## Interroger un assistant IA

Les assistants IA généralistes tels que ChatGPT ou Claude connaissent souvent peu Gramps Web.
Pour obtenir de meilleures réponses, donnez à l’assistant le lien [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) ainsi que votre question : il répertorie toutes les pages de cette documentation, afin que l’assistant puisse consulter celles dont il a besoin.
Les réponses peuvent néanmoins être erronées ; vérifiez-les donc par rapport à la documentation.

## Signaler des problèmes

Si vous rencontrez un problème que vous pensez être un bug de Gramps Web, veuillez le signaler via GitHub.

Il existe deux dépôts GitHub distincts pour le code utilisé par Gramps Web : l’un pour l’interface utilisateur (&ldquo;frontend&rdquo;) et l’autre pour le code serveur (&ldquo;backend&rdquo;) :

- [Problèmes du frontend](https://github.com/gramps-project/gramps-web/issues)
- [Problèmes du backend](https://github.com/gramps-project/gramps-web-api/issues)


Si vous ne savez pas où créer un ticket, ne vous inquiétez pas : choisissez simplement l’un des deux &ndash; les mainteneurs pourront transférer le ticket si nécessaire.

Dans tous les cas, veuillez toujours inclure les informations suivantes dans votre rapport :

- Détails concernant votre configuration (par exemple, un fichier docker-compose dont les valeurs sensibles ont été masquées, ou indiquez si vous utilisez une version hébergée, telle que Grampshub, ou une image préconfigurée, telle que DigitalOcean)
- Informations de version. Pour les obtenir, accédez à l’onglet « System information » de la page Settings dans Gramps Web et copiez-collez les valeurs affichées dans la zone, qui devraient ressembler à ceci :

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Suggérer des améliorations

Pour les idées générales et les discussions sur les améliorations futures, n’hésitez pas à ouvrir une discussion sur le [forum](https://gramps.discourse.group/c/gramps-web/). Vous pouvez également consulter les pages des tickets (voir les liens ci-dessus) pour vérifier si une fonctionnalité particulière est déjà prévue ou en cours de développement.

Pour les améliorations spécifiques de portée limitée, n’hésitez pas à ouvrir directement un ticket de demande de fonctionnalité dans le dépôt Github approprié, frontend ou backend.
