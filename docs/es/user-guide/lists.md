---
title: Listas
---

Cada tipo de objeto en Gramps Web tiene una vista de lista: Personas, Familias, Eventos, Lugares, Fuentes, Citas, Repositorios, Notas y Medios. Todos funcionan de la misma manera y comparten las mismas herramientas para ordenar, filtrar y editar en masa.

## Ordenar y paginar

Haz clic en el encabezado de una columna para ordenar por esa columna; haz clic nuevamente para invertir el orden. La ordenación se realiza en el servidor, por lo que se aplica a toda la lista, no solo a la página que estás viendo.

Las listas largas se dividen en páginas. Usa los controles de paginación en la parte inferior para moverte entre ellas.

En pantallas estrechas, la tabla cambia automáticamente a un diseño compacto, por lo que las vistas de lista siguen siendo utilizables en un teléfono.

## Elegir columnas

Haz clic en el ícono de engranaje en el extremo derecho de la barra de herramientas sobre la lista para abrir el diálogo de **Columnas**. Marca o desmarca una columna para mostrarla u ocultarla. **Restablecer** restaura la selección predeterminada para esa lista.

Al menos una columna debe permanecer visible, por lo que la última columna restante no puede ser desmarcada.

Además de las columnas predeterminadas, cada lista ofrece una columna de **Etiquetas** y, para los usuarios que pueden ver registros privados, una columna de **Privacidad** que muestra un candado para cada objeto privado. Si has cambiado la selección de columnas de una lista antes, las nuevas columnas como **Etiquetas** no se añaden automáticamente; márcalas en el diálogo.

Tu selección de columnas se recuerda por tipo de objeto y por árbol genealógico. Se almacena en tu navegador, por lo que no es visible para otros usuarios, pero tampoco te sigue a otro navegador o dispositivo.

## Filtrado

Haz clic en el botón de **filtrar** para abrir el panel de filtro. Ofrece tres formas de filtrar, que se pueden combinar:

- **Filtros predefinidos** en secciones colapsables que dependen del tipo de objeto. Para personas, por ejemplo, puedes filtrar por nombre, año de nacimiento, año de fallecimiento, varias propiedades de la persona, el número de asociaciones, etiquetas y si un objeto es privado o público. Las familias se pueden filtrar por el nombre del padre, madre o un hijo, las fuentes por autor, y los lugares y repositorios por su tipo.
- **Filtro avanzado** – un constructor de condiciones para filtros que los predefinidos no pueden expresar, descrito [a continuación](#filtro-avanzado).
- **GOQL** – un campo de texto para una expresión en el [Gramps Object Query Language](../goql/), con resaltado de sintaxis. Escribe la expresión y presiona Enter o haz clic en **Aplicar**. Si la expresión es inválida, el campo se marca como un error. Una expresión se aplica además de los otros filtros.

Los filtros activos se muestran como chips en una fila debajo de la barra de herramientas. Elimina un solo filtro haciendo clic en el botón de borrar del chip, o usa **Eliminar todos los filtros** para eliminarlos todos de una vez.

### Filtro avanzado

Haz clic en **Filtro avanzado** en la parte inferior del panel de filtro para abrir el constructor de condiciones. Sus condiciones son las reglas de filtro conocidas de Gramps Desktop, como "Personas con el &lt;nombre&gt;" o "Antepasados de &lt;persona&gt;".

- Haz clic en **Agregar condición** para elegir una regla. Las reglas están agrupadas en categorías y se pueden buscar por nombre o descripción.
- Completa los parámetros de la regla. Cada parámetro tiene una entrada correspondiente, por ejemplo, un campo de fecha, un selector de etiquetas o un selector de objetos para una persona o lugar.
- Elige cómo se combinan las condiciones de un grupo: **Todas las condiciones**, **Cualquier condición**, o – a través del menú junto a ellas – **Exactamente una condición**.
- Haz clic en **Agregar grupo** para añadir un grupo de condiciones dentro de otro grupo, con su propia forma de combinarlas.
- Selecciona **No** en una condición o grupo para invertirlo.

Haz clic en **Aplicar** para filtrar la lista.

Los filtros predefinidos y la expresión GOQL que están activos cuando abres el constructor aparecen allí como condiciones. Una expresión GOQL también se puede añadir como una condición propia, por ejemplo, para combinar varias expresiones con **Cualquier condición**. Si el filtro que construyes se puede expresar con los filtros predefinidos, se muestra con ellos después de aplicar. De lo contrario, se muestra como un solo chip de **Filtro avanzado**, y el panel de filtro ofrece un botón de **Editar** para reabrir el constructor.

:::note
Las reglas que se refieren a filtros personalizados guardados en Gramps Desktop no están disponibles en el constructor. Las reglas se muestran en tu idioma con Gramps Web API 3.24 o posterior.
:::

#### Filtros guardados

Para reutilizar un filtro que has construido, haz clic en **Guardar** en el constructor de condiciones y dale un nombre. Guardar bajo un nombre existente reemplaza ese filtro. **Filtros guardados** en el constructor lista los filtros guardados para el tipo de objeto actual; seleccionar uno lo carga en el constructor, donde puedes cambiarlo antes de hacer clic en **Aplicar**.

Los filtros guardados se almacenan en tu navegador, por árbol genealógico y tipo de objeto, por lo que no están disponibles para otros usuarios ni en tus otros dispositivos.

Un filtro guardado puede dejar de funcionar cuando el árbol cambia, por ejemplo, si se refiere a una persona que ha sido eliminada desde entonces (el selector de objetos muestra "No encontrado"). Tal filtro no se puede aplicar ni guardar hasta que la condición se corrija.

## Seleccionar objetos y actuar sobre ellos en masa

Los usuarios con permisos de edición ven un botón de **Seleccionar** junto al botón de filtro. Haz clic en él para entrar en modo de selección, que añade una casilla de verificación a cada fila.

Marca los objetos que deseas, y aparece una barra de herramientas que muestra cuántos están seleccionados, junto con un menú desplegable de **Acción** y un botón de **Aplicar**.

La casilla de verificación en el encabezado de la tabla selecciona todos los objetos en la página actual. Si más objetos coinciden con los filtros actuales, la barra de herramientas ofrece **Seleccionar todo (N)**, que selecciona todos los N objetos coincidentes en todas las páginas. Desmarcar una fila, cambiar de página o de filtros, o salir del modo de selección finaliza esta selección.

### Eliminar

Selecciona uno o más objetos, elige **Eliminar** y haz clic en **Aplicar**. Un cuadro de diálogo de confirmación te pide que confirmes, advirtiendo que la acción no se puede deshacer.

Eliminar más de diez objetos se ejecuta como una tarea en segundo plano. Su progreso se muestra junto al botón de **Aplicar** y en [Notificaciones](../notifications/), y la lista se recarga cuando se completa.

:::note
Las eliminaciones se registran en el [historial de revisiones](../revisions/) como cualquier otro cambio, por lo que una eliminación masiva errónea se puede revertir deshaciendo la transacción correspondiente.
:::

### Etiquetas y privacidad

Las acciones **Agregar etiqueta**, **Eliminar etiqueta** y **Privacidad** cambian todos los objetos seleccionados a la vez (requiere Gramps Web API 3.26 o posterior):

- **Agregar etiqueta** añade una etiqueta existente o una nueva que creas en el diálogo.
- **Eliminar etiqueta** elimina una etiqueta de los objetos seleccionados que la tienen.
- **Privacidad** marca los objetos seleccionados como privados o públicos. Esto solo cambia los objetos en sí, no sus partes ni los registros a los que están vinculados – consulta [Registros privados](../privacy/).

Al igual que con la eliminación, editar más de diez objetos se ejecuta como una tarea en segundo plano. Los cambios se registran en el [historial de revisiones](../revisions/) como una transacción, por lo que pueden deshacerse juntos.

### Fusionar

Selecciona **exactamente dos** objetos, elige **Fusionar** y haz clic en **Aplicar**. Un cuadro de diálogo pregunta cuál de los dos debe proporcionar los datos primarios para el objeto fusionado; haz clic en el que deseas mantener como primario. Los datos del otro objeto se fusionan en él y las referencias se actualizan.

La fusión está disponible para personas, familias, eventos, lugares, fuentes y citas. No está disponible para repositorios, notas y objetos multimedia.

En la vista de medios, la selección funciona tanto en la galería como en el diseño de lista: en modo de selección, hacer clic en un mosaico o fila alterna su estado. Los objetos multimedia no se pueden fusionar.

Si eliges una acción sin una selección válida – por ejemplo, una fusión con solo un objeto seleccionado – un cuadro de diálogo explica lo que se requiere.
