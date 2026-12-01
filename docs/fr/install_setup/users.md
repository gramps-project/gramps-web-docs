---
title: Système utilisateur
description: Permissions de chaque rôle utilisateur dans Gramps Web et gestion des utilisateurs par les administrateurs du serveur en ligne de commande.
---

Gramps Web n’est pas destiné à être exposé publiquement sur Internet, mais uniquement à être utilisé par des utilisateurs authentifiés. Les comptes utilisateur peuvent être créés par le propriétaire du site via la ligne de commande ou l’interface web, ou par auto-inscription suivie d’une approbation par le propriétaire du site.

## Rôles utilisateur

Les rôles utilisateur suivants sont actuellement définis.

Rôle | ID du rôle | Autorisations
-----|---------|------------
Invité | 0 | Afficher les objets non privés
Membre | 1 | Invité + afficher les objets privés
Contributeur* | 2 | Membre + ajouter des objets
Éditeur | 3 | Contributeur + modifier et supprimer des objets
Propriétaire | 4 | Éditeur + gérer les utilisateurs
Administrateur | 5 | Propriétaire + modifier les autres arbres dans une configuration multi-arbres

Le caractère privé d’un enregistrement est défini pour chaque enregistrement, voir [Enregistrements privés](../../user-guide/privacy/). Rien n’est privé par défaut, pas même les personnes vivantes.

\* Notez que le rôle « Contributeur » n’est actuellement que partiellement pris en charge ; par exemple, les objets famille ne peuvent pas être ajoutés, car ils impliquent une modification des objets personne Gramps sous-jacents des membres de la famille. Il est recommandé d’utiliser les autres rôles chaque fois que cela est possible.

## Configurer les utilisateurs autorisés à utiliser le chat IA

Si vous avez [configuré le chat IA](../chat/), vous verrez ici une option permettant de choisir quels groupes d’utilisateurs sont autorisés à utiliser la fonctionnalité de chat.

## Gérer les utilisateurs

Il existe deux façons de gérer les utilisateurs :

- Avec les autorisations du propriétaire à l’aide de l’interface web
- Sur le serveur, en ligne de commande

Le compte propriétaire requis pour accéder pour la première fois à l’application web peut être ajouté dans l’assistant d’intégration qui est automatiquement lancé lorsque vous accédez à Gramps Web avec une base de données utilisateur vide.

### Gérer les utilisateurs en ligne de commande

Avec [Docker Compose](../deployment/), la commande de base est

```bash
docker compose run grampsweb python3 -m gramps_webapi user COMMAND [ARGS]
```

`COMMAND` peut être `add`, `set-password` ou `delete`. Utilisez `--help` pour afficher la syntaxe et les options de configuration possibles pour `[ARGS]`.

`set-password NAME` définit un nouveau mot de passe pour un utilisateur existant sans nécessiter l’ancien, par exemple lorsque plus personne ne peut se connecter et que la messagerie électronique n’est pas configurée pour la réinitialisation des mots de passe (Gramps Web API 3.26+). Le mot de passe est demandé deux fois sans être affiché, afin qu’il ne soit pas enregistré dans l’historique du shell. Toutes les sessions de l’utilisateur sont terminées.

### Approuver les utilisateurs auto-inscrits

Lorsqu’un utilisateur s’inscrit lui-même, aucun accès immédiat ne lui est accordé. Un e-mail est envoyé au propriétaire de l’arbre pour l’informer de la nouvelle inscription, et une demande est envoyée à l’utilisateur par e-mail afin qu’il confirme son adresse e-mail. La confirmation réussie de son adresse e-mail fait passer son rôle de `unconfirmed` à `disabled`. Tant que le compte utilisateur possède l’un de ces deux rôles, l’utilisateur ne peut pas se connecter. Le propriétaire de l’arbre doit examiner la demande de l’utilisateur et lui attribuer un rôle approprié avant que celui-ci soit autorisé à se connecter.
