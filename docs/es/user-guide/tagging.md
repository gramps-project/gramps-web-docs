---
title: Etiquetar personas en fotos
description: Cómo vincular personas y otros objetos a regiones de fotos en Gramps Web, con detección automática de rostros.
---

Gramps Web permite etiquetar personas en fotografías, de forma similar a Gramps Desktop, vinculando la persona y el objeto multimedia. La detección automática de rostros simplifica este proceso.

Una región de una imagen se puede vincular no solo a una persona, sino también a una familia, evento, lugar, fuente o cita; por ejemplo, un edificio en una foto o una cita en una página escaneada. Un objeto puede tener varias regiones en la misma imagen, por ejemplo, en una página de álbum con más de una foto de la misma persona.

## Vincular una región

Para vincular una región de una imagen a un objeto, sigue estos pasos:

- Abre la vista de detalles del objeto multimedia, por ejemplo, haciendo clic en "mostrar detalles" en la vista previa a pantalla completa.
- Haz clic en el botón azul de edición situado en la esquina inferior derecha. Si no ves este botón, tu usuario no tiene permisos de edición.
- Superpuestos en la imagen, verás cuadros con bordes discontinuos que corresponden a los rostros detectados. Haz clic en un cuadro para seleccionarlo.
- Para dibujar una región tú mismo, haz clic en el botón
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M13,17H17V13H19V17H23V19H19V23H17V19H13V17M11,17V19H9V17H11M7,17V19H5V17H7M19,9V11H17V9H19M19,5V7H17V5H19M15,5V7H13V5H15M11,5V7H9V5H11M7,5V7H5V5H7M7,13V15H5V13H7M7,9V11H5V9H7Z" />
</svg>
y arrastra un rectángulo sobre la imagen. Dibujar también funciona en pantallas táctiles.
- Haz clic en el botón "Vincular" y selecciona una persona, familia, evento, lugar, fuente o cita existente.

Las regiones vinculadas se muestran con un borde sólido y una etiqueta con el nombre del objeto vinculado y el icono de su tipo. En la vista de la imagen a pantalla completa, al hacer clic en una región vinculada se abre el objeto vinculado.

## Editar una región

En el modo de edición, haz clic en una región vinculada para seleccionarla. Después puedes:

- **moverla** arrastrándola o **cambiar su tamaño** con sus cuatro controladores de las esquinas. El cambio se guarda cuando sueltas el botón del ratón o levantas el dedo.
- vincularla a un **objeto diferente** con el botón "Vincular".
- **eliminarla** con el botón
<svg style="width:24px;height:24px;top:6px;position:relative;opacity:0.6;" viewBox="0 0 24 24">
    <path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
</svg>
, después de confirmar. Esto elimina el vínculo entre el objeto y la imagen, pero no el objeto en sí.

Pulsa Escape o haz clic en el botón "Borrar selección" para borrar la selección y salir del modo de dibujo.

Las regiones también se pueden utilizar con el teclado: pulsa Tab para moverte entre ellas y Enter o Espacio para seleccionar una en el modo de edición, o para abrir el objeto vinculado en la vista a pantalla completa.
