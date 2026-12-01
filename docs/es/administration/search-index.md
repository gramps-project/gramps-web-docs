---
title: Índice de búsqueda
description: Cómo se mantiene actualizado el índice de búsqueda de texto completo de un árbol de Gramps Web y cómo reconstruirlo.
---

La sección **Índice de búsqueda** de la [Configuración de administración](../settings/) muestra el estado del índice de búsqueda de texto completo y te permite reconstruirlo.

## Gestionar el índice de búsqueda

Gramps Web mantiene un índice de búsqueda de texto completo que normalmente se actualiza automáticamente cada vez que cambian los datos. El indicador de estado muestra cuántos objetos están indexados actualmente en comparación con el número total de objetos.

Haz clic en **Actualizar índice de búsqueda** para iniciar una reconstrucción completa. Mientras la tarea se ejecuta en segundo plano, se muestra un indicador de progreso. Esto rara vez es necesario.

Si un árbol aún no tiene un índice de búsqueda, por ejemplo, después de una actualización del servidor que haya cambiado el formato del índice, Gramps Web lo crea en segundo plano la primera vez que se abre el árbol. Mientras se crea, la sección muestra «Se está creando el índice de búsqueda.» en lugar de los recuentos, **Actualizar índice de búsqueda** está desactivado y los resultados de búsqueda pueden estar incompletos. La creación aparece en [Notificaciones](../../user-guide/notifications/) como la tarea «Actualizar índice de búsqueda».
