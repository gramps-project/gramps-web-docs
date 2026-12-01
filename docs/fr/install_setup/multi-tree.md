---
title: Configuration pour l’hébergement de plusieurs arbres
description: Comment héberger plusieurs arbres généalogiques distincts sur un seul serveur Gramps Web, et comment y ajouter des arbres et des utilisateurs.
---

Par défaut, Gramps Web autorise uniquement l’accès à une seule base de données d’arbre généalogique (« arbre »), spécifiée dans le fichier de configuration.

Cependant, depuis la version 0.7.0 du backend de l’API Gramps Web, il est également possible de servir plusieurs arbres à partir d’une seule installation. Toutefois, chaque utilisateur est (actuellement) associé à un seul arbre. Cette configuration n’est donc pas adaptée au partage d’arbres entre utilisateurs, mais à l’hébergement de plusieurs instances Gramps Web isolées.

## Activer la prise en charge de plusieurs arbres

Pour activer la prise en charge de plusieurs arbres, l’option de configuration `TREE` doit être définie sur un astérisque simple `*`, par exemple dans un fichier de configuration :

```python
TREE = "*"
```

Cela rend accessibles tous les arbres du répertoire de bases de données Gramps du serveur (sous réserve de permissions utilisateur suffisantes). L’identifiant de l’arbre correspond au nom du sous-répertoire. Vous pouvez répertorier les arbres existants (noms et identifiants) avec la commande

```bash
python -m gramps_webapi --config /app/config/config.cfg tree list
```

En outre, vous devez définir l’option de configuration `MEDIA_PREFIX_TREE` sur `True` afin de garantir que les fichiers multimédias sont stockés dans des sous-dossiers distincts. Sinon, les utilisateurs peuvent accéder à des fichiers multimédias appartenant à un arbre pour lequel ils ne disposent d’aucune autorisation !

## Ajouter un compte utilisateur à un arbre spécifique

Pour ajouter un utilisateur à un arbre spécifique, il suffit d’ajouter l’option de ligne de commande `--tree TREEID` à la commande d’ajout d’un utilisateur. Vous pouvez également envoyer une requête POST au point de terminaison `/users/` en définissant la propriété `tree` dans la charge utile JSON.

Les noms d’utilisateur doivent être uniques pour *tous* les arbres. Les adresses e-mail n’ont pas besoin d’être uniques (depuis Gramps Web API 3.22) ; une même personne peut donc, par exemple, avoir des comptes dans plusieurs arbres en utilisant une seule adresse e-mail.

## Créer un nouvel arbre

Pour créer un nouvel arbre, il est recommandé d’envoyer une requête POST au point de terminaison `/trees/` plutôt que d’utiliser l’interface de ligne de commande Gramps. Cette méthode utilise un UUIDv4 comme identifiant d’arbre, ce qui renforce la sécurité, car le nom ne peut pas être deviné. Les arbres nouvellement créés utilisent le backend de base de données défini dans l’option de configuration `NEW_DB_BACKEND` : SQLite (valeur par défaut) ou SharedPostgreSQL. Consultez [Utiliser une base de données PostgreSQL](../postgres/) pour plus d’informations.


## Autoriser

Pour vous authentifier (récupérer un jeton), seuls le nom d’utilisateur et le mot de passe sont nécessaires, comme en mode arbre unique, puisque l’identifiant de l’arbre est connu pour chaque utilisateur et qu’il n’est donc pas nécessaire de le fournir.


## Migrer des fichiers multimédias existants

Si vous souhaitez migrer une instance Gramps Web existante vers la prise en charge de plusieurs arbres et que vous utilisez des fichiers multimédias locaux, il vous suffit de les déplacer vers un sous-dossier de l’emplacement d’origine, dont le nom correspond à l’identifiant de l’arbre.

Si vous utilisez des fichiers multimédias hébergés sur S3, vous pouvez utiliser le script fourni dans le répertoire `scripts` du dépôt `gramps-web-api` :

```bash
python scripts/s3_rename.py BUCKET_NAME TREE_ID
```

Cela suppose que les clés d’accès concernées sont déjà définies en tant que variables d’environnement.


## Migrer la base de données utilisateur existante

Si vous souhaitez activer la prise en charge de plusieurs arbres et réutiliser les utilisateurs existants, vous devez les associer à un arbre spécifique. Vous pouvez utiliser la commande suivante, fournie à cet effet :

```bash
python -m gramps_webapi --config /app/config/config.cfg user fill-tree TREE_ID
```


## Personnaliser le frontend

La page d’inscription accessible depuis la page de connexion ne fonctionne pas dans une configuration comportant plusieurs arbres, puisqu’un arbre doit être spécifié lors de l’inscription. Il est donc conseillé de définir `hideRegisterLink` sur `true` dans la [configuration du frontend](../frontend-config/).
