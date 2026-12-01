---
title: Usa la gestión de tareas integrada
description: Cómo planificar, priorizar y documentar tu investigación genealógica con la gestión de tareas integrada de Gramps Web.
---

Gramps Web contiene una herramienta integrada de gestión de tareas genealógicas. Su objetivo es permitirte planificar y priorizar, pero también documentar tus tareas. Por eso, las tareas se representan como fuentes en la base de datos de Gramps. Después de completar una tarea, el contenido asociado puede servir como fuente que documenta el proceso de investigación.

## Conceptos básicos de las tareas

Las tareas tienen las siguientes propiedades:

- Estado. Puede ser "Open", "In Progress", "Blocked" o "Done"
- Prioridad. Puede ser "Low", "Medium" o "High"
- Etiquetas. Las etiquetas son etiquetas normales de Gramps de la fuente subyacente. (Ten en cuenta que todas las tareas tienen además la etiqueta `ToDo` para identificarlas como tareas, pero esta etiqueta está oculta en la lista de tareas para evitar sobrecargarla.)
- Título. Se muestra en la lista de tareas
- Descripción. Un campo de texto enriquecido que puede utilizarse para describir el planteamiento del problema, pero también para documentar cualquier progreso realizado
- Multimedia. Cualquier archivo multimedia adjunto a la tarea

## Crear una tarea

Como las tareas son objetos normales de Gramps, el mismo grupo de usuarios que puede editar o crear otros objetos (como personas o eventos) puede editarlas o crearlas.

Para crear una tarea, haz clic en el botón + de la página de la lista de tareas. Introduce al menos un título y, opcionalmente, una prioridad, una descripción, archivos adjuntos y etiquetas. El estado siempre será "Open" al crearla.

## La lista de tareas

De forma predeterminada, la lista de tareas se ordena por estado —las tareas terminadas aparecen al final— y, dentro de cada estado, por prioridad, de mayor a menor. El menú de ordenación de la barra de filtros también permite ordenar por prioridad, título o último cambio (los más recientes primero).

Haz clic en una tarea para abrirla. Los usuarios con permisos de edición también pueden hacer clic en el icono de estado de una tarea para cambiar su estado directamente en la lista, por ejemplo, para marcarla como terminada.

El botón **filtro** situado sobre la lista filtra las tareas por título, estado, prioridad o etiqueta, mediante una expresión [GOQL](../goql/) o con el [filtro avanzado](../lists/#advanced-filter). Marcar varios estados o prioridades muestra las tareas que tienen cualquiera de ellos, por ejemplo, todas las tareas abiertas y bloqueadas.

## Editar una tarea

La página de la tarea no tiene un "modo de edición" independiente como otros objetos de Gramps:

- Haz clic en el título para editarlo. Pulsa Intro, haz clic en ✓ o haz clic en otro lugar para guardar; pulsa Escape o haz clic en ✕ para cancelar.
- Los cambios en el estado y la prioridad se aplican inmediatamente.
- Para editar la descripción o los archivos adjuntos, haz clic en el botón de edición situado junto al encabezado de la sección. La descripción se guarda con el botón "save" situado debajo; la edición de los archivos adjuntos termina con **Done**.
- El botón de bloqueo establece si la tarea es privada. La descripción de la tarea tendrá la misma privacidad.

Los usuarios sin permisos de edición ven el estado y la prioridad como texto, y las secciones sin contenido están ocultas.

Debajo del título, los editores ven dos botones más: **Edit Source** abre la fuente que representa la tarea, donde se pueden editar sus otras notas, citas y atributos. **Delete** elimina la tarea después de una confirmación y vuelve a la lista de tareas; el mensaje que aparece tiene un botón para deshacer y restaurar la tarea.

## Cambio masivo de las propiedades de las tareas

Los usuarios con permisos de edición ven una casilla de verificación en cada fila de la lista de tareas. Selecciona tareas y usa **Set Priority** o **Set Status** encima de la lista para cambiar todas las tareas seleccionadas a la vez.

## Tareas en Gramps Desktop

Al añadir tareas mediante Gramps Web, tanto las fuentes como las notas tendrán asociada la etiqueta `ToDo`, por lo que las tareas aparecerán en el [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) de escritorio, así como en el [To Do Report](https://gramps-project.org/wiki/index.php/Addon:ToDoReport).

Para añadir o editar una tarea en Gramps Desktop, sigue estas directrices:

- Añade una fuente con la etiqueta `ToDo` y el título de la tarea como título
- Opcionalmente, añade a la fuente una nota con la etiqueta `ToDo`, el tipo "To Do" y la descripción como texto
- Añade un atributo "Status" y establécelo en "Open", "In Progress", "Blocked" o "Done"
- Añade un atributo "Priority" y establécelo en 9 para prioridad baja, 5 para prioridad media o 1 para prioridad alta (estos valores contraintuitivos proceden de la especificación de iCalendar)
