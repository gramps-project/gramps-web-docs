---
title: Plugins
description: Comment les propriétaires d’arbres installent, mettent à jour et suppriment les plugins Gramps Web, et pourquoi chaque utilisateur doit les activer.
---

Les plugins ajoutent des fonctionnalités à Gramps Web. La [liste des plugins](../../plugins/) présente ceux qui sont disponibles. Les propriétaires d’arbres les installent pour leur arbre sous **Paramètres > Plugins**.

:::note[Si vous ne voyez pas Plugins dans les paramètres]
La personne qui gère votre serveur a peut-être [désactivé les plugins](../../install_setup/frontend-config/#plugins). Jusqu’à Gramps Web 26.12.1, ils sont désactivés sauf si `pluginsEnabled` est défini sur `true`.
:::

## Avant d’installer un plugin

Un plugin s’exécute avec les autorisations de la personne qui l’utilise : il peut lire, modifier et supprimer tout ce à quoi cette personne a accès, y compris les données privées.

Les plugins sont des logiciels tiers, développés indépendamment de Gramps Web. Un responsable de Gramps Web examine un plugin avant sa première inscription dans la liste, mais pas chaque nouvelle version. Installez uniquement les plugins auxquels vous faites confiance ; leur code source est accessible depuis la liste.

## Chaque utilisateur active les plugins

L’installation d’un plugin le rend disponible pour tout le monde dans l’arbre, mais il ne s’exécute que pour les utilisateurs qui l’acceptent. Vous l’acceptez en l’installant ; les autres doivent activer **Charger** sous **Paramètres > Plugins**.

Ce choix s’applique à un seul navigateur ; vous devez donc le refaire sur un autre appareil. Il s’applique également à une seule version : après une mise à jour qui modifie le code du plugin, les utilisateurs doivent à nouveau activer **Charger**.

Pour ajouter les pages d’un plugin au menu principal pour tout le monde, activez **Afficher dans le menu**. Les utilisateurs qui ne chargent pas le plugin ne les voient pas.

## Mises à jour

Les nouvelles versions ne sont jamais installées automatiquement. Lorsqu’une nouvelle version est disponible, un bouton **Mettre à jour** et les notes de version apparaissent à côté du plugin installé.

Si une version s’avère dangereuse, les responsables peuvent la retirer. Gramps Web ne la charge alors plus et affiche la raison à la place.

## Si un plugin ne se charge pas

- **Gramps Web n’est pas servi via HTTPS.** Les navigateurs fournissent uniquement la fonction qui vérifie le code d’un plugin sur les pages HTTPS et sur `localhost` ; les plugins ne se chargent donc pas à une adresse telle que `http://192.168.1.10:5055`. Consultez [Docker avec Let's Encrypt](../../install_setup/lets_encrypt/) pour découvrir une manière de configurer HTTPS.
- **Vous êtes connecté en tant qu’administrateur.** Les plugins ne s’exécutent jamais avec le rôle Admin, qui donne accès à tous les arbres du serveur. Les administrateurs peuvent les installer, mais ils doivent utiliser un compte doté du rôle Owner ou d’un rôle inférieur pour les utiliser.
- **Le serveur envoie une politique de sécurité du contenu.** Il doit [autoriser les plugins](../../install_setup/frontend-config/#plugins).
