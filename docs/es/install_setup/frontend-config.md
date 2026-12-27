---
title: Personalización del frontend
description: Cómo cambiar el comportamiento del frontend de Gramps Web mediante opciones en su archivo config.js.
---

El frontend de Gramps Web es una aplicación Javascript que se implementa como un conjunto de archivos estáticos HTML, CSS y Javascript. Normalmente, no es necesaria ninguna configuración especial para el frontend. Sin embargo, puedes cambiar algunos comportamientos estableciendo las opciones adecuadas en el archivo `config.js` situado en la raíz de la distribución.

El archivo debe tener la siguiente estructura:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Con la [configuración basada en Docker Compose](../deployment/), crea el archivo `config.js` junto a tu `docker-compose.yml`. Después, móntalo añadiendo la última línea siguiente a `volumes:` del bloque `grampsweb:`:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Ejecuta `docker compose up -d` para aplicar el cambio. Crea el archivo antes de hacerlo: si falta, Docker crea un directorio con ese nombre. Si editas el archivo posteriormente, ejecuta `docker compose restart grampsweb`.

Existen las siguientes claves de opciones.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Si es true, oculta el enlace al ADN en la barra de navegación.
`hideRegisterLink` | boolean | Si es true, oculta el enlace de registro en la página de inicio de sesión. Debes usarlo en implementaciones con varios árboles. Solo oculta el enlace; para impedir el registro, establece `REGISTRATION_DISABLED` en la [configuración del servidor](../configuration/), que desde Gramps Web API 3.26 también oculta el enlace.
`loginRedirect` | string | URL a la que se redirige cuando no has iniciado sesión y navegas a cualquier página distinta de "login" o "register"
`mapBaseStyleLight` | string | URL del estilo de MapLibre para el mapa base en el tema claro (valor predeterminado: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL del estilo de MapLibre para el mapa base en el tema oscuro (valor predeterminado: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL del estilo de MapLibre para la superposición de OpenHistoricalMap (valor predeterminado: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Si es false, elimina del mapa la capa de [edificios de Wikidata](../../user-guide/map/#wikidata-buildings) (valor predeterminado: true)
`pluginDevUrl` | string | Dirección de un plugin que se cargará durante el [desarrollo de plugins](../../development/plugins/). Solo se aceptan direcciones locales.
`pluginMirrors` | array | Sitios desde los que se pueden instalar plugins (valor predeterminado: `https://plugins.grampsweb.org`); consulta [más abajo](#plugins)
`pluginsEnabled` | boolean | Si es true, los propietarios de los árboles pueden instalar [plugins](../../administration/plugins/) (valor predeterminado: false)

## Plugins

Para permitir que los propietarios de los árboles instalen [plugins](../../administration/plugins/), establece `pluginsEnabled`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true
}
```

Los plugins se instalan desde `https://plugins.grampsweb.org`. Para usar [otro espejo](../../development/plugins/#host-your-own-plugins), establece `pluginMirrors`. Esto reemplaza el valor predeterminado, así que incluye ambos si quieres conservarlo:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true,
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Los plugins solo se cargan si Gramps Web se sirve mediante HTTPS o en `localhost`. Si tu servidor web envía una política de seguridad de contenido, debe permitir `blob:` en `script-src` y las direcciones de los espejos en `connect-src`.
