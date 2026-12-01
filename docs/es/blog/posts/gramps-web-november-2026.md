---
title: 'Noviembre de 2026: un aspecto renovado, un asistente de IA que edita tu árbol y mucho más'
date: 2026-11-18
author: David Straub
description: Un aspecto renovado, un asistente de IA que puede editar tu árbol, una edición más sencilla y un servidor que necesita un tercio de la memoria.
---

Noviembre trajo una de las mayores actualizaciones de la historia de Gramps Web.
La aplicación tiene un **aspecto renovado**, con un menú y un campo de búsqueda nuevos; el **asistente de IA puede proponer cambios** en tu árbol; y muchas tareas cotidianas —editar eventos, etiquetar, filtrar y reordenar— ahora son más sencillas.
Entre bastidores, la imagen Docker del servidor ocupa **menos de la mitad que antes** y un servidor inactivo necesita aproximadamente un tercio de la memoria.

Esta publicación cubre cuatro versiones de funciones de Gramps Web, de la 26.11.0 a la 26.11.3, y las versiones 3.25 y 3.26 de Gramps Web API.

## Un aspecto renovado

![Página de persona con el menú principal expandido que muestra el nombre del árbol y la búsqueda de la barra de la aplicación mostrando resultados para «Windsor» mientras se escribe](/blog/gramps-web-november-2026/app-bar.png)

El menú principal y la barra superior de la aplicación se han reconstruido, y durante el proceso se renovó el estilo de toda la aplicación.

- El **menú** se puede contraer a una barra de iconos y muestra el nombre del árbol en la parte superior.
- La **barra de la aplicación** muestra el título de la página actual.
- El **campo de búsqueda** de la barra de la aplicación muestra resultados mientras escribes y se puede limitar a ciertos tipos de objetos. Pulsa `s` para ir directamente a él.
- La **campana** abre un menú con las tareas en ejecución y las notificaciones más recientes, incluida una notificación cuando **otros usuarios cambian el árbol**.
- El panel tiene un encabezado con el nombre del árbol y una imagen de bienvenida.

Si tienes comentarios sobre el nuevo aspecto, compártelos en [este hilo del foro](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177).

## El asistente de IA puede editar tu árbol

![Tarjeta de cambios propuestos por el asistente que muestra nuevos registros con campos resaltados y un botón Aplicar](/blog/gramps-web-november-2026/ai-proposal.png)

Hasta ahora, el [asistente de IA](../../../../../user-guide/chat/) solo podía responder preguntas.
Ahora también puede proponer cambios.
Supón que encuentras a una persona en una fuente: pega una **captura de pantalla** en el chat y pide al asistente que añada la persona y una cita.
El asistente lee la imagen, comprueba lo que ya existe en tu árbol y muestra los cambios que propone en una tarjeta debajo de su respuesta, indicando cada registro que añadiría, editaría o eliminaría.
No se guarda nada hasta que haces clic en **Aplicar**, y los cambios se pueden deshacer como cualquier otra edición.

El asistente también ha mejorado al responder preguntas que necesitan filtros, como «¿qué parejas tuvieron cinco hijos o más?».

El administrador del servidor debe activar tanto las propuestas como las imágenes; consulta las [Notas para administradores](#notes-for-administrators) más abajo.

## Búsquedas más rápidas, ligeras y mejores

La parte del servidor de Gramps Web se ha reducido considerablemente:

- La imagen Docker ocupa aproximadamente **750 MB** para descargar, en lugar de 1,95 GB.
- Un servidor inactivo con la configuración predeterminada utiliza aproximadamente **0,6 GB de memoria**, en lugar de 1,8 GB.
- Las **listas** de personas y eventos son entre 4 y 7 veces más rápidas en árboles grandes, y los filtros tardan segundos en lugar de minutos.
- La **búsqueda** se ha reconstruido desde cero. Es más rápida y precisa: «birth» ya no coincide con todas las personas; además, encuentra los tipos estándar por su nombre en tu idioma, por lo que «Taufe» encuentra bautismos en alemán.

Esto ha sido posible gracias a la eliminación de la búsqueda semántica, una función que impulsaba la primera versión del asistente de IA, pero que necesitaba muchos recursos del servidor.
El asistente ya no la necesita.

## Edición más sencilla

- **Arrastra y suelta** para reordenar filas y elementos multimedia de la galería en el modo de edición; en las pantallas táctiles, mantén pulsado.
- Un **editor de fechas** renovado explica cada tipo de fecha y detecta días y meses no válidos.
- Haz clic en el **título** de una tarea, fuente, repositorio u objeto multimedia para editarlo directamente en el encabezado.
- Editar un **evento** desde la página de una persona o familia ahora edita el evento en sí, con su tipo, fecha, descripción y lugar. Se te pedirá confirmación si otras personas comparten el evento.
- En la página de un evento, puedes añadir y eliminar **participantes**, así como asignarles un rol diferente; además, su vínculo con el evento puede tener sus propias citas, notas y atributos.

## Trabajar con muchos objetos

- Los objetos seleccionados en las vistas de lista se pueden **etiquetar** y **hacer privados o públicos** de una sola vez; además, **seleccionar todo** selecciona todo lo que coincide con los filtros actuales.
- Las [etiquetas](../../../../../user-guide/tags/) se muestran en todas las tablas y en los resultados de búsqueda.
- Las listas tienen **más filtros**; por ejemplo, personas por nombre o fuentes por autor. También puedes guardar filtros avanzados en tu dispositivo.
- La [lista de tareas](../../../../../user-guide/tasks/) se puede filtrar y ordenar, y cada fila tiene un menú de estado.
- Los enlaces se pueden abrir en una pestaña nueva.

## Privacidad

Los eventos, nombres, atributos, direcciones y otras partes de un registro ahora muestran un **candado** cuando son [privados](../../../../../user-guide/privacy/), y sus diálogos de edición tienen un interruptor de privacidad.
Un candado relleno significa que el objeto en sí es privado; un candado con el contorno significa que solo el vínculo con él es privado.
Las coincidencias de ADN y los datos de ADN-Y también se pueden hacer privados.

## ADN

- Las [coincidencias de ADN](../../../../../user-guide/dna-matches/) muestran una **relación estimada** basada en sus segmentos compartidos, con una advertencia cuando no coincide con la relación registrada en el árbol.
- El [navegador de cromosomas](../../../../../user-guide/chromosome-browser/) puede colorear las coincidencias según los antepasados comunes, ya no oculta los segmentos superpuestos y se puede descargar como SVG.
- El linaje de [ADN-Y](../../../../../user-guide/y-dna/) incluye la línea paterna documentada en tu árbol, y cada clado enlaza con el árbol de YFull.

## Importar y exportar

La [importación](../../../../../administration/import/) tiene su propia página, y un árbol vacío muestra un bloque de **Primeros pasos** que lleva a ella.
Las importaciones muestran su progreso, te avisan cuando el árbol ya contiene personas e indican qué elementos no se han podido importar; el informe se puede copiar o descargar para compartirlo en el foro.
Las importaciones de GEDCOM 7 son más completas e incluyen ahora testigos, relaciones adoptivas y de acogida, residencias y ocupaciones.
Los archivos multimedia de otros programas se comparan por nombre de archivo, de modo que una ruta como `C:\Users\…\grandpa.jpg` encuentra `grandpa.jpg` en el archivo ZIP.

Las [exportaciones](../../../../../administration/export/) ofrecen un botón de **Descargar** cuando el archivo está listo.

## Ayuda en la aplicación

Las pantallas que necesitan conocimientos que la interfaz no puede proporcionar ahora tienen un **botón de ayuda** junto a su encabezado, que abre la página correspondiente de esta documentación en tu idioma.
La documentación tiene páginas nuevas para el [índice de búsqueda](../../../../../administration/search-index/), [Comprobar y reparar](../../../../../administration/check-repair/) y las [copias de seguridad](../../../../../administration/backups/).

## Otras mejoras

- La vista multimedia abre los elementos multimedia en el **visor emergente**; los vídeos reciben miniaturas, y el audio y el vídeo se reproducen en el visor emergente, en las publicaciones del blog y en las notas.
- El **mapa histórico** sigue el control deslizante del año en tiempo real, su opacidad se puede cambiar y se puede alinear con mayor precisión.
- La **cronología** y el **mapa** incluyen eventos familiares, como matrimonios.
- El **gráfico de relaciones** abre una vista previa de la familia, y su grado de separación ya no está limitado a 6.
- Los eventos muestran el **nombre histórico** de su lugar en la fecha del evento.
- El **gráfico de abanico** colorea según el apellido del nombre de nacimiento y ya no se queda sin memoria con muchas generaciones.
- Cambiar tu contraseña **mantiene abierta tu sesión** y cierra tu sesión en el resto de lugares.
- Volver a iniciar sesión ofrece los métodos de inicio de sesión vinculados a tu cuenta.

## Notas para administradores

**Con la configuración estándar de Docker, no es necesario hacer nada.**
El índice de búsqueda de cada árbol se reconstruye en segundo plano la primera vez que se abre, por lo que los resultados de búsqueda pueden estar incompletos durante un breve periodo después de la actualización.

Solo necesitas actuar en estos casos:

- **PostgreSQL anterior a la versión 12:** actualízalo, ya que el nuevo índice de búsqueda necesita PostgreSQL 12 o posterior.
- **Modelos de Cohere, Hugging Face o xAI para el asistente de IA:** cambia a otro proveedor. Los modelos de Hugging Face siguen estando disponibles mediante su punto de acceso compatible con OpenAI.
- **Punto de entrada personalizado:** ejecuta `python3 -m gramps_webapi --config <config> user migrate`.
- **Instalación con pip:** se requiere `gramps-gedcom7` 0.6.0 o posterior.

Nuevas opciones para el [asistente de IA](../../../../../install_setup/chat/):

- `LLM_ALLOW_WRITE_PROPOSALS` permite que el asistente proponga cambios a los usuarios con derechos de edición. Añade aproximadamente 3.300 tokens por solicitud para ellos.
- `LLM_VISION` se debe establecer si tu modelo acepta imágenes. Cada imagen cuenta como una unidad de uso de IA.

Las opciones `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` y `VECTOR_EMBEDDING_API_KEY` se ignoran y se pueden eliminar.
En SQLite, puedes eliminar `search_index.db` antes de actualizar para liberar espacio en disco, ya que de todos modos se reconstruye.

El mapa requiere ahora un navegador compatible con WebGL2.

Las imágenes de lanzamiento de Gramps Web 26.11.3 contienen Gramps Web API 3.26, que necesitan varias de las nuevas funciones. Si ejecutas la aplicación y la API por separado, actualiza ambas.

## Gracias

Estas versiones contienen bastante más de 100 solicitudes de incorporación de cambios.
Muchas gracias a todas las personas que contribuyeron con código, especialmente a quienes lo hicieron por primera vez:
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (primera contribución),
[@igordutra](https://github.com/igordutra) (primera contribución),
[@jayhemnani9910](https://github.com/jayhemnani9910) (primera contribución),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (primera contribución),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (primera contribución),
[@pcc0x](https://github.com/pcc0x) (primera contribución),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) y
[@thobgg](https://github.com/thobgg) (primera contribución),
así como a todas las personas traductoras de [Weblate](https://hosted.weblate.org/projects/gramps-project/) que mantienen Gramps Web disponible en tantos idiomas.

## Todos los cambios

La lista completa de cambios, con enlaces a cada solicitud de incorporación de cambios, se encuentra en las notas de la versión en GitHub:

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)
