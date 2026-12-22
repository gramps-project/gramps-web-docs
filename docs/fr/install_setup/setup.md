---
title: Installation / Configuration de Gramps Web
description: 'Comment choisir une méthode pour utiliser Gramps Web : s’inscrire à une instance hébergée ou l’auto-héberger sur votre propre matériel ou dans le cloud.'
---

Cette section traite de l’installation et de la configuration de Gramps Web, ainsi que des autres options pour commencer.

## Premiers pas avec Gramps Web

Gramps Web est une application web qui s’exécute sur un serveur et à laquelle vous accédez via un navigateur web. Elle est conçue pour être accessible aux utilisateurs authentifiés via Internet.

Si vous souhaitez utiliser Gramps Web pour vos données de recherche généalogique, vous devez choisir l’une des options suivantes :

| Option | Configuration technique | À qui cela convient |
|--------|-------------------------|---------------------|
| [S’inscrire à une instance hébergée](#sign-up-for-a-hosted-instance) | Aucune | Toute personne souhaitant commencer immédiatement, sans gérer de serveur |
| [Auto-héberger dans le cloud](#self-host-in-the-cloud) | Modérée | Utilisateurs souhaitant disposer de leur propre serveur, mais pas de leur propre matériel |
| [Auto-héberger sur votre propre matériel](#self-host-on-your-own-hardware) | Importante | Utilisateurs familiarisés avec Docker et souhaitant bénéficier d’une flexibilité et d’un contrôle maximaux |

Toutes les options utilisent le même logiciel open source : il n’existe pas d’édition payante.

:::tip
L’un des principes fondamentaux de Gramps Web est de vous laisser le contrôle de vos propres données à tout moment, afin que la migration des données d’une instance à une autre soit simple. Ne vous inquiétez pas de vous retrouver captif après avoir choisi l’une des options !
:::

## S’inscrire à une instance hébergée

Une instance Gramps Web hébergée est le moyen le plus simple de commencer à utiliser Gramps Web, car aucune installation ni configuration n’est requise.
Le fournisseur gère le serveur, installe les mises à jour et effectue les sauvegardes ; vous avez uniquement besoin d’un navigateur web.

Les instances Gramps Web hébergées sont proposées par [Grampshub](https://www.grampshub.com), un service d’hébergement payant géré par David Straub, le développeur principal de Gramps Web.
Grampshub finance une partie de l’infrastructure du projet et contribue à son développement ; consultez [Comment Grampshub soutient Gramps Web](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
La communauté open source de Gramps n’assume aucune responsabilité concernant ses services.

Si vous utilisez une option hébergée pour Gramps Web, vous pouvez ignorer le reste de cette section et passer directement à la section [Administration](../../administration/admin/).

## Auto-héberger dans le cloud

La manière la plus simple d’exécuter Gramps Web sur votre propre serveur cloud consiste à utiliser une image cloud préinstallée, telle que notre [application 1-clic DigitalOcean](../digital_ocean/).
Elle configure le serveur pour vous, mais vous êtes responsable des mises à jour et des sauvegardes.

Vous pouvez également louer n’importe quel serveur virtuel et installer Gramps Web avec Docker Compose, comme décrit dans [Déployer avec Docker](../deployment/).

:::note
Gramps Web s’exécute sur son propre serveur et n’est pas compatible avec les offres ordinaires d’« hébergement mutualisé » pour les sites web.
:::

## Auto-héberger sur votre propre matériel

Gramps Web s’exécute sur tout ordinateur capable d’exécuter Docker, notamment un Raspberry Pi dans votre sous-sol, car nous fournissons également des images Docker pour l’architecture ARM.
Vous l’installez avec Docker Compose et vous vous chargez vous-même des mises à jour, des sauvegardes et de son accessibilité depuis Internet.

Consultez [Déployer avec Docker](../deployment/) pour obtenir les instructions de configuration.
