---
title: Personnalisation du frontend
---

Le frontend de Gramps Web est une application JavaScript déployée sous la forme d’un ensemble de fichiers HTML, CSS et JavaScript statiques. Normalement, aucune configuration particulière n’est nécessaire pour le frontend. Cependant, certains comportements peuvent être modifiés en définissant les options appropriées dans le fichier `config.js` à la racine de la distribution.

Le fichier doit avoir la structure suivante :

```javascript
window.grampsjsConfig = {
    option: value
}
```

Les clés d’option suivantes existent.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Si la valeur est true, masquez le lien vers l’ADN dans la barre de navigation.
`hideRegisterLink` | boolean | Si la valeur est true, masquez le lien d’inscription sur la page de connexion. Cette option doit être utilisée pour les déploiements avec plusieurs arbres. Elle masque uniquement le lien ; pour interdire l’inscription, définissez `REGISTRATION_DISABLED` dans la [configuration du serveur](../configuration/), ce qui, depuis Gramps Web API 3.26, masque également le lien.
`loginRedirect` | string | URL vers laquelle rediriger lorsque vous n’êtes pas connecté et que vous accédez à une page autre que « login » ou « register »
`mapBaseStyleLight` | string | URL du style MapLibre pour la carte de base dans le thème clair (par défaut : `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL du style MapLibre pour la carte de base dans le thème sombre (par défaut : `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL du style MapLibre pour la superposition OpenHistoricalMap (par défaut : `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Si la valeur est false, supprimez la couche des [bâtiments Wikidata](../../user-guide/map/#wikidata-buildings) de la carte (par défaut : true)
