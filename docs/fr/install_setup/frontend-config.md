---
title: Personnalisation du frontend
description: Comment modifier le comportement du frontend de Gramps Web à l’aide d’options dans son fichier config.js.
---

Le frontend de Gramps Web est une application JavaScript déployée sous la forme d’un ensemble de fichiers HTML, CSS et JavaScript statiques. Normalement, aucune configuration particulière n’est nécessaire pour le frontend. Toutefois, certains comportements peuvent être modifiés en définissant les options appropriées dans le fichier `config.js` situé à la racine de la distribution.

Le fichier doit avoir la structure suivante :

```javascript
window.grampsjsConfig = {
    option: value
}
```

Les clés d’options suivantes existent.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Si cette valeur est vraie, masquez le lien vers l’ADN dans la barre de navigation.
`hideRegisterLink` | boolean | Si cette valeur est vraie, masquez le lien d’inscription sur la page de connexion. Cette option doit être utilisée pour les déploiements comportant plusieurs arbres. Elle masque uniquement le lien ; pour interdire l’inscription, définissez `REGISTRATION_DISABLED` dans la [configuration du serveur](../configuration/), ce qui masque également le lien depuis Gramps Web API 3.26.
`loginRedirect` | string | URL vers laquelle rediriger l’utilisateur lorsqu’il n’est pas connecté et qu’il accède à une page autre que « login » ou « register »
`mapBaseStyleLight` | string | URL du style MapLibre pour la carte de base dans le thème clair (valeur par défaut : `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL du style MapLibre pour la carte de base dans le thème sombre (valeur par défaut : `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL du style MapLibre pour la superposition OpenHistoricalMap (valeur par défaut : `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Si cette valeur est fausse, supprimez la couche [bâtiments Wikidata](../../user-guide/map/#wikidata-buildings) de la carte (valeur par défaut : true)
