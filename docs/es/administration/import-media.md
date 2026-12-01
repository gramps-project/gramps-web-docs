---
title: Importar archivos multimedia
description: Cómo subir los archivos multimedia de un árbol familiar importado a Gramps Web como archivo ZIP y cómo se asocian los archivos a los objetos multimedia.
---

Si has [importado un árbol familiar](../import/) y necesitas subir los archivos multimedia correspondientes, usa **Importar archivos multimedia** en la [página de importación](../import/), debajo de la importación del árbol familiar. Se necesita un archivo ZIP que contenga los archivos multimedia que faltan. La carga solo es posible cuando el árbol contiene objetos multimedia, ya que los archivos se asocian a objetos multimedia existentes; un archivo de árbol familiar solo hace referencia a sus archivos multimedia, así que debes importarlo primero.

Los archivos se asocian a los objetos multimedia de tu árbol de una de estas dos maneras:

- **Por suma de comprobación.** Para los objetos multimedia que tienen una suma de comprobación —como ocurre con los árboles importados desde Gramps Desktop—, se usa el archivo cuya suma de comprobación coincide, independientemente de su nombre o de la estructura de carpetas del archivo ZIP. Esto solo funciona si las sumas de comprobación de la base de datos de Gramps son correctas, algo que garantiza la ejecución de la herramienta de comprobación y reparación.
- **Por ruta o nombre de archivo.** Los objetos multimedia sin suma de comprobación —como suele ocurrir después de una importación desde GEDCOM— se asocian mediante la ruta relativa almacenada en el objeto multimedia. Si ningún archivo del ZIP tiene esa ruta, se asocian solo por el nombre de archivo, ignorando mayúsculas y minúsculas (desde Gramps Web API 3.26). Esto también funciona con rutas absolutas de otros programas, como `C:\Users\...\Family\grandpa.jpg`, por lo que puedes simplemente incluir todos los archivos en el archivo ZIP. Un nombre de archivo solo se utiliza si es único, tanto en el archivo ZIP como entre los objetos multimedia que aún no tienen un archivo asociado.

Después de la carga, el resultado indica para cuántos objetos multimedia se encontró un archivo y muestra aquellos para los que el archivo ZIP no contenía ningún archivo, junto con su ID de Gramps y la ruta almacenada. Usa esta lista para encontrar los archivos que faltan y, a continuación, sube otro archivo ZIP que contenga solo esos archivos; los archivos que ya están en el servidor no se ven afectados.

Si varios objetos multimedia tienen el mismo nombre de archivo en carpetas diferentes, la asociación por nombre de archivo no funciona para ellos. Puedes recrear la estructura de carpetas a partir de las rutas almacenadas en el archivo ZIP o importar primero todo en Gramps Desktop, que ofrece más opciones para asociar archivos multimedia existentes a un árbol importado, y después pasar a Gramps Web como se describe en [Procedentes de Gramps Desktop](../import/#coming-from-gramps-desktop).

## Estado de los archivos multimedia

La sección **Datos** de la [configuración de administración](../settings/) muestra:

- El número total de objetos multimedia del árbol y si a alguno le falta una suma de comprobación
- El número de objetos multimedia cuyo archivo asociado falta en el servidor

Una marca de verificación verde indica que todo está en orden. Si se detectan problemas, se muestran enlaces a los objetos afectados. La falta de sumas de comprobación suele producirse cuando los datos se importan desde un formato como GEDCOM, que incluye referencias a archivos multimedia, pero no los archivos reales. Los archivos que faltan se pueden subir como se ha descrito anteriormente.
