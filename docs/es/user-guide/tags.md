---
title: Etiquetas
description: Cómo crear etiquetas en Gramps Web, aplicarlas a personas y otros objetos, y filtrarlos por etiquetas.
---

Las etiquetas son rótulos que se pueden aplicar a cualquier objeto de la base de datos de Gramps: personas, familias, eventos, lugares, fuentes, citas, repositorios, notas y archivos multimedia. Son útiles para agrupar y filtrar objetos. Las etiquetas se almacenan en la base de datos del árbol genealógico de Gramps y se comparten entre todos los usuarios; también son totalmente compatibles con las etiquetas creadas en Gramps Desktop.


## Gestión de etiquetas

Las etiquetas se gestionan desde la sección **Etiquetas** de [Configuración de administración](../../administration/settings/#tags), que solo está disponible para usuarios con el rol de propietario o administrador. Muestra todas las etiquetas existentes y te permite:

- **Crear** una etiqueta nueva usando el botón **Nueva etiqueta**
- **Cambiar el nombre** de una etiqueta usando el icono de edición (lápiz)
- **Cambiar el color** de una etiqueta usando el selector de color
- **Eliminar** una etiqueta usando el icono de eliminación

:::note
Eliminar una etiqueta la quita de todos los objetos a los que se había aplicado.
:::

## Aplicar etiquetas a objetos

Las etiquetas se pueden aplicar a un objeto o quitar de él desde su página de detalles cuando está en modo de edición. Para etiquetar muchos objetos a la vez, selecciónalos en una lista y usa la acción **Añadir etiqueta** o **Quitar etiqueta**; consulta [Listas](../lists/#tags-and-privacy).

Las etiquetas se muestran en la columna **Etiquetas** de las listas, así como en los resultados de búsqueda, los marcadores y el historial. Si una lista no muestra la columna, actívala en el selector de columnas.

## Filtrar por etiqueta

Todas las [páginas de listas de objetos](../lists/) (Personas, Familias, Eventos, Lugares, Fuentes, Citas, Repositorios, Notas y Archivos multimedia) incluyen un filtro de etiquetas. Úsalo para mostrar solo los objetos a los que se ha aplicado una etiqueta específica.

## Etiquetas especiales

Dos etiquetas tienen un significado especial en Gramps Web:

- **`Blog`**: cualquier fuente etiquetada como `Blog` se trata como una entrada de blog y aparece en la vista [Blog](../blog/)
- **`ToDo`**: cualquier nota etiquetada como `ToDo` se trata como una tarea de investigación y aparece en la vista [Tareas](../tasks/)

Estas etiquetas se crean automáticamente la primera vez que usas las funciones Blog o Tareas. Cambiarles el nombre o eliminarlas hará que la función correspondiente deje de funcionar.
