---
title: Añadir archivos multimedia
description: Cómo añadir fotos, documentos y otros archivos multimedia a Gramps Web y vincularlos a personas y otros objetos, incluido el reconocimiento de texto (OCR).
---

Hay dos formas de añadir un archivo multimedia nuevo (una imagen, un archivo de audio, un vídeo o cualquier otro archivo), y los archivos multimedia existentes pueden vincularse a objetos nuevos a medida que se crean:

## Añadir un archivo multimedia independiente nuevo

Para añadir un archivo multimedia independiente, haz clic en el icono + de la barra superior de la aplicación y selecciona «Objeto multimedia».

Haz clic en «seleccionar un archivo» para seleccionar un archivo de tu ordenador. En un dispositivo móvil, al hacer clic en este botón tendrás la opción de tomar una foto directamente con la cámara de tu dispositivo.

Opcionalmente,

- introduce una descripción del archivo multimedia en «título»
- introduce una fecha
- establece el archivo multimedia como privado (lo que hará que solo sea visible para usuarios con autorización suficiente)

Haz clic en «añadir» para cargar el archivo y crear el objeto multimedia.

## Añadir un archivo multimedia nuevo y vincularlo a otro objeto

Los siguientes tipos de objetos de Gramps pueden tener objetos multimedia adjuntos: personas, familias, eventos, lugares, fuentes y citas.

En la vista de detalles de cualquier objeto, haz clic en el botón azul de edición situado en la esquina inferior derecha (si no lo ves, tu usuario no tiene permisos de edición). Haz clic en la pestaña «galería» y, después, en el botón azul +.

Se abrirá un diálogo que ofrece los mismos campos descritos en la sección anterior. Haz clic en «guardar» para cargar el archivo, añadir un objeto multimedia nuevo y vincularlo al objeto que estás viendo.

Los formularios para objetos nuevos del menú + de la barra superior de la aplicación también pueden cargar un archivo multimedia nuevo. Los colaboradores, que pueden añadir objetos pero no editarlos, solo pueden seleccionar allí archivos multimedia existentes.

## Imágenes de perfil

La primera imagen de la galería de una persona se utiliza como su imagen de perfil. En el modo de edición, aparece marcada con una insignia de «Imagen de perfil». Para utilizar una imagen diferente, muévela a la primera posición con los botones de flecha de las miniaturas de la galería o arrástrala hasta allí: con el ratón, mantén pulsada la miniatura y muévela; en una pantalla táctil, mantenla pulsada hasta que puedas moverla.
Si una persona aún no tiene archivos multimedia, el modo de edición muestra en su lugar un marcador de posición **Añadir imagen de perfil**. Haz clic en él para cargar un archivo multimedia nuevo o seleccionar uno existente.

## Vincular archivos multimedia existentes al crear un objeto

Cuando creas una persona, familia, evento, lugar, fuente o cita nuevos, el formulario tiene una sección «Multimedia». Allí puedes seleccionar uno o más objetos multimedia existentes, que se vincularán al objeto nuevo cuando lo guardes.

Cuando creas una persona junto con sus eventos de nacimiento y defunción, los objetos multimedia seleccionados se vinculan únicamente a la persona, no a los eventos.

## Explorar archivos multimedia

La vista multimedia muestra los objetos multimedia como una galería de miniaturas o como una lista; la elección se recuerda en tu navegador. Al igual que las demás [vistas de lista](../lists/), se puede ordenar (también por fecha), filtrar y utilizar para seleccionar y eliminar archivos multimedia en bloque.

Al hacer clic en un elemento de la galería, el archivo multimedia se abre en el visor ampliado. Utiliza las teclas de flecha, desliza el dedo o haz clic en los botones de flecha para avanzar por los resultados filtrados y ordenados, incluso entre páginas. El botón **Detalles** del visor ampliado abre la página del objeto multimedia. Al hacer clic en una fila del diseño de lista, se abre directamente la página del objeto multimedia.

Los vídeos se muestran con una miniatura y un botón de reproducción. Los archivos de audio y vídeo se pueden reproducir en la página del objeto multimedia, en el visor ampliado, en las [publicaciones del blog](../blog/) y cuando se insertan en notas.

## Reconocimiento de texto (OCR)

Si el administrador del servidor ha habilitado la compatibilidad con OCR, aparece un botón «Reconocimiento de texto» debajo de la imagen en la vista de detalles de un objeto multimedia.

Haz clic en «Reconocimiento de texto», elige el idioma del texto que aparece en la imagen y, después, haz clic en «Ejecutar». La imagen se procesa con [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) y el texto reconocido se muestra debajo.

Si tu usuario tiene permisos de edición, haz clic en «Guardar como nota» para crear una nota nueva (de tipo «Transcripción») que contenga el texto reconocido y vincularla al objeto multimedia.

:::tip
La precisión del OCR depende en gran medida de la calidad de la imagen y del idioma seleccionado. Si el resultado parece incorrecto, prueba con otro idioma; por ejemplo, los documentos históricos en alemán suelen necesitar la variante Fraktur en lugar del alemán normal.
:::
