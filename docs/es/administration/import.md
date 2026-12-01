---
title: Importar datos
description: Cómo importar un árbol genealógico a Gramps Web desde GEDCOM, Gramps XML u otros programas de genealogía, y cómo resolver problemas comunes de importación.
---

Puedes incorporar un árbol genealógico existente a Gramps Web cargando un archivo exportado desde otro programa de genealogía, un servicio en línea o Gramps Desktop.

La importación tiene su propia página, disponible para los propietarios y administradores del árbol. Ábrela con **Importar árbol genealógico** en la sección **Datos** de los [ajustes de administración](../settings/) (icono de usuario en la barra superior de la aplicación ▸ Administración). Mientras el árbol siga vacío, el botón **Importar árbol genealógico** de la tarjeta «Comenzar» de la página de inicio, del árbol genealógico y de las listas también lleva allí.

## Qué archivo usar

| Procedencia | Exporta tu árbol como | Extensión del archivo |
|---|---|---|
| Otro programa de genealogía o servicio en línea | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Una hoja de cálculo | Gramps CSV | `.csv` |
| Una libreta de direcciones | vCard | `.vcf` |

GEDCOM es el formato de intercambio común que casi todos los programas de genealogía y servicios en línea pueden exportar. Busca una opción «Exportar» o «Descargar» en tu programa o en el sitio web, y elige GEDCOM si se ofrecen varios formatos. La página de Gramps Wiki [Importar desde otro programa de genealogía](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) contiene notas sobre programas específicos.

Si usas Gramps Desktop, elige Gramps XML (`.gramps`) en lugar de GEDCOM. Contiene todos los datos de Gramps sin pérdidas, y tus árboles en línea y sin conexión conservan los mismos identificadores, por lo que pueden [sincronizarse](../sync/). Consulta [Si vienes de Gramps Desktop](#coming-from-gramps-desktop) más abajo.

## Importar un archivo de árbol genealógico

1. Abre la página de importación como se describe arriba.
2. En «Importar árbol genealógico», elige tu archivo y haz clic en **Importar**. Se muestra el progreso de carga.
3. Primero se lee el archivo y un diálogo «Confirmar importación» muestra cuántos objetos contiene (personas, familias, eventos, lugares, etc.) y el [informe](#the-import-report) del importador, si lo hay. Todavía no se ha añadido nada a tu árbol. Comprueba que los recuentos parezcan razonables y, a continuación, haz clic en **Importar** para continuar o en **Cancelar** para salir sin realizar cambios. Si tu árbol ya contiene personas, el diálogo advierte que importar de nuevo los mismos datos crea duplicados.
4. La importación se ejecuta en segundo plano y se muestra un indicador de progreso. Una vez importados los datos, se actualiza el índice de búsqueda, lo que puede tardar un tiempo en un árbol grande. Si la importación falla, se muestra el motivo.
5. Si el árbol aún no tiene una persona de inicio, se te ofrece elegir una.

Cuando termine la importación, comprueba el resultado: compara el número de personas del panel **Estadísticas** de la página de inicio con el número de tu programa anterior y abre una familia que conozcas bien para comprobar que los padres, hijos, fechas y lugares se hayan transferido como esperabas. Si el archivo hace referencia a fotos u otros archivos multimedia, añádelos después, en [Importar archivos multimedia](../import-media/) de la misma página.

:::caution
Una importación normal es exclusivamente aditiva: siempre crea objetos nuevos y nunca actualiza ni elimina los existentes, incluso en el caso de objetos que ya existan en tu árbol con el mismo ID de Gramps o identificador. Importar dos veces el mismo archivo —o importar un archivo que se solape con datos que ya están en el árbol— duplicará todos los objetos coincidentes en lugar de combinarlos u omitirlos.

Si necesitas incorporar cambios realizados en otro lugar a un árbol que ya se había importado, usa [Restaurar desde una copia de seguridad](../backups/#restore-from-backup), que sustituye el árbol para que coincida con el archivo cargado en lugar de añadir datos. Esto requiere un archivo Gramps XML o una copia de seguridad de Gramps Web.
:::

## El informe de importación

Los importadores informan de lo que no pudieron importar completamente; por ejemplo, líneas GEDCOM que no entendieron, referencias a registros que faltan en el archivo o un formato de archivo obsoleto. El informe se muestra en **Informe**, tanto en el diálogo de confirmación como después de la importación. Léelo antes de confirmar: a menudo explica problemas que, de otro modo, solo detectarías más adelante en el árbol.

No todos los mensajes indican un problema: muchos archivos GEDCOM contienen datos específicos del programa que se notifican, pero se conservan; consulta [Datos específicos del programa](#program-specific-data). Usa los botones situados junto al informe para copiarlo o descargarlo como archivo de texto, por ejemplo, para pedir ayuda en el [foro](../../help/help/).

## Cuotas de uso

El administrador del servidor puede establecer límites para tu árbol (consulta [Configuración del servidor](../../install_setup/configuration/)). La parte superior de la sección **Datos** muestra el uso actual en relación con estos límites:

- **Personas** – el número de objetos de persona del árbol frente al máximo configurado (∞ si no hay límite)
- **Almacenamiento multimedia** – tamaño total de los archivos multimedia cargados frente a la cuota de almacenamiento configurada (∞ si no hay límite)

Una importación que superaría el límite del número de personas se rechaza por completo.

## Archivos GEDCOM

Se pueden importar archivos GEDCOM 5.5.1 y GEDCOM 7. Hay algunos aspectos que debes tener en cuenta.

### Codificación de caracteres

Un archivo GEDCOM 5.5.1 declara su codificación de caracteres en la cabecera. Se admiten las codificaciones UTF-8, UTF-16, ANSEL y Windows (ANSI). Si los nombres con acentos u otros caracteres especiales aparecen ilegibles después de la importación (por ejemplo, `MÃ¼ller` en lugar de `Müller`), probablemente el archivo se exportó con una codificación distinta de la que declara. Exporta de nuevo el archivo desde tu programa anterior, eligiendo UTF-8 si ofrece esa opción, y [empieza de nuevo](#starting-over).

Los archivos GEDCOM 7 siempre deben estar codificados como UTF-8; los demás archivos se rechazan con un error «Archivo GEDCOM no válido».

### Datos específicos del programa

Muchos programas añaden a GEDCOM sus propias extensiones, que otros programas no entienden. Gramps no descarta silenciosamente esos datos: las líneas que no puede interpretar se recopilan en una nota del tipo «Importación GEDCOM», adjunta a la persona, familia u otro objeto al que pertenecen. Revisa estas notas para comprobar si no se ha transferido algo importante.

### Archivos multimedia

Un archivo GEDCOM contiene referencias a archivos multimedia (como fotos o documentos escaneados), pero no los archivos en sí. Después de la importación, los objetos multimedia existen en tu árbol, pero faltan sus archivos, como se muestra en [Estado de los archivos multimedia](../import-media/#media-file-status). Para añadir los archivos, consulta [Importar archivos multimedia](../import-media/).

## Si vienes de Gramps Desktop

Si usas Gramps Desktop, hay dos pasos para preparar tu base de datos y asegurarte de que todo funcione correctamente después.

1. Comprueba y repara la base de datos
    - Opcional: crea una copia de seguridad de la base de datos exportándola a Gramps XML
    - Ejecuta la [herramienta para comprobar y reparar la base de datos](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database). Esto corrige algunas incoherencias internas que podrían causar problemas en Gramps Web.
2. Convierte las rutas multimedia a relativas
    - Usa el Administrador multimedia de Gramps para [convertir todas las rutas multimedia de absolutas a relativas](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Ten en cuenta que, incluso con rutas relativas, los archivos multimedia que estén fuera de tu directorio multimedia de Gramps no funcionarán correctamente al sincronizarse con Gramps Web.

A continuación, exporta tu árbol a Gramps XML (`.gramps`), impórtalo como se describe arriba y [carga tus archivos multimedia](../import-media/). Para seguir trabajando con el mismo árbol en tu ordenador y en la web, usa el [complemento Gramps Web Sync](../sync/).

### ¿Por qué no se admite el paquete Gramps XML?

Aunque Gramps XML (`.gramps`) es el formato recomendado para importar datos, Gramps XML *package* (`.gpkg`) no es compatible con Gramps Web. Esto se debe a que las rutinas de importación y exportación de archivos multimedia no son adecuadas para su uso en un servidor web.

## Problemas comunes

**«Formato no compatible».** Solo se pueden importar las extensiones de archivo enumeradas [arriba](#which-file-to-use). Si tu programa o servicio en línea te proporcionó un archivo ZIP, descomprímelo y carga el archivo `.ged` que contiene.

**Todo aparece dos veces.** Se importó dos veces el mismo archivo. Como las importaciones nunca combinan datos, [empieza de nuevo](#starting-over).

**Caracteres especiales ilegibles.** Consulta [Codificación de caracteres](#character-encoding).

**Faltan fotos.** Consulta [Importar archivos multimedia](../import-media/).

### Empezar de nuevo

Si una importación salió mal o quieres corregir algo en tu programa anterior e importarlo de nuevo, primero vacía el árbol usando [Eliminar todos los objetos](#delete-all-objects) y, a continuación, importa el archivo corregido. Ten en cuenta que esto también elimina los cambios que hayas realizado en Gramps Web desde la importación.

### Eliminar todos los objetos

:::danger
Eliminar objetos es **irreversible**. Haz una [copia de seguridad](../backups/) antes de continuar.
:::

**Eliminar todos los objetos** se encuentra en la sección **Zona peligrosa** de los [ajustes de administración](../settings/). Al hacer clic en **Eliminar**, se abre un diálogo en el que puedes elegir qué eliminar:

- **Todos los objetos** – vacía completamente el árbol
- **Tipos de objeto específicos** – por ejemplo, solo eventos o solo objetos multimedia

Se te pedirá que vuelvas a autenticarte (iniciar sesión de nuevo) para confirmar la acción. La eliminación se ejecuta como una tarea en segundo plano y se muestra un indicador de progreso.

:::caution
Eliminar solo un subconjunto de tipos de objeto (en lugar de todos los objetos a la vez) puede tardar mucho tiempo en árboles grandes, ya que el servidor debe comprobar y actualizar todas las relaciones entre los objetos.
:::
