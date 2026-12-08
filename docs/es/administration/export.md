---
title: Exportar datos
description: Cómo exportar un árbol genealógico desde Gramps Web como Gramps XML, GEDCOM u otros formatos, y descargar todos los archivos multimedia.
---

La página Exportar te permite descargar los datos del árbol genealógico en varios formatos, así como un archivo de todos los archivos multimedia.

## Exportar el árbol genealógico como Gramps XML

Para obtener una copia de los datos del árbol genealógico, abre la página Exportar en Gramps Web y selecciona el formato Gramps XML. Haz clic en **Generar** para crear el archivo y, cuando esté listo, en **Descargar**. En el caso de un árbol grande, la generación del archivo puede tardar un poco; mientras tanto, puedes salir de la página y descargar el archivo más tarde desde su entrada en las [notificaciones](../../user-guide/notifications/).

Ten en cuenta que, si tu usuario de Gramps Web no tiene permiso para ver registros privados, la exportación no contendrá ningún registro privado.

## Hacer una copia de seguridad de tu árbol genealógico

Para realizar copias de seguridad completas del árbol, incluidos sus ajustes y usuarios, consulta [Hacer copias de seguridad y restaurar](../backups/). Una exportación de Gramps XML puede servir como copia de seguridad únicamente de los datos del árbol genealógico y se puede restaurar mediante [Restaurar desde una copia de seguridad](../backups/#restore-from-backup).

## Compartir tu árbol genealógico con usuarios de otros programas de genealogía

Cuando compartir datos genealógicos como Gramps XML no sea una opción, también puedes exportar un archivo GEDCOM. Ten en cuenta que este formato no es adecuado como copia de seguridad de tu árbol de Gramps Web.

Elige **GEDCOM 7** si el otro programa puede importarlo y, en caso contrario, **GEDCOM** (versión 5.5.1), que es compatible con casi todos los programas de genealogía. Después de una exportación GEDCOM 7, la página muestra una lista de los datos que no se pudieron escribir en el archivo.

El archivo GEDCOM hace referencia a tus archivos multimedia, pero no los contiene. Para transferirlos también, crea un [archivo multimedia](#back-up-your-media-files).

## Hacer una copia de seguridad de tus archivos multimedia

Para hacer una copia de seguridad de tus archivos multimedia, puedes crear y descargar un archivo ZIP con todos los archivos multimedia desde la página Exportar.

Ten en cuenta que, especialmente en el caso de árboles grandes, esta operación puede consumir muchos recursos del servidor y solo debería realizarse si es absolutamente necesario. Por este motivo, el número de archivos multimedia que se pueden crear es limitado (de forma predeterminada, uno por hora). Si alcanzas el límite, se mostrará el mensaje de error correspondiente.

Una opción mejor para hacer copias de seguridad periódicas de tus archivos multimedia es usar el [complemento Gramps Web Sync](../sync/) (que, por sí mismo, no es una solución de copia de seguridad) y crear copias de seguridad incrementales en tu ordenador local.

En ambos casos, si tu usuario de Gramps Web no tiene permiso para ver registros privados, la exportación no contendrá archivos de objetos multimedia privados.

## Migrar a otra instancia de Gramps Web

Gramps Web no te obliga a utilizar un proveedor específico y siempre puedes migrar a otra instancia de Gramps Web sin perder ningún dato y sin tener acceso directo a ninguno de los dos servidores.

Para realizar una migración completa, sigue estos pasos (suponiendo que tienes permisos de propietario del árbol):

1. Ve a la página Exportar y exporta tu árbol como un archivo Gramps XML (`.gramps`). Si utilizas el [complemento Sync](../sync/), también puedes generar la exportación en Gramps para escritorio.
2. En la página Exportar, genera y descarga un archivo multimedia. Si utilizas el [complemento Sync](../sync/), también puedes comprimir simplemente en formato ZIP tu carpeta multimedia local de Gramps.
3. Ve a Ajustes > Administración > Gestionar usuarios y haz clic en el botón «Exportar detalles de los usuarios». Se descargará un archivo JSON.
4. En la nueva instancia de Gramps Web, abre la [página Importar](../import/). Importa el archivo `.gramps` exportado en el paso 1.
5. En la página Importar de la nueva instancia de Gramps Web, carga el archivo multimedia (ZIP) en [Importar archivos multimedia](../import-media/).
6. Ve a Ajustes > Administración > Gestionar usuarios de la nueva instancia de Gramps Web. Haz clic en el botón «Importar cuentas de usuario» y carga el archivo JSON descargado en el paso 3.

Ten en cuenta que, aunque tus cuentas de usuario se migrarán, todos tus usuarios tendrán que establecer nuevas contraseñas mediante el enlace «¿Has olvidado tu contraseña?», ya que las contraseñas se almacenan de forma cifrada y no se pueden exportar.
