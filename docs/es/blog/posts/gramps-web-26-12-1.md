---
title: 'Gramps Web 26.12.1: nuevos gráficos de árbol genealógico, tablero de tareas y mapa de calor'
date: 2026-12-20
author: David Straub
description: Gramps Web 26.12.1 añade un gráfico de periodos de vida, un gráfico de abanico bidireccional, un gráfico que muestra la relación entre dos personas, un tablero para tareas de investigación y un mapa de calor de tus lugares.
---

Justo a tiempo para las fiestas, Gramps Web 26.12.1 añade varias formas nuevas de ver tu árbol genealógico: los periodos de vida de tus antepasados en un mismo eje temporal, un gráfico de abanico que incluye a la pareja y los hijos, y un gráfico que muestra cómo están relacionadas dos personas.
Las tareas de investigación se pueden mostrar en un tablero, el mapa tiene un mapa de calor y la página para gestionar usuarios se ha rediseñado.

## Gráficos del árbol genealógico

### Periodos de vida

![Gráfico de periodos de vida de Jorge V, con barras para sus abuelos, padres e hijos en un eje temporal común](/blog/gramps-web-26-12-1/lifespans.png)

El nuevo gráfico de [Periodos de vida](../../../../../user-guide/tree/#lifespans) muestra a una persona, sus antepasados y sus hijos como barras en un eje temporal común, agrupadas por generación.
Puedes ver de un vistazo quiénes estaban vivos al mismo tiempo; por ejemplo, si alguien podría haber conocido a sus bisabuelos.
Los matrimonios y los nacimientos de los hijos aparecen marcados en las barras, junto con la edad del progenitor.
Cuando una fecha es solo aproximada o falta, la barra se desvanece.
Este gráfico fue aportado por [@sharst](https://github.com/sharst).

### Gráfico de abanico bidireccional

![Gráfico de abanico bidireccional de Jorge V, con tres generaciones de antepasados desplegadas sobre él y su esposa María de Teck y sus hijos debajo](/blog/gramps-web-26-12-1/two-way-fan-chart.png)

Ahora el gráfico de abanico puede mostrar debajo de los antepasados a la pareja y los hijos de una persona.
Para cambiar a este tipo, establece el tipo de gráfico de abanico como **Gráfico de abanico bidireccional** en las [preferencias de gráficos](../../../../../user-guide/tree/#fan-chart).
Los nombres en ambos tipos de gráficos de abanico también se distribuyen de forma más uniforme y son más fáciles de leer.
Ambas mejoras fueron aportadas por [@michaelarnauts](https://github.com/michaelarnauts).

### Relación entre dos personas

![Gráfico de relaciones que conecta a Jorge V y Nicolás II a través de sus madres, las hermanas Alejandra y Dagmar de Dinamarca, y sus abuelos Cristián IX y Luisa de Hesse-Kassel](/blog/gramps-web-26-12-1/relationship.png)

En el [gráfico de relaciones](../../../../../user-guide/tree/#relationship-graph), ahora puedes elegir una segunda persona para ver cómo están conectadas.
El gráfico muestra únicamente a las personas que las conectan, ya sea por consanguinidad o matrimonio, o solo a través de parientes consanguíneos.
En la página de una persona, la relación con tu persona de inicio ahora enlaza a este gráfico, para que puedas ver qué hay detrás de una etiqueta como «primo segundo con una generación de diferencia».

El gráfico de relaciones también es más fácil de seguir en familias grandes: las líneas paralelas están más separadas y las líneas de distintas familias tienen un pequeño espacio donde se cruzan.

## Tablero de tareas

![Tablero de tareas con las columnas Abiertas, En curso, Bloqueadas y Terminadas, y tareas de investigación como «Encontrar el registro de bautismo de María de Teck», con etiquetas, prioridad y antigüedad](/blog/gramps-web-26-12-1/task-board.png)

Ahora las [tareas de investigación](../../../../../user-guide/tasks/#board-view) se pueden mostrar en un tablero con una columna por estado.
Arrastra una tarea a otra columna cuando empieces a trabajar en ella, te quedes atascado o la termines.
La lista sigue disponible y ahora agrupa las tareas por estado o prioridad.
El tablero y la lista agrupada fueron aportados por [@Spenhouet](https://github.com/Spenhouet).

Las tareas terminadas ahora se ocultan 14 días después de su último cambio, tanto en la lista como en el tablero.
No se eliminan: puedes volver a mostrarlas en cualquier momento o [cambiar el número de días o desactivar esta opción](../../../../../user-guide/tasks/#hidden-done-tasks).

## Mapa de calor

![Mapa de calor de lugares de Inglaterra e Irlanda, con la mayoría de los acontecimientos alrededor de Londres y Windsor, y el selector de capas con los ajustes de tamaño e intensidad](/blog/gramps-web-26-12-1/heat-map.png)

En un árbol grande, cientos de marcadores en el mapa dificultan saber dónde transcurrió la mayor parte de la vida de tu familia.
El [mapa de calor](../../../../../user-guide/map/#heat-map) lo muestra según el número de acontecimientos en cada lugar.
Funciona junto con los filtros y el control deslizante de tiempo, para que puedas seguir cómo se desplazó una familia a lo largo de los siglos o consultar únicamente los antepasados de una persona.
El mapa de calor también fue aportado por [@Spenhouet](https://github.com/Spenhouet).

## Gestión de usuarios

![Página de gestión de usuarios con una cuenta pendiente encima de la lista de usuarios, que aparecen con su foto o iniciales, dirección de correo electrónico, rol y persona vinculada](/blog/gramps-web-26-12-1/manage-users.png)

La página para [gestionar usuarios](../../../../../administration/users/) se ha rediseñado.
Las cuentas nuevas que esperan aprobación ahora aparecen por separado en la parte superior, por lo que ya no tienes que buscarlas entre todos los usuarios.
La lista muestra la persona del árbol a la que está vinculada cada cuenta, se puede ordenar y se puede usar en un teléfono.

## Otras mejoras

- **Opciones de informes más claras.** Ahora cada opción muestra su propio nombre. Antes, informes como el gráfico de estadísticas mostraban el mismo texto de ayuda junto a varias opciones.
- **Los nombres de los objetos siguen siendo legibles en las listas**, por ejemplo en el panel, cuando un objeto tiene muchas etiquetas.
- **Relaciones corregidas.** Los antepasados directos, desde los bisabuelos en adelante, ya no aparecen también como parientes políticos.
- **Las fechas inciertas en la línea de tiempo** ahora se gestionan correctamente cuando la limitas a un periodo.
- **Los árboles muy grandes** con más de unos 330.000 objetos se pueden importar de nuevo sin que se produzca un error del índice de búsqueda.

## Notas para administradores

**Recomendamos actualizar todos los servidores, porque Gramps Web API 3.27.2 incluye correcciones para dos problemas de seguridad:**

- Los editores podían usar informes para leer archivos de imagen [fuera de la carpeta de medios](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784). Los archivos multimedia almacenados en S3 u otro almacenamiento de objetos no quedaron expuestos. Las imágenes en [informes](../../../../../user-guide/reports/#running-a-report) nunca fueron compatibles oficialmente y las opciones de imagen se han eliminado.
- Los archivos HTML subidos podían [ejecutar scripts en el navegador](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc) de un usuario que los abriera. Ahora los archivos HTML y las imágenes SVG se descargan en lugar de abrirse.

Con la configuración estándar de Docker, no es necesario realizar pasos adicionales para actualizar. Si ejecutas la aplicación y la API por separado, actualiza ambas.

## Gracias

Muchas gracias a todas las personas que contribuyeron con código a esta versión:
[@jat255](https://github.com/jat255) (primera contribución),
[@michaelarnauts](https://github.com/michaelarnauts) (primera contribución),
[@sharst](https://github.com/sharst) y
[@Spenhouet](https://github.com/Spenhouet) (primera contribución),
así como a todas las personas traductoras de [Weblate](https://hosted.weblate.org/projects/gramps-project/) que mantienen Gramps Web disponible en tantos idiomas.

## Todos los cambios

La lista completa de cambios, con enlaces a cada solicitud de incorporación de cambios, se encuentra en las [notas de la versión en GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1).
