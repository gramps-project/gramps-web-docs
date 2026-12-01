---
title: Personalización del frontend
description: Cómo cambiar el comportamiento del frontend de Gramps Web con opciones en su archivo config.js.
---

El frontend de Gramps Web es una aplicación Javascript que se implementa como un conjunto de archivos estáticos HTML, CSS y Javascript. Normalmente, no es necesaria ninguna configuración especial para el frontend. Sin embargo, puedes cambiar algunos comportamientos estableciendo las opciones adecuadas en el archivo `config.js` ubicado en la raíz de la distribución.

El archivo debe tener la siguiente estructura:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Existen las siguientes claves de opciones.

Clave |Tipo | Descripción 
----|-----|-----------
`hideDNALink` | boolean | Si es true, oculta el enlace de ADN en la barra de navegación.
`hideRegisterLink` | boolean | Si es true, oculta el enlace de registro en la página de inicio de sesión. Debes usarlo para implementaciones con varios árboles. Solo oculta el enlace; para impedir el registro, establece `REGISTRATION_DISABLED` en la [configuración del servidor](../configuration/), que desde Gramps Web API 3.26 también oculta el enlace.
`loginRedirect` | string | URL a la que se redirige cuando no has iniciado sesión y navegas a cualquier página distinta de "login" o "register"
`mapBaseStyleLight` | string | URL del estilo de MapLibre para el mapa base en el tema claro (valor predeterminado: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL del estilo de MapLibre para el mapa base en el tema oscuro (valor predeterminado: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL del estilo de MapLibre para la superposición de OpenHistoricalMap (valor predeterminado: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Si es false, elimina del mapa la capa de [edificios de Wikidata](../../user-guide/map/#wikidata-buildings) (valor predeterminado: true)
