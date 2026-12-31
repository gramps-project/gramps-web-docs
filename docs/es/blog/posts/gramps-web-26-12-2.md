---
title: 'Gramps Web 26.12.2: plugins para todos y una mirada retrospectiva a 2026'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2 activa los plugins de forma predeterminada y añade una opción para elegir los formatos de fecha. También echamos la vista atrás a 2026 y miramos hacia Gramps 6.1.
---

La última versión del año (¡lo prometo!) activa los **plugins** para todos y te permite elegir **cómo se muestran las fechas**.
También es un buen momento para echar la vista atrás a 2026.

## Una mirada retrospectiva a 2026

La comunidad de Gramps Web creció mucho en 2026.
**58 personas contribuyeron con código**, tres veces más que el año anterior, y **unas 70 personas trabajaron en las traducciones**, en más de 35 idiomas y variantes regionales.
Se fusionaron **más de 900 solicitudes de incorporación de cambios** en la aplicación y su servidor, frente a poco menos de 200 en 2025.

Hay dos razones principales para este crecimiento.
Una es que cada vez más personas usan Gramps Web y algunas empiezan a mejorarlo.
La otra es la **IA**.
Los asistentes de programación han cambiado la forma en que muchos trabajamos en Gramps Web y han facilitado mucho empezar a colaborar, incluso para personas que nunca habían trabajado con el código.

Lo que construimos juntos este año se puede ver en toda la aplicación.
Ahora puedes [deshacer cambios](../../../../../user-guide/revisions/#undoing-a-revision) en tu árbol; los [gráficos del árbol genealógico](../../../../../user-guide/tree/) y el [mapa](../../../../../user-guide/map/) han mejorado de muchas maneras; [Gramps Web Sync](../../../../../administration/sync/) tiene una nueva interfaz; y un servidor inactivo necesita aproximadamente un tercio de la memoria que necesitaba antes.
El [asistente de IA](../../../../../user-guide/chat/) de la aplicación también ha aprendido mucho: ahora puede proponer cambios en tu árbol, leer escaneos y capturas de pantalla, y explicar cómo usar Gramps Web.

Y hoy, en Nochevieja, Gramps Web alcanzó **2.000 estrellas en GitHub**.
Este es un hito para todos nosotros: quienes escriben código, traducen, informan de errores, responden preguntas en el foro o hablan a otras personas sobre Gramps Web.
¡Podemos estar orgullosos de lo que hemos conseguido juntos!

## Plugins

Los plugins **añaden funciones a Gramps Web** sin cambiar el propio Gramps Web.
Se introdujeron como una vista previa para desarrolladores en la versión 26.12.0.
A partir de esta versión, **los propietarios de árboles pueden instalarlos** sin que el administrador del servidor tenga que activarlos primero.
Si no instalas ninguno, nada cambia.

### ¿Por qué plugins?

Con una comunidad en crecimiento surgen más ideas de las que una aplicación puede contener.
Muchas son excelentes para algunos usuarios, pero cada función del propio Gramps Web también tiene que ser mantenida, traducida y comprendida por todos los demás.

Los plugins dejan espacio para estas ideas.
Sus desarrolladores deciden qué hace un plugin y cuándo lanzar una nueva versión, y se encargan de él por su cuenta.
Y tú tienes donde elegir: un plugin con otro tipo de gráfico o una forma diferente de introducir datos solo está disponible para quienes lo quieran.

### Uso de plugins

Los plugins pueden añadir nuevas **páginas**, **tarjetas del panel**, **gráficos de árboles genealógicos** o **secciones** en las páginas de personas, lugares y otros objetos.
La [lista de plugins](../../../../../plugins/) muestra qué hay disponible, y esperamos que crezca durante los próximos meses.

Los propietarios de árboles pueden instalar plugins en **Configuración > Plugins**, y cada usuario decide después si quiere cargarlos.
Un plugin puede leer y cambiar cualquier cosa que tú puedas leer y cambiar, así que [lee esto antes de instalar uno](../../../../../administration/plugins/#before-you-install-a-plugin).

### Para desarrolladores

Los gráficos y las secciones en las páginas de objetos son novedades de esta versión.
Ahora los plugins también pueden almacenar configuraciones, mostrar imágenes del árbol y permitir que los usuarios elijan una persona u otro objeto en el mismo diálogo que el resto de la aplicación.
Para escribir el tuyo, empieza con la [guía para desarrolladores](../../../../../development/plugins/).
La interfaz de plugins todavía puede cambiar, por lo que quizá tengas que adaptar tu plugin a una nueva versión de Gramps Web.

### Qué viene después

Ampliaremos lo que pueden hacer los plugins, basándonos en las necesidades de sus desarrolladores.
También revisaremos periódicamente si un plugin debería pasar a formar parte del propio Gramps Web.
¡Sobre todo, estamos deseando conocer tus ideas!
Si tienes una o estás trabajando en un plugin, compártela en el [foro](https://gramps.discourse.group/c/gramps-web/28).

## Nuevas funciones y mejoras

### Marcadores más grandes para lugares con más eventos

![Mapa del este y el centro de Estados Unidos con marcadores pequeños y grandes; el más grande está al suroeste de Chicago](/blog/gramps-web-26-12-2/map-markers.png)

En el mapa, el tamaño de un [marcador](../../../../../user-guide/map/#place-markers) muestra ahora cuántos eventos tuvieron lugar allí, por lo que los lugares más importantes para tu familia destacan.
Al igual que en el mapa de calor, solo se cuentan los eventos que coinciden con los filtros y el control deslizante de tiempo.
Esta función fue aportada por [@ehochwald](https://github.com/ehochwald).

### Otros cambios

- **Formato de fecha.** Ahora puedes elegir [cómo se muestran las fechas](../../../../../user-guide/settings/#date-format), por ejemplo, con el nombre del mes o en el orden habitual de tu país. Aportado por [@Nazivon](https://github.com/Nazivon).
- **Los enlaces a una página funcionan cuando has cerrado sesión.** Si un familiar te envía un enlace a una persona o una foto, ahora llegarás a esa página después de iniciar sesión, en lugar de a la página de inicio. Aportado por [@kjiwa](https://github.com/kjiwa).
- **Citas y notas para asociaciones.** Las asociaciones entre personas ahora pueden tener sus propias citas y notas, y el enlace entre una fuente y un repositorio puede tener sus propias notas. Las pestañas **Citas** y **Notas** ahora también muestran las asociadas a nombres, atributos y otras partes de un registro. Si eliminas una de esas partes, se te muestra qué se eliminaría con ella. Aportado por [@petermgrund](https://github.com/petermgrund).
- **Invitar a familiares.** Cuando [creas una cuenta](../../../../../administration/users/#invite-users) para alguien, puedes seleccionar directamente quién es esa persona en el árbol. Esa persona será entonces su persona de inicio desde el primer inicio de sesión.
- **Nombres completos de lugares en las listas.** Las listas de personas, familias y eventos muestran el nombre completo del lugar, para que puedas distinguir lugares con el mismo nombre. Aportado por [@Goldloli](https://github.com/Goldloli).
- **Resultados de búsqueda más rápidos**, especialmente para personas con muchos eventos y familiares.
- **Eliminar un progenitor o hijo** en la página de una persona ahora también actualiza la familia. Antes, la familia conservaba su parte del vínculo. Aportado por [@akysil](https://github.com/akysil).

## Mirando hacia el futuro: Gramps 6.1

Ya está disponible la primera versión candidata de [Gramps 6.1](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1), y una de las próximas versiones de Gramps Web se basará en ella.
Actualizar a esa versión **requerirá una migración de la base de datos**. Compartiremos los detalles con antelación.

## Notas para administradores

**Recomendamos actualizar**, ya que el componente del servidor, Gramps Web API, incluye una corrección de seguridad desde la versión 3.27.3.
Con la configuración estándar de Docker, no se necesitan pasos adicionales de actualización.
Si ejecutas la aplicación y la API por separado, actualiza ambas.

**Los plugins están activados de forma predeterminada**, pero no se instala ninguno hasta que un propietario de árbol instala uno.
Para desactivarlos en todo el servidor, establece [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins) en `false`.
Si tu servidor web envía una Política de Seguridad de Contenido, debe permitir los plugins, tal como se describe allí.

## Gracias

Muchas gracias a todas las personas que contribuyeron con código a esta versión:
[@akysil](https://github.com/akysil) (primera contribución),
[@andrew-blake](https://github.com/andrew-blake) (primera contribución),
[@ehochwald](https://github.com/ehochwald) (primera contribución),
[@Goldloli](https://github.com/Goldloli) (primera contribución),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (primera contribución),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (primera contribución),
[@Nazivon](https://github.com/Nazivon) y
[@petermgrund](https://github.com/petermgrund),
y a todas las personas traductoras en [Weblate](https://hosted.weblate.org/projects/gramps-project/).

¡Feliz Año Nuevo!

## Todos los cambios

La lista completa de cambios, con enlaces a todas las solicitudes de incorporación de cambios, está en las [notas de la versión en GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2).
