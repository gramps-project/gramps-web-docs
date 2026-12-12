---
title: Usar el blog integrado
description: Cómo escribir y publicar historias sobre tu historia familiar con el blog integrado de Gramps Web.
---

El blog está pensado para presentar historias sobre tu investigación de historia familiar.

En la base de datos de Gramps, las entradas del blog se representan como fuentes con una nota adjunta que contiene el texto del blog y, opcionalmente, archivos multimedia para las imágenes de la entrada. Gramps Web trata cada fuente con una etiqueta `Blog` como un artículo del blog.

## Añadir una entrada al blog

La forma más rápida de escribir una entrada es usar el formulario específico **Nueva entrada del blog** en Gramps Web. Ábrelo desde el botón azul **+** de la página del blog o desde el menú **Añadir** (icono de más) de la barra superior de la aplicación, seleccionando **Entrada del blog**.

El formulario tiene campos para:

- **Título** – el título de la entrada (obligatorio)
- **Autor** – quién la escribió
- **Fecha** – la fecha de la entrada, que determina su posición en el blog. Editar una entrada posteriormente no la cambia.
- **Contenido** – un editor de texto enriquecido para la entrada
- **Multimedia** – uno o más objetos multimedia. El primero se convierte en la imagen de vista previa que se muestra sobre el texto; todos aparecen en una galería debajo.
- **Etiquetas** y un interruptor de **privado**, como para cualquier otro objeto

Al guardar el formulario se crean la fuente subyacente, la nota y la etiqueta `Blog`, como se describe [a continuación](#relation-between-blog-and-sources).

Para editar o eliminar una entrada, ábrela en modo de edición. Eliminar una entrada elimina su fuente, pero conserva la nota con su texto.

### Añadir una entrada manualmente

También puedes crear una entrada construyendo tú mismo los objetos subyacentes. Esta es la única forma de hacerlo en Gramps Desktop ([sincronizado](../../administration/sync/) con Gramps Web), y los pasos son los mismos en ambas aplicaciones:

- Añade una fuente nueva. El título de la fuente será el título de tu entrada del blog y el autor de la fuente será el autor de la entrada.
- Opcionalmente, asocia la fuente con un repositorio correspondiente a tu blog de Gramps Web
- Añade una nota nueva a la fuente. Escribe tu entrada del blog y copia el texto en la nota.
- Opcionalmente, añade uno o más archivos multimedia a tu fuente. El primer archivo multimedia se utilizará como imagen de vista previa de la entrada, mostrada sobre el texto. Todos los archivos multimedia se mostrarán debajo del texto como una galería.
- Añade la etiqueta `Blog` a la fuente (créala si no existe)
- Opcionalmente, añade un atributo `Date` a la fuente con la fecha de la entrada, como `2026-12-24`. Si no lo haces, se utilizará la fecha del último cambio de la fuente.

## Relación entre el blog y las fuentes

Como las entradas del blog son simplemente fuentes, todos los artículos del blog también aparecen en la lista de fuentes y se muestran como fuentes en las búsquedas. En la vista de la fuente, hay un botón «mostrar en el blog» que te llevará a la vista del blog de esa entrada. La URL de la entrada del blog también contiene el ID de Gramps de la fuente correspondiente, por lo que un artículo en `yourdomain.com/blog/S0123` corresponde a la fuente en `yourdomain.com/source/S0123`.

En la parte inferior de cada entrada del blog, hay un botón «detalles» que te llevará a la vista de la fuente.
