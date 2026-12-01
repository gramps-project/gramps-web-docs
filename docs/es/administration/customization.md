---
title: Personalizar el árbol
description: Cómo los propietarios del árbol cambian el nombre, los colores, el título de la aplicación y la página de inicio de un árbol de Gramps Web para todos los usuarios.
---

Los propietarios y administradores del árbol pueden adaptar el nombre y la apariencia del árbol, así como su página de inicio, para todos los usuarios. Estos ajustes se encuentran en las secciones **Ajustes del árbol** y **Personalización** de los [Ajustes de administración](../settings/).

## Nombre del árbol genealógico

:::note
Cambiar el nombre del árbol solo funciona en una [configuración multiarbol](../../install_setup/multi-tree/) o cuando `TREE_ID` está establecido explícitamente en la [configuración del servidor](../../install_setup/configuration/). En una instalación predeterminada de un solo árbol sin `TREE_ID` establecido, esto generará un error.
:::

Esto permite cambiar el nombre de la base de datos del árbol genealógico subyacente de Gramps. Introduce un nombre nuevo y haz clic en **Cambiar nombre** para aplicarlo.

:::tip
Si solo quieres cambiar el nombre que se muestra en la barra de la aplicación sin cambiar el nombre de la base de datos, utiliza el ajuste [Título de la aplicación](#app-title).
:::

## Información del investigador

Establece el nombre, la dirección y los datos de contacto del investigador principal. Esta información se incluye en las exportaciones (por ejemplo, en los archivos GEDCOM).

## Colores del tema

Establece un **color principal** y un **color de acento** personalizados para la interfaz de Gramps Web. Estos colores se aplican a todos los usuarios de este árbol y surten efecto inmediatamente después de guardar.

Utiliza los selectores de color para elegir los colores y, a continuación, haz clic en **Guardar**. Haz clic en **Restablecer** para volver a los valores predeterminados.

## Título de la aplicación

Establece un título personalizado para la aplicación. Si se establece, este reemplaza el nombre del árbol genealógico en la barra de título del navegador y en la barra superior de la aplicación.

Introduce un título y haz clic en **Guardar**. Déjalo en blanco para utilizar el valor predeterminado (el nombre del árbol genealógico).

## Nota de la página de inicio

Selecciona un objeto **Nota** de Gramps para mostrarlo en la página de inicio del panel. El contenido de la nota se representa debajo de las columnas principales del panel y es visible para todos los usuarios con acceso al árbol.

Utiliza el selector de objetos para buscar y elegir una nota y, a continuación, guárdala. Haz clic en **Eliminar** para borrar la nota actual de la página de inicio.

## Imagen de la página de inicio

Selecciona un objeto **Multimedia** de Gramps para mostrarlo como imagen en la página de inicio del panel. Cuando se combina con una nota de la página de inicio, la imagen aparece junto al texto de la nota. Sin una nota, solo se muestra la imagen.

Utiliza el selector de objetos para buscar y elegir un objeto multimedia y, a continuación, guárdalo. Haz clic en **Eliminar** para borrar la imagen actual de la página de inicio.

## Ajustes de exportación/importación

Los ajustes del nivel del árbol (título de la aplicación, colores del tema, nota/imagen de la página de inicio, etc.) se pueden exportar como un archivo JSON para realizar una copia de seguridad o copiarlos en otra instancia de Gramps Web.

- Haz clic en **Exportar ajustes** para descargar los ajustes actuales como un archivo JSON.
- Haz clic en **Importar ajustes del árbol** para cargar un archivo JSON exportado anteriormente y aplicar los ajustes.
