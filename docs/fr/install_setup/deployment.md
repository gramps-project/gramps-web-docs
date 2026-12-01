---
title: Déployer Gramps Web avec Docker
description: Guide étape par étape pour auto-héberger Gramps Web sur votre propre serveur avec Docker Compose.
---

L’option la plus pratique pour héberger Gramps Web sur votre propre serveur (ou serveur virtuel) consiste à utiliser Docker Compose.

Nous supposerons que Docker et Docker Compose sont déjà installés sur votre système. Vous pouvez utiliser Windows, Mac OS ou Linux comme système hôte. Les architectures prises en charge comprennent non seulement x86-64 (systèmes de bureau), mais aussi les systèmes ARM tels qu’un Raspberry Pi, qui peut servir de serveur web peu coûteux, mais suffisamment puissant.

:::note
Vous n’avez pas besoin d’installer Gramps sur le serveur, car il est inclus dans l’image Docker.
:::

## Étape 1 : configuration de Docker

Créez un nouveau fichier sur le serveur nommé `docker-compose.yml` et insérez-y le contenu suivant : [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Cela générera six volumes nommés afin de garantir la persistance de toutes les données pertinentes lors du redémarrage du conteneur.

Définissez `GRAMPSWEB_BASE_URL` sur l’adresse à laquelle Gramps Web sera accessible, par exemple `https://gramps.mydomain.com`. Elle est utilisée pour créer les liens dans les e-mails, tels que ceux de réinitialisation des mots de passe. Pour envoyer des e-mails, ajoutez également les paramètres de messagerie décrits dans la [configuration](../configuration/).

:::caution
La configuration ci-dessus rendra l’API disponible sur le port 80 de la machine hôte **sans protection SSL/TLS**. Vous pouvez l’utiliser pour des tests locaux, mais ne l’exposez pas directement à Internet : elle est totalement non sécurisée !
:::

## Étape 2 : sécuriser l’accès avec SSL/TLS

L’API web **doit** être servie sur Internet public via HTTPS. Plusieurs options sont possibles, par exemple :

- Utiliser un hébergement Docker qui inclut automatiquement SSL/TLS
- Utiliser un proxy inverse Nginx avec un certificat Let's Encrypt

Consultez [Docker avec Let's Encrypt](../lets_encrypt/) pour savoir comment configurer la première option.

Si vous prévoyez d’utiliser Gramps Web uniquement sur votre réseau local, vous pouvez ignorer cette étape.

## Étape 3 : démarrer le serveur

Exécutez

```
docker compose up -d
```

Lors de la première exécution, l’application affichera un assistant de première configuration qui vous permettra de

- Créer un compte pour l’utilisateur propriétaire (administrateur)
- Importer un arbre généalogique au format Gramps XML (`.gramps`)

## Étape 4 : téléverser des fichiers multimédias

Plusieurs options s’offrent à vous pour téléverser des fichiers multimédias.

- Si vous utilisez des fichiers stockés sur le même serveur que Gramps Web, vous pouvez monter un répertoire dans le conteneur Docker au lieu d’utiliser un volume nommé, c’est-à-dire `/home/server_user/gramps_media/:/app/media`au lieu de `gramps_media:/app/media`, puis y téléverser vos fichiers multimédias.
- Si vous utilisez des fichiers multimédias [hébergés sur S3](../s3/), vous pouvez utiliser l’extension S3 Media Uploader
- L’option sans doute la plus pratique consiste à utiliser [Gramps Web Sync](../../administration/sync/).
