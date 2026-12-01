---
title: Installation / configuration de Gramps Web
description: 'Comment choisir une méthode pour utiliser Gramps Web : auto-hébergement sur votre propre matériel ou dans le cloud, ou inscription à une instance hébergée.'
---

Cette section traite de l’installation et de la configuration de Gramps Web, ainsi que des autres options pour commencer.

## Premiers pas avec Gramps Web

Gramps Web est une application web qui s’exécute sur un serveur et à laquelle vous accédez via un navigateur web. Elle est conçue pour être rendue accessible à des utilisateurs authentifiés via Internet.

Si vous souhaitez utiliser Gramps Web pour vos données de recherche généalogique, vous devez choisir l’une des options suivantes :

1. Auto-héberger sur votre propre matériel
2. Auto-héberger dans le cloud
3. Vous inscrire à une instance hébergée

Bien que la première option vous offre un maximum de flexibilité et de contrôle, elle peut également être techniquement exigeante.

:::tip
L’un des principes fondamentaux de Gramps Web est de vous laisser le contrôle de vos propres données à tout moment, de sorte que la migration des données d’une instance à une autre soit simple. Ne craignez pas d’être captif après avoir choisi l’une des options !
:::

## Auto-hébergement sur votre propre matériel

La manière la plus pratique d’auto-héberger Gramps Web est d’utiliser Docker Compose. Nous fournissons également des images Docker pour l’architecture ARM, afin que vous puissiez exécuter Gramps Web sur un Raspberry Pi dans votre sous-sol.

Consultez [Déployer avec Docker](../deployment/) pour obtenir les instructions de configuration.


## Auto-hébergement dans le cloud

L’installation de Gramps Web peut être plus complexe que celle d’autres applications web simples et n’est pas compatible avec les fournisseurs d’« hébergement mutualisé » ordinaires. Vous pouvez souscrire à un serveur virtuel et installer Gramps Web [manuellement](../deployment/).

Une option plus simple consiste à utiliser une image cloud préinstallée. Un exemple est notre [application DigitalOcean en un clic](../digital_ocean/).

## Inscription à une instance hébergée

Une instance Gramps Web hébergée est le moyen le plus simple de commencer à utiliser Gramps Web, puisqu’aucune installation ni configuration n’est requise.

Voici une liste de fournisseurs d’hébergement dédiés à Gramps Web (la communauté open source de Gramps n’assume aucune responsabilité concernant leurs services) :

- Grampshub ([www.grampshub.com](https://www.grampshub.com)), proposé par l’un des principaux contributeurs de Gramps Web

Si vous utilisez une option hébergée pour Gramps Web, vous pouvez ignorer le reste de cette section et passer directement à la section [Administration](../../administration/admin/).
