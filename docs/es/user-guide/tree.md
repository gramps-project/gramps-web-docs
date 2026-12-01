---
title: Árbol genealógico
description: 'Cómo ver y navegar por los gráficos interactivos del árbol genealógico de Gramps Web: árbol de antepasados, árbol de descendientes, gráfico de reloj de arena, gráfico de relaciones y gráfico radial.'
---

La página Árbol genealógico está disponible en la barra lateral y muestra gráficos interactivos centrados en una persona seleccionada. Hay cinco tipos de gráficos disponibles mediante pestañas en la parte superior de la página.

## Seleccionar la persona inicial

Todos los gráficos comienzan con la persona seleccionada actualmente en el árbol (que se muestra en la barra de herramientas). La persona actualmente centrada aparece resaltada con una sombra. Usa el botón **Persona de inicio** para volver a tu persona de inicio, o el botón **Atrás** para regresar a la persona vista anteriormente. Al hacer clic en la tarjeta de una persona en cualquier gráfico, el gráfico se vuelve a centrar en esa persona.

Si no se ha establecido ninguna persona de inicio, la página ofrece un botón **Establecer persona de inicio** para buscar y seleccionar una directamente. Si el árbol todavía no contiene ninguna persona, los usuarios con el rol de Editor o superior verán en su lugar un botón **Nueva persona**: la primera persona creada en un árbol vacío se convierte automáticamente en tu persona de inicio, por lo que el gráfico se muestra de inmediato.

## Tipos de gráficos

### Árbol de antepasados

Un gráfico genealógico que muestra los antepasados de la persona seleccionada. Los padres aparecen a la izquierda (o a la derecha, según el diseño), los abuelos más alejados, y así sucesivamente.

### Árbol de descendientes

Muestra los descendientes de la persona seleccionada: hijos, nietos y así sucesivamente.

### Gráfico de reloj de arena

Combina los antepasados encima y los descendientes debajo de la persona seleccionada en una sola vista.

### Gráfico de relaciones

Muestra el camino de relación entre dos personas. La persona seleccionada es uno de los extremos; haz clic en cualquier otra persona del gráfico para establecer el segundo extremo y mostrar el camino de relación más corto entre ambas.

Cada pareja está conectada mediante un pequeño nodo familiar entre ambas personas. Pasa el cursor sobre él, o haz clic o tócalo, para ver los detalles de la familia —como la fecha y el lugar del matrimonio y los hijos— sin salir del gráfico. El botón **Abrir** de la vista previa lleva a la página de la familia. El nodo de una pareja que no está casada tiene un contorno discontinuo.

:::note
La misma persona puede aparecer más de una vez en el gráfico, por ejemplo, cuando alguien se ha casado varias veces y aparece en varias unidades familiares a lo largo del camino. Esto es intencionado, no un error.
:::

### Gráfico radial

Un gráfico genealógico circular. Los antepasados se extienden hacia fuera desde la persona seleccionada en el centro.

El botón **Color** de la barra de herramientas colorea los segmentos según una propiedad de cada persona: el número de eventos o notas, el año de nacimiento, el año de fallecimiento, la edad, el apellido, la religión o la frecuencia del antepasado (la frecuencia con la que una persona aparece en el gráfico). La coloración por apellido utiliza el apellido del nombre de nacimiento de la persona o el del nombre principal si no hay nombre de nacimiento. Para eliminar la coloración, borra la etiqueta que muestra el color elegido.

## Desplazarse hasta los familiares y expandir ramas

En el Árbol de antepasados y el Gráfico radial, la persona seleccionada tiene un botón con una flecha que abre un menú con sus hijos. En el Árbol de descendientes, abre un menú con sus padres. Al elegir una persona del menú, el gráfico se centra en ella.

En el Árbol de antepasados, el Árbol de descendientes y el Gráfico de reloj de arena, las personas situadas en el borde del gráfico cuyos padres o hijos no se muestran tienen una flecha en el lado donde continúa su rama. Al hacer clic en ella, se añade una generación más a esa rama, mientras la persona seleccionada permanece igual. De este modo, por ejemplo, puedes ver a todos los abuelos y después seguir solo una línea una generación más atrás. Las ramas expandidas se restablecen cuando seleccionas otra persona o cambias a un gráfico diferente.

## Controles de navegación

Todos los tipos de gráficos comparten una barra de herramientas con los siguientes botones:

- **Persona de inicio** – volver a tu persona de inicio
- **Atrás** – volver a la persona centrada anteriormente
- **Detalles de la persona** – abrir la página completa del perfil de la persona actualmente centrada
- **Preferencias** – abrir un diálogo para ajustar las opciones de visualización específicas del gráfico (consulta más abajo)

Todos los gráficos admiten **desplazamiento** (hacer clic y arrastrar) y **zoom** (rueda de desplazamiento o pellizcar).

## Preferencias del gráfico

El diálogo **Preferencias** (icono de engranaje en la barra de herramientas) te permite ajustar las siguientes opciones, según el tipo de gráfico:

- **Máximo de generaciones de antepasados** – cuántas generaciones de antepasados se deben mostrar
- **Máximo de generaciones de descendientes** – cuántas generaciones de descendientes se deben mostrar
- **Máximo grado de separación** – para el Gráfico de relaciones, la longitud máxima del camino que se debe buscar. Los valores altos pueden hacer que el gráfico tarde en cargarse en árboles grandes.
- **Máximo número de imágenes mostradas** – limita las fotos de perfil que se muestran en el gráfico para mejorar el rendimiento
- **Formato de visualización de nombres** – controla cómo se muestran los nombres en las tarjetas de las personas

Haz clic en **Restablecer** para restaurar los valores predeterminados, o en **Cerrar** para aplicar los cambios.

La configuración de las preferencias del gráfico se almacena en el almacenamiento local del navegador, por lo que se conserva entre sesiones en el mismo dispositivo.

## Tipo de gráfico predeterminado

El tipo de gráfico que se muestra cuando abres por primera vez la página Árbol genealógico se puede configurar en [Configuración del usuario](../settings/). El valor predeterminado que elijas se aplica en todos tus dispositivos.

## Editar el árbol

Los usuarios con el rol de Editor o superior pueden añadir y vincular personas directamente desde el Árbol de antepasados. Consulta [Editar el árbol genealógico](../tree-edit/) para obtener más información.
