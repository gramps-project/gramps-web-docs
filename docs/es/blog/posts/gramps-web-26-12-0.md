---
title: 'Gramps Web 26.12.0: invitaciones más sencillas, historial de edición más claro'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 simplifica la invitación de familiares, facilita la revisión de las ediciones de otros colaboradores y muestra más citas y notas en tu árbol.
---

Gramps Web 26.12.0 facilita invitar a familiares y trabajar juntos en un árbol.
Puedes enviar a los nuevos usuarios un enlace para establecer su contraseña, revisar las ediciones de un colaborador sin tener que buscar entre las de los demás y leer citas y notas que antes estaban ocultas en Gramps Web.
Esta publicación describe los cambios de Gramps Web 26.12.0 y Gramps Web API 3.27.

## Invitar a familiares

Cuando un familiar está listo para ver tu árbol, tener que registrarse y después esperar la aprobación puede ser suficiente para desanimarlo.
La solicitud de invitaciones por correo electrónico describía el ir y venir repetido que hacía falta simplemente para conseguir que alguien iniciara sesión.

Ahora puedes crear su cuenta, elegir su rol y enviarle un [correo electrónico de bienvenida](../../../../../administration/users/#add-a-user-manually) desde el mismo diálogo.
La persona sigue el enlace, elige una contraseña y puede iniciar sesión cuando le convenga, con el acceso ya aprobado.
No necesitas enviar una contraseña temporal ni explicar cómo usar «Contraseña olvidada».

Los propietarios del árbol también pueden [vincular la cuenta al registro de persona del familiar](../../../../../administration/users/#edit-a-user).
Si no ha elegido una persona principal en su dispositivo, Gramps Web usa a esa persona, de modo que las etiquetas de parentesco y los gráficos se basan en ella desde el principio.
El asistente de IA también puede usar el vínculo: la persona puede preguntar «¿Quiénes eran mis bisabuelos?» sin tener que explicar primero quién es.
Si la persona vinculada tiene una foto, esta también aparece en el botón de la cuenta en la barra superior.

Para los familiares que terminaron con cuentas separadas para el acceso mediante contraseña y mediante inicio de sesión único, un administrador del sitio ahora puede [combinar las cuentas](../../../../../administration/users/#merge-two-users), conservando ambas formas de iniciar sesión y su historial de edición.

## Revisar las ediciones de otro colaborador

![Página de revisión de una edición de Anna Miller en un evento de nacimiento: se añadió una cita, la fecha cambió de 1852-01-23 a 1853-01-23, se reescribió la descripción y el lugar cambió de Eureka a Great Falls](/blog/gramps-web-26-12-0/revision.png)

Una solicitud de funcionalidad vino de alguien que ayudaba a un familiar con menos experiencia a editar su árbol.
Cuando se producía un error, averiguar qué había cambiado implicaba abrir las revisiones una por una, volver a la lista después de cada una y descifrar JSON sin formato.

El [historial de revisiones](../../../../../user-guide/revisions/) existente incluye varias mejoras para esto:

- **Filtrar por usuario** para ver solo las ediciones de esa persona.
- **Comenzar en una fecha** para llegar a cambios más antiguos sin recorrer todas las modificaciones recientes.
- **Los botones Anterior y Siguiente** te permiten avanzar por las revisiones sin volver a la lista.
- **Una visualización legible de los campos** muestra los cambios con etiquetas, fechas con formato y enlaces a los registros referenciados. El JSON sin formato sigue estando disponible.

Esto facilita reconstruir una sesión de edición y decidir qué cambios deben corregirse o deshacerse.

## Citas y notas en nombres, direcciones y otros detalles

Gramps permite adjuntar una cita o una nota a un nombre, una dirección o un atributo individual, así como a una persona en su conjunto.
Gran parte de esa información no estaba visible anteriormente en Gramps Web, incluso cuando ya estaba presente en tu árbol.

Ahora puedes [verla y editarla](../../../../../user-guide/data-model/#events) en nombres, atributos, direcciones, vínculos de hijos y vínculos de medios.
Por ejemplo, puedes leer la cita que respalda una grafía alternativa de un nombre, o la nota adjunta al vínculo de una fotografía con una persona concreta.
Un contador en la fila o en el mosaico de la galería abre los detalles; en el modo de edición, puedes añadirlos o modificarlos.

## Relaciones

Las páginas de personas ahora muestran relaciones por matrimonio, como **cuñada** o **suegro**, además de las relaciones consanguíneas.
Si alguien es a la vez familiar político y pariente consanguíneo lejano, se muestran ambas relaciones, con la más cercana primero.

Los cálculos de parentesco consanguíneo también son mucho más rápidos y buscan más atrás, por lo que pueden encontrar relaciones lejanas que antes no se detectaban.
Esto resulta especialmente útil para árboles en los que los antepasados aparecen en muchas líneas de descendencia: esos árboles podían hacer que los cálculos fueran muy lentos, incluso para familiares cercanos.
El gráfico de conexión de una [coincidencia de ADN](../../../../../user-guide/dna-matches/) presenta una mejora similar, que corrige los casos en los que el gráfico podía agotar el tiempo de espera incluso para hermanos o primos hermanos.

## Ayuda del asistente de IA

Si no sabes cómo hacer algo en Gramps Web, ahora puedes preguntárselo directamente al [asistente de IA](../../../../../user-guide/chat/#questions-about-gramps-web).
Para preguntas como «¿Cómo combino dos personas?» o «¿Cómo puedo hacer que una persona sea privada?», consulta la documentación y enlaza las instrucciones que ha utilizado.
También tiene en cuenta tu versión instalada y tu rol de usuario, incluido si una funcionalidad debe ser habilitada por el administrador del servidor.

## Editar y explorar

- **Subir medios al crear un registro.** Si el documento o la foto que necesitas todavía no está en el árbol, puedes [subirlo directamente](../../../../../user-guide/media/) desde la nueva página de persona, familia, evento, lugar, fuente, cita o tarea. Ya no tienes que abandonar la página para subirlo primero.
- **Editar una nota sin salir del registro.** En el modo de edición, un lápiz en cada nota de la pestaña Notas abre su texto para editarlo. Si la nota también está adjunta a otros registros, el diálogo te indica que los cambios aparecerán allí también.
- **Editar publicaciones del blog con el mismo formulario utilizado para escribirlas.** Antes, editar una publicación implicaba trabajar con su fuente y su nota subyacentes. Ahora puedes editar su texto, imágenes y detalles [en la propia publicación](../../../../../user-guide/blog/). Las publicaciones también tienen su propia fecha, por lo que corregir una historia antigua no la mueve a la parte superior del blog.
- **Filtrar el mapa para mostrar los antepasados de una persona.** En lugar de mostrar eventos de todo el árbol, el [mapa](../../../../../user-guide/map/#following-a-person-across-the-map) puede mostrar a una persona y sus antepasados. Combínalo con los filtros de fecha y tipo de evento para centrarte en los lugares y el periodo que estás investigando.
- **Usar listas anidadas en las notas.** Intro continúa una lista; Tab y Mayús+Tab aplican y quitan sangría a sus elementos.
- **Cabe más contenido del panel en pantallas anchas**, con hasta tres columnas y una disposición más equilibrada de las tarjetas.
- **La compatibilidad inicial con diseños de derecha a izquierda** mejora la interfaz para hebreo y árabe, incluida la colocación de la puntuación.
- La [búsqueda externa](../../../../../user-guide/external-search/) ahora incluye Human Lineage y Genealogie Online, los tipos de lugar se traducen en la lista de lugares y el texto largo ya no hace que las filas de las listas sean innecesariamente altas.

## Vista previa del sistema de complementos para desarrolladores

Esta versión incluye una vista previa experimental de un sistema de complementos para Gramps Web.
Los complementos pueden añadir páginas y tarjetas al panel sin modificar Gramps Web.
La compatibilidad con complementos está desactivada de forma predeterminada y la API de complementos todavía está tomando forma.

Si quieres crear un complemento, empieza por la [documentación del SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) y la [plantilla inicial](https://github.com/DavidMStraub/gramps-web-plugin-template).
El [complemento de introducción de datos](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), que introduce una familia completa en un solo formulario, ofrece un ejemplo completo.
Invitamos a los desarrolladores a probar la creación de sus propios complementos y compartir sus comentarios sobre la API mientras sigue evolucionando.

## Notas para administradores

**Con la configuración estándar de Docker, no se necesitan pasos adicionales de actualización.**

Las imágenes de lanzamiento de Gramps Web 26.12.0 incluyen Gramps Web API 3.27, que necesitan el cálculo más rápido de parentescos, los correos electrónicos de bienvenida y los vínculos entre cuentas y personas.
Si ejecutas la aplicación y la API por separado, actualiza ambas.
El frontend ahora requiere como mínimo Gramps Web API 3.24.
Las instalaciones que no utilizan la migración automática de Docker también deben ejecutar `python3 -m gramps_webapi --config <config> user migrate`.

Los correos electrónicos de bienvenida requieren [configurar el correo electrónico saliente](../../../../../install_setup/configuration/).
El enlace de contraseña es válido durante siete días de forma predeterminada; `WELCOME_LINK_EXPIRY_DAYS` cambia ese periodo.

Para responder preguntas sobre Gramps Web, el asistente de IA lee la documentación de www.grampsweb.org.
Establece `LLM_DOCS_URL` en una cadena vacía si tu servidor no puede o no debe obtenerla.
Si una pregunta alcanza el [límite configurado de solicitudes o tokens](../../../../../install_setup/chat/#limits-per-question), el asistente ahora hace un último intento de responder utilizando la información que ya ha encontrado, en lugar de detenerse sin más.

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
y a todas las personas traductoras de [Weblate](https://hosted.weblate.org/projects/gramps-project/) que mantienen Gramps Web disponible en tantos idiomas.

## Todos los cambios

La lista completa de cambios, con enlaces a cada solicitud de incorporación de cambios, se encuentra en las notas de la versión en GitHub:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)
