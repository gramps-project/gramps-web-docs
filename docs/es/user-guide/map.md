---
title: Mapa
description: Cómo explorar los lugares de tu árbol genealógico en el mapa de Gramps Web, con mapas históricos, superposiciones personalizadas y un control deslizante de tiempo.
---

La página Mapa muestra todos los lugares de tu árbol genealógico como marcadores interactivos en un mapa geográfico. Puedes acceder a ella desde la barra lateral.

## Marcadores de lugares

Solo se muestran en el mapa los lugares que tienen coordenadas GPS almacenadas en la base de datos de Gramps. Los lugares sin coordenadas se omiten silenciosamente. Puedes establecer las coordenadas GPS en la página de detalles del lugar (edita el lugar y completa los campos de latitud y longitud).

:::tip
Si faltan muchos de tus lugares en el mapa, abre la página de detalles de un lugar y comprueba si tiene establecidas la latitud y la longitud. Puedes añadir o corregir las coordenadas directamente desde la vista de edición del lugar.
:::

Cada lugar con coordenadas se muestra como un marcador. Al hacer clic en un marcador, se abre una tarjeta de resumen que muestra el nombre del lugar y sus eventos y personas vinculados. Haz clic en el nombre del lugar en la tarjeta para abrir la página completa de detalles del lugar.

## Buscar

El cuadro de búsqueda situado en la esquina superior izquierda del mapa busca mientras escribes y agrupa los resultados bajo tres encabezados:

- **Lugares** – lugares de tu árbol genealógico. Al seleccionar uno, el mapa se desplaza hasta él y resalta su marcador.
- **Personas** – personas de tu árbol genealógico. Al seleccionar una, el mapa cambia a la vista de persona descrita [a continuación](#seguir-a-una-persona-por-el-mapa).
- **Externos** – ubicaciones de [OpenStreetMap](https://www.openstreetmap.org/), de cualquier lugar del mundo. Al seleccionar una, el mapa simplemente se desplaza y amplía la vista hasta esa ubicación; no filtra ni cambia los lugares de tu árbol.

Los resultados externos también son útiles al añadir coordenadas a un lugar: puedes buscar aquí la ubicación para ver dónde está antes de introducir su latitud y longitud.

## Seguir a una persona por el mapa

Al seleccionar una persona (desde el cuadro de búsqueda del mapa o mediante el botón **Abrir en el mapa** de la página de detalles de una persona), se muestran los lugares relacionados con los eventos de esa persona, incluidos los eventos de sus familias, como matrimonios, unidos por líneas en orden cronológico. Pequeñas flechas a lo largo de cada línea indican la dirección del recorrido, para que puedas seguir la vida de una persona desde su nacimiento hasta su muerte a través del mapa.

**Antepasados** en la tarjeta de la persona añade los eventos de todos sus antepasados.

Los lugares de una página de detalles de un lugar también tienen un botón **Abrir en el mapa**, que abre el mapa centrado en ese lugar.

## Control deslizante de tiempo

El control deslizante de tiempo situado en la parte inferior de la página filtra los marcadores de lugares que se muestran según el año de sus eventos asociados:

- Arrastra el controlador para seleccionar un año.
- Solo se muestran los lugares vinculados a eventos que se encuentren dentro del intervalo de tiempo seleccionado.
- Úsalo para rastrear dónde vivían tus antepasados en un momento concreto de la historia.

## Capas del mapa

Un botón de selección de capas (icono de capas apiladas, abajo a la izquierda) te permite elegir entre dos mapas base. Debajo de estos, muestra tus propias capas de mapas en «Tus mapas» (consulta [Superposiciones de mapas personalizadas](#superposiciones-de-mapas-personalizadas) y [Archivos de mapas de lugares](#archivos-de-mapas-de-lugares)) y la capa [Edificios de Wikidata](#edificios-de-wikidata) en «Externos». Cada una de ellas se puede activar y desactivar.

Las etiquetas de ambos mapas base se muestran en el idioma que seleccionaste en Gramps Web cuando los datos del mapa tienen un nombre en ese idioma, y, de lo contrario, en el nombre local.

### Mapa base

La capa predeterminada, proporcionada por [OpenFreeMap](https://openfreemap.org) (estilo Liberty para el modo claro y estilo oscuro para el modo oscuro). Es un mapa moderno de propósito general adecuado para localizar lugares.

### Mapa histórico

Cambia el mapa base a [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM), un proyecto impulsado por la comunidad que cartografía el mundo tal como existía en distintos momentos; considéralo una versión histórica de OpenStreetMap.

Cuando la capa Mapa histórico está activa, el control deslizante de tiempo también filtra los propios mosaicos del mapa: OHM muestra el mapa tal como aparecía en el año seleccionado, de modo que se muestran las fronteras, los nombres de lugares y las características históricas en lugar de las modernas. Esto permite ver tanto la ubicación de tu antepasado como el contexto geográfico y político contemporáneo en una sola vista.

:::note
La cobertura de OpenHistoricalMap varía según la región y el periodo. Las áreas o épocas con pocas contribuciones pueden mostrar un nivel limitado de detalle histórico. Si observas datos históricos ausentes o inexactos, considera [contribuir a OpenHistoricalMap](https://www.openhistoricalmap.org); es un proyecto comunitario abierto que cualquiera puede editar.
:::

## Superposiciones de mapas personalizadas

Además de las capas base integradas, puedes convertir cualquier imagen escaneada de un mapa histórico, almacenada en Gramps como un objeto **Multimedia**, en una superposición personalizada posicionada sobre el mapa actual. Esto resulta útil para escaneos de planos antiguos de ciudades, mapas parroquiales o mapas de propiedades que quieras comparar directamente con la geografía moderna o histórica.

### Georreferenciar una imagen

1. Abre el objeto multimedia correspondiente a la imagen del mapa escaneado y cambia al modo de edición.
2. Abre la pestaña «Mapa» y haz clic en **Editar coordenadas**. Se abrirá un cuadro de diálogo de georreferenciación con la imagen junto a un mapa.
3. Haz clic en **Seleccionar un punto en el mapa** y, después, haz clic en la ubicación del mapa que corresponda a un punto de la imagen. La imagen se coloca por primera vez en el mapa en cuanto se selecciona un punto.
4. Usa el control deslizante **Escala** para cambiar el tamaño de la imagen y el control deslizante **Opacidad** para ver el mapa base a través de ella mientras la posicionas.
5. Haz clic en **Alinear la imagen** y vuelve a hacer clic en el mapa para desplazar la imagen de modo que el punto fijado quede alineado con precisión.
6. Repite los pasos de escala, opacidad y alineación hasta que la imagen coincida con la geografía subyacente y, después, guarda.

Internamente, esto almacena las coordenadas de las esquinas de la imagen en un atributo `map:bounds` del objeto multimedia.

### Ver superposiciones en la página Mapa

Una vez que un objeto multimedia se ha georreferenciado de este modo, pasa a estar disponible automáticamente como una capa activable en la página Mapa. Abre el selector de capas (icono de capas apiladas, abajo a la izquierda) para mostrar u ocultar cada superposición independientemente del mapa base. Las superposiciones aparecen según el título del objeto multimedia.

Cada superposición tiene un control deslizante de opacidad debajo de su nombre, para que puedas ver el mapa base a través de ella.

## Archivos de mapas de lugares

Los lugares pueden tener archivos de mapas adjuntos como objetos multimedia, por ejemplo, los límites de una parroquia, un distrito o una propiedad, o una ruta. Se admiten archivos KML (`.kml`), GeoJSON (`.geojson`) y GPX (`.gpx`).

Cuando seleccionas un lugar en el mapa, sus archivos de mapas se dibujan sobre el mapa, usando los colores almacenados en el archivo cuando los contiene. Esto también funciona con lugares sin coordenadas: en ese caso, el mapa amplía la vista hasta el área cubierta por los archivos. Mientras el lugar está seleccionado, sus archivos aparecen en el selector de capas, dentro de «Tus mapas», donde puedes desactivar cada uno de ellos.

Para añadir un archivo de mapa a un lugar, añádelo a la galería del lugar como cualquier otro [archivo multimedia](../media/).

## Edificios de Wikidata

La capa «Edificios de Wikidata» muestra edificios registrados en [Wikidata](https://www.wikidata.org/), como iglesias, granjas o casas urbanas. Está desactivada de forma predeterminada y se puede activar en el selector de capas, dentro de «Externos». Los edificios solo se muestran cuando el mapa se amplía lo suficiente. Cuando el control deslizante de tiempo está activo, solo se muestran los edificios que existían en el momento seleccionado.

Haz clic en un edificio para ver sus detalles de Wikidata, como cuándo se construyó o demolió, sus direcciones, ocupantes y propietarios.

### Guardar un edificio como lugar

Los usuarios que pueden añadir objetos ven un botón **Guardar como lugar** en los detalles del edificio. Este abre el formulario para crear un lugar nuevo, rellenado previamente con el nombre del edificio en tu idioma, un tipo de lugar (`Granja` para las granjas y `Edificio` en los demás casos), sus coordenadas y un enlace al elemento de Wikidata. Completa el formulario, por ejemplo, seleccionando el lugar que lo contiene, y guárdalo.

Si un lugar de tu árbol se encuentra en la misma ubicación que el edificio, el botón muestra **Abrir lugar guardado** en su lugar y muestra dicho lugar.

:::note
El administrador del servidor puede eliminar la capa de edificios de Wikidata con la opción `mapWikidata` de la [configuración del frontend](../../install_setup/frontend-config/).
:::
