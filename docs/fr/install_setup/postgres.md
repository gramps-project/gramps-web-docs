---
title: Utiliser une base de données PostgreSQL
description: Comment stocker les arbres généalogiques Gramps Web, la base de données des utilisateurs et l’index de recherche dans PostgreSQL plutôt que dans SQLite.
---

Par défaut, Gramps Web stocke chaque arbre généalogique dans son propre fichier de base de données SQLite. Cela ne nécessite aucun service supplémentaire, les sauvegardes sont aussi simples qu’une copie de fichiers et cela fonctionne bien pour la plupart des installations, y compris celles [hébergeant plusieurs arbres](../multi-tree/).

Vous pouvez également héberger les arbres généalogiques sur un serveur PostgreSQL à l’aide de l’extension SharedPostgreSQL, qui conserve tous les arbres dans une seule base de données. Cela peut être pertinent si vous utilisez déjà un serveur PostgreSQL et souhaitez y gérer les sauvegardes et la supervision, ou si vous prévoyez que de nombreux utilisateurs effectuent des modifications simultanément. PostgreSQL peut également héberger la [base de données des utilisateurs](#using-a-postgresql-database-for-the-user-database) et l’[index de recherche](#using-a-postgresql-database-for-the-search-index), indépendamment de l’emplacement de stockage des arbres généalogiques.

:::caution[Extension PostgreSQL obsolète]
L’ancienne extension PostgreSQL, qui stocke un seul arbre généalogique par base de données, est obsolète depuis Gramps Web API 3.24 et ne sera plus prise en charge dans Gramps Web API 4.0, car elle n’est pas compatible avec l’hébergement de plusieurs arbres, qui devient le comportement par défaut dans cette version. Si vous l’utilisez, consultez [Déplacer un arbre de l’extension PostgreSQL vers SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## Configurer le serveur PostgreSQL

L’option la plus simple consiste à exécuter le serveur PostgreSQL dans un conteneur sur le même hôte Docker que Gramps Web, à l’aide de Docker Compose.

Gramps a besoin que les paramètres régionaux soient installés sur le serveur PostgreSQL afin de trier correctement les objets dans différentes langues, et les images PostgreSQL par défaut n’en incluent aucun. L’image [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) les ajoute. Pour l’utiliser, ajoutez la section suivante à votre fichier `docker-compose.yml` :
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
et ajoutez également `postgres_data:` comme clé sous la section `volumes:` de ce fichier YAML. L’image contient deux bases de données, chacune avec son propre utilisateur et son propre mot de passe : `gramps` pour les données généalogiques et `grampswebuser` pour la base de données des utilisateurs de Gramps Web.

Si vous utilisez votre propre serveur PostgreSQL, créez plutôt une base de données nommée `gramps` dans laquelle l’utilisateur configuré peut créer des tables, et assurez-vous que les paramètres régionaux nécessaires à vos utilisateurs sont installés.

## Configurer Gramps Web

Les nouveaux arbres généalogiques sont créés dans la base de données SharedPostgreSQL lorsque Gramps Web s’exécute en [mode multi-arbres](../multi-tree/) et que l’option de configuration `NEW_DB_BACKEND` est définie sur `sharedpostgresql`. Avec la configuration Docker Compose ci-dessus, ajoutez les lignes suivantes sous la clé `environment:` du service `grampsweb` dans `docker-compose.yml` :

```yaml
      # activer le mode multi-arbres
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # créer les nouveaux arbres dans la base de données SharedPostgreSQL
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # L’hôte et le port du serveur PostgreSQL. L’hôte
      # est le nom du service PostgreSQL ci-dessus
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # Les identifiants doivent correspondre à ceux utilisés
      # pour le conteneur PostgreSQL
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

Consultez la page [Configuration](../configuration/) pour obtenir une description de toutes ces options. Notez que l’hôte et le port sont enregistrés avec chaque arbre lors de sa création ; les modifier ultérieurement n’affecte donc que les nouveaux arbres.

## Créer un arbre et importer des données

Pour créer un nouvel arbre, envoyez une requête POST au point de terminaison `/trees/`, comme décrit dans [Configurer l’hébergement de plusieurs arbres](../multi-tree/#create-a-new-tree). La réponse contient l’identifiant du nouvel arbre, dont vous avez besoin pour [créer le compte du propriétaire de l’arbre](../../administration/owner/#multi-tree-setup-create-tree-owner-account).

Une fois que le propriétaire de l’arbre s’est connecté, il peut [importer](../../administration/import/) un arbre généalogique existant, par exemple un fichier XML Gramps exporté depuis Gramps Desktop, via l’interface web.

## Utiliser une base de données PostgreSQL pour la base de données des utilisateurs

La base de données des utilisateurs est généralement un fichier SQLite, quel que soit l’emplacement d’hébergement des arbres généalogiques. Pour utiliser PostgreSQL à la place, définissez l’option de configuration `USER_DB_URI` sur l’URL d’une base de données PostgreSQL. Avec l’image `gramps-postgres` ci-dessus, utilisez sa base de données `grampswebuser` :
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Utiliser une base de données PostgreSQL pour l’index de recherche

L’index de recherche est également stocké dans SQLite par défaut. Pour utiliser PostgreSQL à la place, définissez l’option de configuration `SEARCH_INDEX_DB_URI` sur l’URL d’une base de données PostgreSQL. Avec l’image `gramps-postgres` ci-dessus, vous pouvez utiliser sa base de données `gramps`, que vos arbres généalogiques y soient également hébergés ou non :
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

L’index de recherche nécessite PostgreSQL 12 ou une version ultérieure.

## Déplacer un arbre de l’extension PostgreSQL vers SharedPostgreSQL

Les anciennes installations peuvent héberger leur arbre généalogique avec l’extension PostgreSQL, qui stocke un seul arbre par base de données et est obsolète. Pour savoir quelle extension un arbre utilise, consultez le fichier `database.txt` dans le sous-répertoire de l’arbre situé dans le répertoire de la base de données Gramps : il contient `postgresql` pour l’extension PostgreSQL obsolète et `sharedpostgresql` pour SharedPostgreSQL.

Pour déplacer un arbre de l’extension PostgreSQL vers SharedPostgreSQL au sein de la même installation, tout en conservant vos comptes utilisateurs et vos fichiers multimédias :

1. [Exportez votre arbre généalogique](../../administration/export/#export-the-family-tree-as-gramps-xml) au format XML Gramps (fichier `.gramps`), en utilisant un compte pouvant consulter les données privées.
2. Modifiez votre configuration comme décrit dans [Configurer Gramps Web](#configuring-gramps-web). Vous pouvez continuer à utiliser votre conteneur `gramps-postgres` existant.
3. [Créez un nouvel arbre](../multi-tree/#create-a-new-tree) et notez son identifiant.
4. Attribuez vos comptes utilisateurs existants au nouvel arbre, comme décrit dans [Migrer une base de données des utilisateurs existante](../multi-tree/#migrate-existing-user-database).
5. Déplacez vos fichiers multimédias vers l’emplacement attendu pour le nouvel arbre, comme décrit dans [Migrer des fichiers multimédias existants](../multi-tree/#migrate-existing-media-files).
6. Connectez-vous et [importez](../../administration/import/) le fichier XML Gramps dans le nouvel arbre.

Conservez le fichier XML Gramps jusqu’à ce que vous ayez vérifié que le nouvel arbre est complet.

Si vous passez à une installation Gramps Web distincte, suivez les étapes de la page [Passer à une autre instance Gramps Web](../../administration/export/#move-to-a-different-gramps-web-instance).

## Problèmes

En cas de problème, surveillez la sortie des journaux de Gramps Web et du serveur PostgreSQL. Avec Docker, vous pouvez le faire à l’aide des commandes suivantes :

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Si vous pensez qu’un problème concerne Gramps Web (ou la documentation), veuillez signaler un problème [sur Github](https://github.com/gramps-project/gramps-web-api/issues).
