---
title: Crear y restaurar copias de seguridad
description: Cómo los propietarios de árboles crean, descargan y restauran copias de seguridad de un árbol genealógico, incluidos sus ajustes y usuarios, en Gramps Web.
---

Los propietarios de árboles pueden crear, descargar y restaurar copias de seguridad del árbol en la sección **Copias de seguridad** de los [ajustes de administración](../settings/).

Una copia de seguridad contiene los datos del árbol genealógico, incluidos los registros privados, los ajustes del árbol y los usuarios del árbol. Los archivos multimedia no están incluidos; consulta [Crear una copia de seguridad de tus archivos multimedia](../export/#back-up-your-media-files).

## Copias de seguridad almacenadas

Si el administrador del servidor ha establecido un directorio de copias de seguridad (`BACKUP_DIR`, consulta [Configuración del servidor](../../install_setup/configuration/)), las copias de seguridad se pueden almacenar en el servidor. De lo contrario, la sección muestra un aviso indicando que el almacenamiento de copias de seguridad no está configurado y solo está disponible la restauración desde un archivo cargado.

Haz clic en **Crear copia de seguridad...** para crear una copia de seguridad. Se crea como una tarea en segundo plano y luego aparece en la lista de copias de seguridad almacenadas, con su fecha, el número de personas y su tamaño. El servidor conserva únicamente las copias de seguridad más recientes (cinco de forma predeterminada) y elimina automáticamente las más antiguas. El número de copias de seguridad que se pueden crear al día también está limitado.

Para cada copia de seguridad almacenada, puedes:

- **Descargarla** como archivo `.tar`, por ejemplo, para conservar una copia en otro lugar.
- **Restaurarla**, como se describe a continuación.
- **Eliminarla**, después de confirmar.

Una copia de seguridad creada con una versión de Gramps Web más reciente que la que se está ejecutando en el servidor aparece marcada con un icono de advertencia y no se puede restaurar.

## Restaurar desde una copia de seguridad

Restaura el árbol desde una copia de seguridad almacenada o desde un archivo cargado. Para restaurar una copia de seguridad almacenada, haz clic en el botón de restauración que aparece junto a ella. Para restaurar desde un archivo, selecciona una copia de seguridad de Gramps Web (`.tar`) o un archivo XML de Gramps (`.gramps`) y haz clic en **Restaurar**.

:::danger
La restauración de los datos es un reemplazo destructivo, no una combinación. Se elimina cualquier objeto existente que no esté presente en la copia de seguridad.
:::

En el caso de una copia de seguridad de Gramps Web, un cuadro de diálogo muestra cuándo se creó la copia de seguridad, para qué árbol y con qué versión, y te permite elegir qué partes restaurar:

- **Datos** – los objetos del árbol genealógico
- **Ajustes del árbol** – los ajustes de la página de administración, como los colores del tema, el título de la aplicación y la nota de la página de inicio
- **Usuarios** – los usuarios del árbol

Haz clic en **Vista previa** para ver qué cambiaría la restauración. Un archivo XML de Gramps solo contiene datos, por lo que, para ese tipo de archivo, la vista previa comienza de inmediato. Se te pedirá que vuelvas a autenticarte si tu sesión no es lo suficientemente reciente. La vista previa se ejecuta como una tarea en segundo plano y, una vez completada, abre un cuadro de diálogo que resume los cambios por tipo de objeto (personas, familias, eventos, lugares, citas, fuentes, repositorios, objetos multimedia, notas y etiquetas), así como los cambios en los ajustes del árbol y los usuarios si se han seleccionado:

- **Añadir** – objetos presentes en la copia de seguridad pero ausentes del árbol actual
- **Actualizar** – objetos presentes en ambos que son diferentes
- **Eliminar** – objetos del árbol actual que están ausentes de la copia de seguridad
- **Sin cambios** – objetos idénticos en ambos

Si se fuera a eliminar algún objeto, el cuadro de diálogo indica cuántos. Revisa el resumen y haz clic en **Restaurar** para aplicar los cambios, o en **Cancelar** para abortar.

Después de la restauración, se muestra una lista de los usuarios que se añadieron desde la copia de seguridad. Reciben una contraseña aleatoria, por lo que deben restablecerla antes de poder iniciar sesión. Los usuarios que ya existen en el servidor nunca se modifican. También se muestran los objetos multimedia cuyos archivos faltan en el servidor; súbelos mediante [Importar archivos multimedia](../import-media/).

:::note
La restauración de datos solo restaura los datos de los objetos y las referencias multimedia. Los propios archivos multimedia binarios y los metadatos del árbol (persona predeterminada, marcadores y grupos de nombres) no se ven afectados.
:::

:::tip
Usa esta función para revertir un árbol a una copia de seguridad conocida y válida, por ejemplo, después de una importación incorrecta o una edición masiva no deseada.
:::

## XML de Gramps como copia de seguridad

Si el almacenamiento de copias de seguridad no está disponible o solo quieres conservar una copia de los datos del árbol genealógico, [exporta](../export/) el árbol como XML de Gramps. Este archivo también se puede restaurar mediante [Restaurar desde una copia de seguridad](#restore-from-backup).

Ten en cuenta que, si tu usuario de Gramps Web no tiene permiso para ver registros privados, la exportación no será una copia de seguridad completa, ya que no contendrá ningún registro privado.
