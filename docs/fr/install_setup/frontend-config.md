---
title: Personnalisation du frontend
description: Comment modifier le comportement du frontend de Gramps Web avec les options de son fichier config.js.
---

Le frontend de Gramps Web est une application Javascript déployée sous la forme d’un ensemble de fichiers HTML, CSS et Javascript statiques. Normalement, aucune configuration particulière n’est nécessaire pour le frontend. Cependant, certains comportements peuvent être modifiés en définissant les options appropriées dans le fichier `config.js` à la racine de la distribution.

Le fichier doit avoir la structure suivante :

```javascript
window.grampsjsConfig = {
    option: value
}
```

Avec la [configuration basée sur Docker Compose](../deployment/), créez le fichier `config.js` à côté de votre fichier `docker-compose.yml`. Montez-le ensuite en ajoutant la dernière ligne ci-dessous aux `volumes:` du bloc `grampsweb:` :

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Exécutez `docker compose up -d` pour appliquer la modification. Créez le fichier avant cette étape : s’il est absent, Docker crée à la place un répertoire portant ce nom. Si vous modifiez le fichier ultérieurement, exécutez `docker compose restart grampsweb`.

Les clés d’options suivantes existent.

Clé |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Si la valeur est true, masque le lien ADN dans la barre de navigation.
`hideRegisterLink` | boolean | Si la valeur est true, masque le lien d’inscription sur la page de connexion. Cette option doit être utilisée pour les déploiements multi-arbres. Elle masque uniquement le lien ; pour interdire l’inscription, définissez `REGISTRATION_DISABLED` dans la [configuration du serveur](../configuration/), ce qui masque également le lien depuis Gramps Web API 3.26.
`loginRedirect` | string | URL vers laquelle rediriger lorsque vous n’êtes pas connecté et que vous accédez à une page autre que « login » ou « register »
`mapBaseStyleLight` | string | URL du style MapLibre pour le fond de carte dans le thème clair (par défaut : `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL du style MapLibre pour le fond de carte dans le thème sombre (par défaut : `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL du style MapLibre pour la superposition OpenHistoricalMap (par défaut : `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Si la valeur est false, supprime de la carte la couche des [bâtiments Wikidata](../../user-guide/map/#wikidata-buildings) (par défaut : true)
`pluginDevUrl` | string | Adresse d’un plugin à charger pendant le [développement de plugins](../../development/plugins/). Seules les adresses locales sont acceptées.
`pluginMirrors` | array | Sites depuis lesquels les plugins peuvent être installés (par défaut : `https://plugins.grampsweb.org`), voir [ci-dessous](#plugins)
`pluginsEnabled` | boolean | Si la valeur est false, aucun [plugin](../../administration/plugins/) ne peut être installé ou chargé (par défaut : true)

## Plugins

Les propriétaires d’arbres peuvent installer des [plugins](../../administration/plugins/), et chaque utilisateur décide de les charger ou non. Pour désactiver les plugins sur l’ensemble du serveur, définissez `pluginsEnabled` sur `false` :

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Les plugins sont installés depuis `https://plugins.grampsweb.org`. Pour utiliser [un autre miroir](../../development/plugins/#host-your-own-plugins), définissez `pluginMirrors`. Cette option remplace le miroir par défaut ; indiquez donc les deux si vous souhaitez le conserver :

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Les plugins se chargent uniquement si Gramps Web est servi via HTTPS ou sur `localhost`. Si votre serveur web envoie une politique de sécurité du contenu, celle-ci doit autoriser `blob:` dans `script-src` ainsi que les adresses des miroirs dans `connect-src`.
