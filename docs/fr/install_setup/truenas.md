---
title: Configuration de TrueNAS
description: Comment installer Gramps Web en tant qu’application Docker Compose sur TrueNAS Community Edition 25.04 ou version ultérieure.
---

Ce guide explique comment configurer Gramps Web sur TrueNAS Community Edition 25.04.

:::caution
Ce guide est destiné à TrueNAS Community Edition 25.04 ou version ultérieure, qui a introduit un nouveau système d’applications basé sur Docker Compose. Il ne s’applique pas aux versions antérieures de TrueNAS.
:::

## Prérequis

- TrueNAS Community Edition 25.04 ou version ultérieure
- Connaissance de base de l’interface web de TrueNAS
- Un dataset pour stocker les données de Gramps Web

## Vue d’ensemble

TrueNAS Community Edition 25.04 a introduit un nouveau système d’applications basé sur Docker Compose, qui remplace l’ancienne approche basée sur les graphiques Helm. Ce guide vous expliquera comment créer une application personnalisée pour Gramps Web à l’aide de Docker Compose.

## Étape 1 : Préparer le stockage

1. Accédez à **Datasets** dans l’interface web de TrueNAS
2. Créez un nouveau dataset pour Gramps Web (par exemple, `grampsweb`). Notez le chemin complet de ce dataset, par exemple `/mnt/storage/grampsweb`, car vous en aurez besoin ultérieurement.

Créez des sous-répertoires pour les différents composants :
- `users` - Base de données des utilisateurs
- `database` - Fichier(s) de base de données Gramps
- `media` - Fichiers multimédias



## Étape 2 : Créer l’application Docker Compose

1. Accédez à **Apps** dans l’interface web de TrueNAS
2. Cliquez sur **Discover Apps**
3. Recherchez « Gramps Web » et cliquez dessus
4. Cliquez sur « Install »

Vous accéderez alors à la page de configuration de l’application.

## Étape 3 : Configurer l’application

### Configuration de Gramps Web

- **Fuseau horaire :** définissez votre fuseau horaire local (par exemple, `Europe/Berlin`)
- **Mot de passe Redis :** définissez un mot de passe pour Redis. Celui-ci sera utilisé uniquement en interne par l’application.
- **Désactiver la télémétrie :** veuillez laisser cette case décochée – consultez [cette page pour plus de détails](../telemetry/).
- **Clé secrète :** il est crucial de définir une valeur forte et unique. Consultez la [configuration du serveur](../configuration/#existing-configuration-settings) pour savoir comment générer une clé aléatoire.
- **Variables d’environnement supplémentaires :** vous devrez définir toutes les [options de configuration](../configuration/) supplémentaires en tant que variables d’environnement préfixées par `GRAMPSWEB_`. Veuillez consulter attentivement la [documentation de configuration](../configuration/) – notamment le fait que les valeurs booléennes doivent être définies sur `true` ou `false` (tout en minuscules) lorsqu’elles sont utilisées comme variables d’environnement, ce qui constitue une erreur fréquente.

Veuillez **au minimum** définir `GRAMPSWEB_BASE_URL` sur l’URL à laquelle votre instance Gramps Web sera accessible – cela est nécessaire à son bon fonctionnement.

Vous pouvez également configurer les e-mails à cette étape, ce qui est notamment nécessaire pour les réinitialisations de mot de passe. Les variables d’environnement concernées sont :

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

Tous les paramètres de configuration peuvent être modifiés ultérieurement en cliquant sur « Edit » dans l’interface TrueNAS Apps.


### Configuration du stockage

- **Stockage des utilisateurs** : sélectionnez le chemin vers le répertoire `users` que vous avez créé précédemment.
- **Stockage de l’index** : vous pouvez conserver le paramètre par défaut « ixVolume (Dataset created automatically by the system) »
- **Stockage du cache des miniatures** : vous pouvez conserver le paramètre par défaut « ixVolume (Dataset created automatically by the system) »
- **Stockage du cache** : vous pouvez conserver le paramètre par défaut « ixVolume (Dataset created automatically by the system) »
- **Stockage des médias** : sélectionnez le chemin vers le répertoire `media` que vous avez créé précédemment.
- **Stockage de la base de données Gramps** : sélectionnez le chemin vers le répertoire `database` que vous avez créé précédemment.

### Configuration des ressources

Nous vous recommandons d’allouer au moins 2 processeurs et 4096 Mo de RAM afin de garantir un fonctionnement fluide.


## Étape 4 : Accéder à Gramps Web

Une fois l’application déployée, vous pouvez accéder à Gramps Web en cliquant sur le bouton « Web UI » dans l’interface TrueNAS Apps. Vous devriez voir l’assistant d’intégration « Welcome to Gramps Web ».

Si vous souhaitez permettre aux utilisateurs d’accéder à votre interface Gramps Web, **n’exposez pas** directement l’application sur Internet, mais passez à l’étape suivante.


## Étape 5 : Configurer un proxy inverse

Pour exposer votre instance Gramps Web aux utilisateurs de manière sécurisée, il est recommandé de configurer un proxy inverse. Cela vous permet de gérer les certificats SSL/TLS et de contrôler l’accès.

L’option la plus simple consiste à utiliser l’application officielle TrueNAS Nginx Proxy Manager. Recherchez l’application dans l’interface TrueNAS Apps et installez-la. Vous pouvez conserver tous les paramètres par défaut, mais nous vous recommandons de définir une variable d’environnement supplémentaire : `DISABLE_IPV6` avec la valeur `true`, afin d’éviter d’éventuels problèmes liés à IPv6.

Une fois l’application déployée, ouvrez l’interface web de Nginx Proxy Manager et créez un nouvel hôte proxy avec les paramètres suivants :

- Schéma : `http`
- Nom d’hôte / adresse IP de transfert : le nom d’hôte de votre serveur TrueNAS (par exemple, `truenas`)
- Port de transfert : le port attribué à votre application Gramps Web (consultez l’interface TrueNAS Apps pour connaître le port exact)
- Dans l’onglet « SSL », cochez « Force SSL »
- Sous « Certificats SSL », sélectionnez « Add SSL Certificate » > « Let's Encrypt » pour créer un nouveau certificat Let's Encrypt pour votre domaine.

Veuillez consulter la [documentation de Nginx Proxy Manager](https://nginxproxymanager.com/guide/) pour plus de détails sur la configuration de votre routeur et l’obtention de certificats SSL.
