---
title: Plugins
description: Comment les propriétaires d’arbres généalogiques installent, mettent à jour et suppriment les plugins Gramps Web, et pourquoi chaque utilisateur doit les activer.
---

Les plugins étendent Gramps Web avec des fonctionnalités supplémentaires. La [liste des plugins](../../plugins/) présente les plugins disponibles. Les propriétaires d’arbres généalogiques les installent pour leur arbre sous **Paramètres > Plugins**.

:::note[Les plugins doivent être activés sur le serveur]
Les plugins sont désactivés par défaut. Si vous ne voyez pas **Plugins** dans les paramètres, la personne qui gère votre serveur doit d’abord définir [`pluginsEnabled`](../../install_setup/frontend-config/#plugins). Gramps Web 26.12.0 ou une version ultérieure est requis.
:::

## Avant d’installer un plugin

Un plugin s’exécute avec les autorisations de la personne qui l’utilise : il peut lire, modifier et supprimer tout ce qu’elle peut lire, modifier ou supprimer, y compris les données privées.

Les plugins sont des logiciels tiers, développés indépendamment de Gramps Web. Un responsable de Gramps Web examine un plugin avant sa première mise en ligne, mais pas chaque nouvelle version. Installez uniquement les plugins auxquels vous faites confiance ; leur code source est accessible depuis la liste.

## Chaque utilisateur active les plugins

L’installation d’un plugin le rend disponible pour tous les utilisateurs de l’arbre, mais il ne s’exécute que pour les utilisateurs qui l’acceptent. Vous l’acceptez en l’installant ; tous les autres doivent activer **Charger** sous **Paramètres > Plugins**.

Ce choix s’applique à un seul navigateur ; il doit donc être effectué à nouveau sur un autre appareil. Il s’applique également à une seule version : après une mise à jour qui modifie le code du plugin, les utilisateurs doivent à nouveau activer **Charger**.

Pour ajouter les pages d’un plugin au menu principal pour tout le monde, activez **Afficher dans le menu**. Les utilisateurs qui ne chargent pas le plugin ne les voient pas.

## Mises à jour

Les nouvelles versions ne sont jamais installées automatiquement. Lorsqu’une nouvelle version est disponible, un bouton **Mettre à jour** et les notes de version apparaissent à côté du plugin installé.

Si une version s’avère dangereuse, les responsables peuvent la retirer. Gramps Web ne la charge alors plus et affiche la raison à la place.

## Si un plugin ne se charge pas

- **Gramps Web n’est pas fourni via HTTPS.** Les navigateurs fournissent la fonction qui vérifie le code d’un plugin uniquement sur les pages HTTPS et sur `localhost` ; les plugins ne se chargent donc pas à une adresse telle que `http://192.168.1.10:5055`. Consultez [Docker avec Let's Encrypt](../../install_setup/lets_encrypt/) pour découvrir une méthode de configuration de HTTPS.
- **Vous êtes connecté en tant qu’administrateur.** Les plugins ne s’exécutent jamais avec le rôle Admin, qui donne accès à tous les arbres du serveur. Les administrateurs peuvent les installer, mais doivent utiliser un compte doté du rôle Owner ou d’un rôle inférieur pour s’en servir.
- **Le serveur envoie une Content Security Policy.** Il doit [autoriser les plugins](../../install_setup/frontend-config/#plugins).
