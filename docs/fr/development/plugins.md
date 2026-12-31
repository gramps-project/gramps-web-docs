---
title: Développer des plugins
description: Comment écrire, tester et publier un plugin qui étend Gramps Web avec des fonctionnalités supplémentaires.
---

Un plugin étend Gramps Web, par exemple avec des pages, des cartes de tableau de bord, des arbres généalogiques et des sections sur les pages des personnes ou des lieux, sans modifier Gramps Web lui-même. Il s’agit d’un module JavaScript qui s’exécute dans le navigateur et fonctionne avec l’arbre via l’[API Gramps Web](../backend/api/), avec les permissions de l’utilisateur connecté. Il ne peut rien ajouter au backend.

:::caution
L’API des plugins est expérimentale et peut encore changer.
:::

## Où trouver quoi

- [Modèle de plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) – le dépôt de départ, avec la compilation, les vérifications et un exemple de page et de carte
- [SDK des plugins](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – la référence de tout ce qu’un plugin peut utiliser
- [Plugin de saisie de données](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – un exemple complet
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – l’emplacement où les plugins sont publiés

## Écrire et tester un plugin

1. Créez un dépôt à partir du [modèle de plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) et choisissez une `key` et un nom comme indiqué dans son README. La clé ne peut plus être modifiée après la première version.
2. Exécutez `npm install`, puis `npm run dev`. Le plugin est alors disponible à l’adresse `http://localhost:8002` et est reconstruit à chaque modification.
3. Dans le fichier [`config.js`](../../install_setup/frontend-config/) d’une [instance locale de Gramps Web](../frontend/setup/), définissez l’adresse du plugin et rechargez la page :

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web charge alors le plugin à chaque chargement de page, sans l’installer. Seules les adresses de votre propre ordinateur sont acceptées.

## Publier un plugin

1. Assurez-vous que le dépôt est public, qu’il dispose d’une licence open source reconnue par GitHub et qu’il contient `package-lock.json`.
2. Publiez une version GitHub dont la balise correspond à la `version` dans `manifest.json`, telle que `1.0.0` ou `v1.0.0`.
3. Ouvrez une pull request qui ajoute votre dépôt à `plugins.yaml` dans [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins).

Après qu’un mainteneur l’aura examiné et fusionné, les propriétaires d’arbres pourront installer le plugin, qui apparaîtra dans la [liste des plugins](../../plugins/) dans un délai d’environ un jour. La liste utilise le nom et la description, ainsi que leurs `translations` s’il y en a, depuis `manifest.json`, et crée un lien vers votre dépôt. Décrivez donc dans le README ce que fait le plugin et comment l’utiliser.

### Nouvelles versions

Chaque nouvelle version GitHub est publiée dans un délai d’environ une heure, sans nouvelle pull request. Ses notes de version sont affichées aux propriétaires d’arbres lorsqu’ils effectuent une mise à jour. Les préversions ne sont pas publiées.

Une version qui ne se compile pas ou qui échoue aux vérifications est ignorée et ne fait pas l’objet d’une nouvelle tentative. Corrigez-la avec une nouvelle version. `npm run check` exécute les mêmes vérifications sur votre ordinateur.

## Héberger vos propres plugins

Pour proposer des plugins uniquement sur votre propre serveur, vous pouvez par exemple exécuter un miroir : un site tel que `plugins.grampsweb.org` proposant les plugins de votre choix. Les dépôts des plugins doivent tout de même être publics. Consultez le [README de gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) pour savoir comment en créer un, ainsi que [`pluginMirrors`](../../install_setup/frontend-config/#plugins) pour savoir comment l’utiliser.
