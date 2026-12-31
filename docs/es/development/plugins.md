---
title: Desarrollo de plugins
description: Cómo escribir, probar y publicar un plugin que amplía Gramps Web con funciones adicionales.
---

Un plugin amplía Gramps Web, por ejemplo, con páginas, tarjetas del panel, gráficos de árboles genealógicos y secciones en las páginas de personas o lugares, sin modificar Gramps Web. Es un módulo de JavaScript que se ejecuta en el navegador y funciona con el árbol a través de la [API de Gramps Web](../backend/api/), con los permisos del usuario que ha iniciado sesión. No puede añadir nada al backend.

:::caution
La API de plugins es experimental y todavía puede cambiar.
:::

## Dónde encontrar cada cosa

- [Plantilla de plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) – el repositorio desde el que empezar, con compilación, comprobaciones y un ejemplo de página y tarjeta
- [SDK de plugins](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – la referencia de todo lo que puede usar un plugin
- [Plugin de introducción de datos](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – un ejemplo completo
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – donde se publican los plugins

## Escribe y prueba un plugin

1. Crea un repositorio a partir de la [plantilla de plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) y elige una `key` y un nombre, tal como se describe en su README. La clave no se puede cambiar después de la primera versión.
2. Ejecuta `npm install` y `npm run dev`. Esto sirve el plugin en `http://localhost:8002` y lo vuelve a compilar con cada cambio.
3. En el [`config.js`](../../install_setup/frontend-config/) de un [Gramps Web local](../frontend/setup/), establece la dirección del plugin y vuelve a cargar la página:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web carga entonces el plugin cada vez que se carga una página, sin instalarlo. Solo se aceptan direcciones de tu propio ordenador.

## Publica un plugin

1. Asegúrate de que el repositorio sea público, tenga una licencia de código abierto reconocida por GitHub y contenga `package-lock.json`.
2. Publica una versión de GitHub cuya etiqueta sea la `version` de `manifest.json`, como `1.0.0` o `v1.0.0`.
3. Abre una solicitud de incorporación de cambios que añada tu repositorio a `plugins.yaml` en [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins).

Después de que un responsable lo haya revisado y fusionado, los propietarios de árboles pueden instalar el plugin, y este aparece en la [lista de plugins](../../plugins/) aproximadamente un día después. La lista toma el nombre y la descripción, así como sus `translations` si las hay, de `manifest.json`, y enlaza con tu repositorio; por eso, describe en el README qué hace el plugin y cómo usarlo.

### Nuevas versiones

Cada versión posterior de GitHub se publica aproximadamente en una hora, sin otra solicitud de incorporación de cambios. Sus notas de versión se muestran a los propietarios de árboles cuando actualizan. Las versiones preliminares no se publican.

Una versión que no se compile o no supere las comprobaciones se omite y no se vuelve a intentar, así que corrígela con una nueva versión. `npm run check` ejecuta las mismas comprobaciones en tu ordenador.

## Aloja tus propios plugins

Para ofrecer plugins solo en tu propio servidor, por ejemplo, puedes ejecutar un espejo: un sitio como `plugins.grampsweb.org` con tu propia selección de plugins. Los repositorios de los plugins aún tienen que ser públicos. Consulta el [README de gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) para saber cómo crear uno, y [`pluginMirrors`](../../install_setup/frontend-config/#plugins) para saber cómo usarlo.
