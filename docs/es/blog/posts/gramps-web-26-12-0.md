---
title: 'Gramps Web 26.12.0: invitaciones más sencillas, historial de edición más claro'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 simplifica la invitación de familiares, facilita la revisión de las ediciones de otros colaboradores y muestra más citas y notas en tu árbol.
---

Gramps Web 26.12.0 facilita la invitación de familiares y el trabajo conjunto en un árbol.
Puedes enviar a los usuarios nuevos un enlace para establecer su contraseña, revisar las ediciones de un colaborador sin tener que buscar entre las de los demás y leer citas y notas que antes estaban ocultas en Gramps Web.
Esta publicación cubre los cambios de Gramps Web 26.12.0 y Gramps Web API 3.27.

## Invitar a familiares

Cuando un familiar está listo para consultar tu árbol, tener que registrarse y esperar después la aprobación puede ser suficiente para desanimarlo.
La [solicitud de invitaciones por correo electrónico](https://github.com/gramps-project/gramps-web/issues/842) describía las idas y venidas repetidas necesarias tan solo para conseguir que alguien iniciara sesión.

Ahora puedes crear su cuenta, elegir su función y enviarle un [correo electrónico de bienvenida](../../../../../administration/users/#add-a-user-manually) desde el mismo diálogo.
La persona sigue el enlace, elige una contraseña y puede iniciar sesión cuando le convenga, con el acceso ya aprobado.
No necesitas enviar una contraseña temporal ni explicar cómo usar «He olvidado mi contraseña».

Los propietarios del árbol también pueden [vincular la cuenta al registro de persona del familiar](../../../../../administration/users/#edit-a-user).
Si no ha elegido una persona de inicio en su dispositivo, Gramps Web utiliza esa persona, de modo que las etiquetas de parentesco y los gráficos son relativos a ella desde el principio.
El asistente de IA también puede usar el vínculo: puede preguntar «¿Quiénes eran mis bisabuelos?» sin tener que explicar primero quién es.
Si la persona vinculada tiene una foto, también aparece en el botón de la cuenta de la barra superior.

Para los familiares que acabaron teniendo cuentas separadas para el acceso mediante contraseña y el inicio de sesión único, un administrador del sitio ahora puede [fusionar las cuentas](../../../../../administration/users/#merge-two-users), conservando ambas formas de iniciar sesión y su historial de edición.

## Revisar las ediciones de otro colaborador

![Página de revisión de una edición de Anna Miller en un evento de nacimiento: se añadió una cita, la fecha cambió de 1852-01-23 a 1853-01-23, se reescribió la descripción y el lugar cambió de Eureka a Great Falls](/blog/gramps-web-26-12-0/revision.png)

Una [solicitud de función](https://github.com/gramps-project/gramps-web/issues/1717) surgió de alguien que ayudaba a un familiar con menos experiencia a editar su árbol.
Cuando se producía un error, averiguar qué había cambiado implicaba abrir las revisiones una por una, volver a la lista después de cada una y descifrar JSON sin formato.

El [historial de revisiones](../../../../../user-guide/revisions/) existente incorpora varias mejoras para esto:

- **Filtrar por usuario** para ver solo las ediciones de esa persona.
- **Comenzar en una fecha** para llegar a cambios más antiguos sin recorrer todas las novedades.
- **Los botones Anterior y Siguiente** permiten avanzar por las revisiones sin volver a la lista.
- **Una vista legible de los campos** muestra los cambios con etiquetas, fechas con formato y enlaces a los registros mencionados. El JSON sin formato sigue estando disponible.

Estas mejoras facilitan el seguimiento de una sesión de edición y la decisión sobre qué cambios hay que corregir o deshacer.

## Citas y notas en nombres, direcciones y otros detalles

Gramps te permite adjuntar una cita o una nota a un nombre, una dirección o un atributo individual, así como a una persona en su conjunto.
Gran parte de esa información no era visible anteriormente en Gramps Web, aunque ya estuviera presente en tu árbol.

Ahora puedes [verla y editarla](../../../../../user-guide/data-model/#events) en nombres, atributos, direcciones, vínculos de hijos y vínculos de medios.
Por ejemplo, puedes leer la cita detrás de una grafía alternativa de un nombre o la nota adjunta al vínculo de una fotografía con una persona concreta.
Un recuento en la fila o en el mosaico de la galería abre los detalles; en el modo de edición, puedes añadirlos o modificarlos.

## Relaciones

Las páginas de personas ahora muestran relaciones por matrimonio, como **cuñada** o **suegro**, además de las relaciones consanguíneas.
Si alguien es a la vez pariente político y pariente consanguíneo lejano, se muestran ambas relaciones, con la más cercana en primer lugar.

Los cálculos de parentesco consanguíneo también son mucho más rápidos y buscan más atrás, por lo que pueden encontrar relaciones lejanas que antes no se detectaban.
Esto ayuda especialmente a los árboles en los que los antepasados aparecen a lo largo de muchas líneas de descendencia: esos árboles podían hacer que los cálculos fueran muy lentos, incluso para familiares cercanos.
El gráfico de conexiones de una [coincidencia de ADN](../../../../../user-guide/dna-matches/) presenta una mejora similar, que soluciona casos en los que el gráfico podía agotar el tiempo de espera incluso para hermanos o primos hermanos.

## Ayuda del asistente de IA

Si no sabes cómo hacer algo en Gramps Web, ahora puedes preguntarle directamente al [asistente de IA](../../../../../user-guide/chat/#questions-about-gramps-web).
Para preguntas como «¿Cómo fusiono a dos personas?» o «¿Cómo puedo hacer que una persona sea privada?», consulta la documentación y enlaza las instrucciones que ha utilizado.
También tiene en cuenta tu versión instalada y tu función de usuario, incluido si una función debe ser habilitada por el administrador del servidor.

## Edición y exploración

- **Subir medios mientras creas un registro.** Si el documento o la foto que necesitas aún no está en el árbol, puedes [subirlo directamente](../../../../../user-guide/media/) desde la nueva página de persona, familia, evento, lugar, fuente, cita o tarea. Ya no tienes que abandonar la página para subirlo primero.
- **Editar una nota sin salir del registro.** En el modo de edición, un lápiz en cada nota de la pestaña Notas abre su texto para editarlo. Si la nota también está adjunta a otros registros, el diálogo te informa de que los cambios aparecerán allí también.
- **Editar entradas del blog con el mismo formulario utilizado para escribirlas.** Antes, editar una entrada implicaba trabajar con su fuente y nota subyacentes. Ahora puedes editar su texto, imágenes y detalles [en la propia entrada](../../../../../user-guide/blog/). Las entradas también tienen su propia fecha, por lo que corregir una historia antigua no la mueve al principio del blog.
- **Filtrar el mapa para ver los antepasados de una persona.** En lugar de mostrar eventos de todo el árbol, el [mapa](../../../../../user-guide/map/#following-a-person-across-the-map) puede mostrar a una persona y sus antepasados. Combínalo con los filtros de fecha y tipo de evento para centrarte en los lugares y el periodo que estás investigando.
- **Usar listas anidadas en las notas.** Intro continúa una lista; Tab y Mayús+Tab sangran y quitan la sangría de sus elementos.
- **En las pantallas anchas cabe más contenido del panel**, con hasta tres columnas y una disposición más equilibrada de las tarjetas.
- **La compatibilidad inicial con diseños de derecha a izquierda** mejora la interfaz para hebreo y árabe, incluida la colocación de la puntuación.
- La [búsqueda externa](../../../../../user-guide/external-search/) ahora incluye Human Lineage y Genealogie Online, los tipos de lugar se traducen en la lista de lugares y el texto largo ya no hace que las filas de las listas sean innecesariamente altas.

## Vista previa del sistema de complementos para desarrolladores

Esta versión incluye una vista previa experimental de un sistema de complementos para Gramps Web.
Los complementos pueden añadir páginas y tarjetas al panel sin modificar el propio Gramps Web.
La compatibilidad con complementos está desactivada de forma predeterminada y la API de complementos aún está evolucionando.

Si quieres crear un complemento, empieza por la [documentación del SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) y la [plantilla inicial](https://github.com/DavidMStraub/gramps-web-plugin-template).
El [complemento de introducción de datos](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), que introduce una familia completa en un solo formulario, ofrece un ejemplo completo.
Invitamos a los desarrolladores a probar la creación de sus propios complementos y compartir sus comentarios sobre la API mientras sigue evolucionando.

## Notas para administradores

**Con la configuración estándar de Docker no se necesitan pasos adicionales de actualización.**

Las imágenes de lanzamiento de Gramps Web 26.12.0 incluyen Gramps Web API 3.27, que requieren el cálculo más rápido de relaciones, los correos electrónicos de bienvenida y los vínculos entre cuentas y personas.
Si ejecutas la aplicación y la API por separado, actualiza ambas.
El frontend ahora requiere al menos Gramps Web API 3.24.
Las instalaciones que no utilizan la migración automática de Docker también deben ejecutar `python3 -m gramps_webapi --config <config> user migrate`.

Los correos electrónicos de bienvenida requieren que [se configure el correo electrónico saliente](../../../../../install_setup/configuration/).
El enlace de contraseña es válido durante siete días de forma predeterminada; `WELCOME_LINK_EXPIRY_DAYS` cambia ese periodo.

Para responder preguntas sobre Gramps Web, el asistente de IA lee la documentación de www.grampsweb.org.
Establece `LLM_DOCS_URL` en una cadena vacía si tu servidor no puede o no debe obtenerla.
Si una pregunta alcanza el [límite configurado de solicitudes o tokens](../../../../../install_setup/chat/#limits-per-question), el asistente ahora hace un último intento de responder a partir de la información que ya ha encontrado, en lugar de detenerse sin más.

## Gracias

Muchas gracias a todas las personas que contribuyeron con código a esta versión, incluidos **cinco colaboradores por primera vez**:
[@arjanz](https://github.com/arjanz) (primera contribución),
[@Dheirav](https://github.com/Dheirav) (primera contribución),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (primera contribución),
[@nataliapc](https://github.com/nataliapc) (primera contribución),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) y
[@x4sq](https://github.com/x4sq) (primera contribución),
así como a todas las personas traductoras de [Weblate](https://hosted.weblate.org/projects/gramps-project/) que mantienen Gramps Web disponible en tantos idiomas.

## Todos los cambios

La lista completa de cambios, con enlaces a cada solicitud de incorporación de cambios, se encuentra en las notas de la versión en GitHub:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)


Translated document in Spanish:
