---
title: Notificaciones
description: Cómo seguir los cambios realizados por otros usuarios y el progreso de las tareas en segundo plano, como las importaciones y los informes, en las notificaciones de Gramps Web.
---

El icono de campana en la barra superior de la aplicación abre las notificaciones. Una insignia en la campana muestra el número de notificaciones sin leer. El menú muestra las tareas en ejecución y las notificaciones más recientes; **Mostrar todas** abre el registro completo de notificaciones. En pantallas pequeñas, la campana abre directamente el registro.

Las notificaciones se refieren a:

- **Cambios realizados por otros usuarios.** Cuando otros usuarios cambian el árbol mientras usas Gramps Web, una notificación indica quién cambió qué, por ejemplo, «Editar persona» o «12 cambios». Haz clic en ella para abrir el cambio en el [historial de revisiones](../revisions/). Los cambios que no tienen un usuario de Gramps Web, como los realizados directamente en una base de datos compartida con Gramps Desktop, se muestran sin nombre. Esto solo está disponible para los usuarios que pueden ver el historial de revisiones (miembros y niveles superiores).
- **Tareas en segundo plano**, como importaciones y exportaciones, generación de informes, reconocimiento de texto mediante OCR, actualizaciones de la base de datos, eliminación o edición de muchos objetos y reconstrucción de índices de búsqueda, que muestran su estado (por ejemplo, pendiente, iniciada, en curso) y te notifican cuando se completan o fallan.
- **Errores** que se produjeron durante tu sesión: solicitudes de API fallidas, errores de tareas en segundo plano, errores al guardar o errores del navegador.

Las exportaciones y los archivos multimedia terminados se pueden descargar desde su notificación, incluso después de que hayas salido de la [página de exportación](../../administration/export/).

Algunas notificaciones incluyen detalles estructurados, como el mensaje de error de una tarea fallida. Al hacer clic en una entrada de este tipo en el registro de notificaciones, se abre un diálogo con un desglose de los datos del error y un botón **Copiar JSON**. Esto resulta útil al informar de un error, ya que el JSON contiene la información exacta del error recibida del servidor.

Usa **Borrar todo** en el registro de notificaciones para descartar todas las notificaciones.

Las tareas que cambian todo el árbol, como una importación, una restauración, la eliminación de todos los objetos o la reconstrucción del índice de búsqueda, no se pueden ejecutar al mismo tiempo. Si inicias una mientras otra está en ejecución, un mensaje indica que ya hay otra tarea ejecutándose en este árbol, y la tarea en ejecución se muestra con su progreso.

:::note
Las notificaciones solo se almacenan en la memoria y se borran cuando vuelves a cargar la página. Gramps Web comprueba si hay cambios realizados por otros usuarios únicamente mientras está abierto, por lo que no se informan los cambios realizados mientras no estabas; consulta el [historial de revisiones](../revisions/) para verlos.
:::
