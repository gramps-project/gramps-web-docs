---
title: Listas
description: Cómo ordenar, filtrar, eliminar, etiquetar y fusionar objetos en las vistas de lista de Gramps Web, incluidos los filtros avanzados y guardados.
---

Cada tipo de objeto de Gramps Web tiene una vista de lista: Personas, Familias, Eventos, Lugares, Fuentes, Citas, Repositorios, Notas y Multimedia. Todas funcionan de la misma manera y comparten las mismas herramientas para ordenar, filtrar y editar en bloque.

## Ordenar y paginar

Haz clic en el encabezado de una columna para ordenar por esa columna; haz clic de nuevo para invertir el orden. La ordenación la realiza el servidor, por lo que se aplica a toda la lista, no solo a la página que estás viendo.

Las listas largas se dividen en páginas. Usa los controles de paginación de la parte inferior para moverte entre ellas.

En las pantallas estrechas, la tabla cambia automáticamente a un diseño compacto, de modo que las vistas de lista siguen siendo utilizables en un teléfono.

## Elegir columnas

Haz clic en el icono de engranaje situado en el extremo derecho de la barra de herramientas sobre la lista para abrir el diálogo **Columnas**. Marca o desmarca una columna para mostrarla u ocultarla. **Restablecer** restaura la selección predeterminada de esa lista.

Debe permanecer visible al menos una columna, por lo que no se puede desmarcar la última columna restante.

Además de las columnas predeterminadas, cada lista ofrece una columna **Etiquetas** y, para los usuarios que pueden ver registros privados, una columna **Privacidad** que muestra un candado para cada objeto privado. Si has cambiado antes la selección de columnas de una lista, las columnas nuevas, como **Etiquetas**, no se añaden automáticamente; márcalas en el diálogo.

Tu selección de columnas se recuerda por tipo de objeto y por árbol genealógico. Se almacena en tu navegador, por lo que no es visible para otros usuarios, pero tampoco se transfiere a otro navegador o dispositivo.

## Filtrar

Haz clic en el botón **filtro** para abrir el panel de filtros. Ofrece tres formas de filtrar, que se pueden combinar:

- **Filtros prediseñados** en secciones plegables que dependen del tipo de objeto. Para las personas, por ejemplo, puedes filtrar por nombre, año de nacimiento, año de defunción, diversas propiedades de la persona, el número de asociaciones, etiquetas y si un objeto es privado o público. Las familias se pueden filtrar por el nombre del padre, de la madre o de un hijo; las fuentes, por autor; y los lugares y repositorios, por su tipo.
- **Filtro avanzado**: un creador de condiciones para filtros que los prediseñados no pueden expresar, descrito [a continuación](#filtro-avanzado).
- **GOQL**: un campo de texto para una expresión en el [lenguaje de consulta de objetos de Gramps](../goql/), con resaltado de sintaxis. Escribe la expresión y pulsa Intro o haz clic en **Aplicar**. Si la expresión no es válida, el campo se marca como error. Una expresión se aplica además de los otros filtros.

Los filtros activos se muestran como chips en una fila debajo de la barra de herramientas. Elimina un solo filtro haciendo clic en el botón de borrado del chip, o usa **Borrar todos los filtros** para eliminarlos todos a la vez.

### Filtro avanzado

Haz clic en **Filtro avanzado** en la parte inferior del panel de filtros para abrir el creador de condiciones. Sus condiciones son las reglas de filtro conocidas de Gramps Desktop, como «Personas con el &lt;nombre&gt;» o «Antepasados de &lt;persona&gt;».

- Haz clic en **Añadir condición** para elegir una regla. Las reglas están agrupadas en categorías y se pueden buscar por nombre o descripción.
- Completa los parámetros de la regla. Cada parámetro tiene una entrada correspondiente, por ejemplo, un campo de fecha, un selector de etiquetas o un selector de objetos para una persona o un lugar.
- Elige cómo se combinan las condiciones de un grupo: **Todas las condiciones**, **Cualquier condición** o, mediante el menú situado junto a ellas, **Exactamente una condición**.
- Haz clic en **Añadir grupo** para añadir un grupo de condiciones dentro de otro grupo, con su propia forma de combinarlas.
- Selecciona **No** en una condición o grupo para invertirlo.

Haz clic en **Aplicar** para filtrar la lista.

Los filtros prediseñados y la expresión GOQL que están activos al abrir el creador aparecen allí como condiciones. También se puede añadir una expresión GOQL como condición independiente, por ejemplo, para combinar varias expresiones con **Cualquier condición**. Si el filtro que creas se puede expresar con los filtros prediseñados, se muestra con ellos después de aplicarlo. De lo contrario, se muestra como un único chip de **Filtro avanzado**, y el panel de filtros ofrece un botón **Editar** para volver a abrir el creador.

:::note
Las reglas que hacen referencia a filtros personalizados guardados en Gramps Desktop no están disponibles en el creador. Las reglas se muestran en tu idioma con Gramps Web API 3.24 o posterior.
:::

#### Filtros guardados

Para reutilizar un filtro que hayas creado, haz clic en **Guardar** en el creador de condiciones y asígnale un nombre. Guardarlo con un nombre existente reemplaza ese filtro. **Filtros guardados** en el creador muestra los filtros guardados para el tipo de objeto actual; al elegir uno, se carga en el creador, donde puedes cambiarlo antes de hacer clic en **Aplicar**.

Los filtros guardados se almacenan en tu navegador, por árbol genealógico y tipo de objeto, por lo que no están disponibles para otros usuarios ni en tus otros dispositivos.

Un filtro guardado puede dejar de funcionar cuando cambia el árbol, por ejemplo, si hace referencia a una persona que se ha eliminado desde entonces (el selector de objetos muestra entonces «No encontrado»). Ese filtro no se puede aplicar ni guardar hasta que se corrija la condición.

## Seleccionar objetos y actuar sobre ellos en bloque

Los usuarios con permisos de edición ven un botón **Seleccionar** junto al botón de filtro. Haz clic en él para entrar en el modo de selección, que añade una casilla de verificación a cada fila.

Marca los objetos que quieras, y aparecerá una barra de herramientas que muestra cuántos están seleccionados, junto con un menú desplegable **Acción** y un botón **Aplicar**.

La casilla de verificación del encabezado de la tabla selecciona todos los objetos de la página actual. Si hay más objetos que coinciden con los filtros actuales, la barra de herramientas ofrece entonces **Seleccionar todo (N)**, que selecciona los N objetos coincidentes de todas las páginas. Desmarcar una fila, cambiar de página o de filtros, o salir del modo de selección finaliza esta selección.

### Eliminar

Selecciona uno o más objetos, elige **Eliminar** y haz clic en **Aplicar**. Un diálogo de confirmación te pide que confirmes y advierte que la acción no se puede deshacer.

Eliminar más de diez objetos ejecuta una tarea en segundo plano. Su progreso se muestra junto al botón **Aplicar** y en [Notificaciones](../notifications/), y la lista se vuelve a cargar cuando termina.

:::tip
Las eliminaciones se registran en el [historial de revisiones](../revisions/) como cualquier otro cambio, por lo que una eliminación masiva accidental se puede revertir deshaciendo la transacción correspondiente.
:::

### Etiquetas y privacidad

Las acciones **Añadir etiqueta**, **Eliminar etiqueta** y **Privacidad** cambian todos los objetos seleccionados a la vez (requiere Gramps Web API 3.26 o posterior):

- **Añadir etiqueta** añade una etiqueta existente o una nueva que crees en el diálogo.
- **Eliminar etiqueta** elimina una etiqueta de los objetos seleccionados que la tienen.
- **Privacidad** marca los objetos seleccionados como privados o públicos. Esto solo cambia los objetos en sí, no sus partes ni los registros a los que enlazan; consulta [Registros privados](../privacy/).

Al igual que ocurre con la eliminación, editar más de diez objetos ejecuta una tarea en segundo plano. Los cambios se registran en el [historial de revisiones](../revisions/) como una sola transacción, por lo que se pueden deshacer conjuntamente.

### Fusionar

Selecciona **exactamente dos** objetos, elige **Fusionar** y haz clic en **Aplicar**. Un diálogo te pregunta cuál de los dos debe proporcionar los datos principales para el objeto fusionado; haz clic en el que quieras conservar como principal. Los datos del otro objeto se fusionan con él y las referencias se actualizan.

La fusión está disponible para personas, familias, eventos, lugares, fuentes y citas. No está disponible para repositorios, notas ni objetos multimedia.

En la vista multimedia, la selección funciona tanto en la galería como en el diseño de lista: en el modo de selección, hacer clic en un mosaico o una fila lo alterna. Los objetos multimedia no se pueden fusionar.

Si eliges una acción sin una selección válida, por ejemplo, fusionar con un solo objeto seleccionado, un diálogo explica qué se requiere.
