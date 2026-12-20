---
title: Usa la gestión de tareas integrada
description: Cómo planificar, priorizar y documentar tu investigación genealógica con la gestión de tareas integrada de Gramps Web.
---

Gramps Web contiene una herramienta integrada de gestión de tareas genealógicas. Está pensada para permitirte planificar y priorizar, pero también documentar tus tareas. Por eso, las tareas se representan como fuentes en la base de datos de Gramps. Después de completar una tarea, el contenido asociado puede servir como fuente que documenta el proceso de investigación.

## Conceptos básicos de las tareas

Las tareas tienen las siguientes propiedades:

- Estado. Puede ser "Abierta", "En curso", "Bloqueada" o "Completada"
- Prioridad. Puede ser "Baja", "Media" o "Alta"
- Etiquetas. Las etiquetas son etiquetas normales de Gramps de la fuente subyacente. (Ten en cuenta que todas las tareas tienen además la etiqueta `ToDo` para identificarlas como tareas, pero esta etiqueta está oculta en la lista de tareas para evitar sobrecargarla.)
- Título. Se muestra en la lista de tareas
- Descripción. Un campo de texto enriquecido que se puede usar para describir el problema, pero también para documentar cualquier progreso realizado
- Medios. Cualquier archivo multimedia adjunto a la tarea

## Crear una tarea

Como las tareas son objetos normales de Gramps, pueden editarlas o crearlas el mismo grupo de usuarios que puede editar o crear otros objetos (como personas o eventos).

Para crear una tarea, haz clic en el botón + de la página de la lista de tareas. Introduce al menos un título y, opcionalmente, una prioridad, una descripción, archivos adjuntos y etiquetas. El estado siempre será "Abierta" al crearla.

## La lista de tareas

De forma predeterminada, la lista de tareas se ordena por estado —las tareas completadas aparecen al final— y, dentro de cada estado, por prioridad, de mayor a menor. El menú de ordenación de la barra de filtros también permite ordenar por prioridad, título o último cambio (las más recientes primero).

Haz clic en una tarea para abrirla. Los usuarios con permisos de edición también pueden hacer clic en el icono de estado de una tarea para cambiar su estado directamente en la lista, por ejemplo, para marcarla como completada.

El botón **filtro** situado encima de la lista filtra las tareas por título, estado, prioridad o etiqueta, mediante una expresión [GOQL](../goql/) o mediante el [filtro avanzado](../lists/#advanced-filter). Marcar varios estados o prioridades muestra las tareas que tengan cualquiera de ellos, por ejemplo, todas las tareas abiertas y bloqueadas.

### Vista de tablero

Los botones situados al final de la barra de filtros permiten alternar entre la lista y un tablero con una columna por cada estado. Los usuarios con permisos de edición pueden arrastrar una tarea a otra columna para cambiar su estado. Dentro de una columna, las tareas siempre se ordenan por prioridad y, después, por último cambio. Para cambiar varias tareas a la vez, usa la lista.

### Tareas completadas ocultas

Las tareas completadas se ocultan 14 días después de su último cambio, tanto en la lista como en el tablero. El botón **Mostrar … tareas completadas más antiguas** las vuelve a mostrar temporalmente. El botón **Ocultar tareas completadas** de la barra de filtros permite establecer un número diferente de días o mostrarlas todas permanentemente.

Esta configuración y la elección entre la lista y el tablero se almacenan en tu navegador, por separado para cada árbol, y no afectan a otros usuarios.

## Editar una tarea

La página de la tarea no tiene un "modo de edición" separado como otros objetos de Gramps:

- Haz clic en el título para editarlo. Pulsa Intro, haz clic en ✓ o haz clic en otro lugar para guardar; pulsa Escape o haz clic en ✕ para cancelar.
- Los cambios en el estado y la prioridad se aplican inmediatamente.
- Para editar la descripción o los archivos adjuntos, haz clic en el botón de edición situado junto al encabezado de la sección. La descripción se guarda con el botón "guardar" situado debajo; la edición de los archivos adjuntos finaliza con **Listo**.
- El botón de bloqueo establece si la tarea es privada. La descripción de la tarea tendrá la misma privacidad.

Los usuarios sin permisos de edición ven el estado y la prioridad como texto, y las secciones sin contenido están ocultas.

Debajo del título, los editores ven dos botones más: **Editar fuente** abre la fuente que representa la tarea, donde se pueden editar sus otras notas, citas y atributos. **Eliminar** elimina la tarea después de una confirmación y vuelve a la lista de tareas; el mensaje que aparece tiene un botón para deshacer y restaurar la tarea.

## Cambio masivo de las propiedades de las tareas

Los usuarios con permisos de edición ven una casilla de verificación en cada fila de la lista de tareas. Selecciona las tareas y usa **Establecer prioridad** o **Establecer estado** encima de la lista para cambiar todas las tareas seleccionadas a la vez.

## Tareas en Gramps Desktop

Al añadir tareas mediante Gramps Web, tanto las fuentes como las notas tendrán asociada la etiqueta `ToDo`, por lo que las tareas aparecerán en el [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) de escritorio, así como en el [To Do Report](https://gramps-project.org/wiki/index.php/Addon:ToDoReport).

Para añadir o editar una tarea en Gramps Desktop, sigue estas directrices

- Añade una fuente con la etiqueta `ToDo` y el título de la tarea como título
- Opcionalmente, añade a la fuente una nota con la etiqueta `ToDo`, el tipo "To Do" y la descripción como texto
- Añade un atributo "Status" y establécelo en "Open", "In Progress", "Blocked" o "Done"
- Añade un atributo "Priority" y establécelo en 9 para baja, 5 para media o 1 para alta (estos valores contraintuitivos se toman de la especificación de iCalendar)
