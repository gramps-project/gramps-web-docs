---
title: Árbol genealógico
description: 'Cómo ver y navegar por los gráficos interactivos del árbol genealógico de Gramps Web: árbol de antepasados, árbol de descendientes, gráfico de reloj de arena, gráfico de relaciones, gráfico de abanico y duración de vidas.'
---

La página Árbol genealógico está disponible en la barra lateral y muestra gráficos interactivos centrados en una persona seleccionada. Hay seis tipos de gráficos disponibles mediante pestañas en la parte superior de la página.

## Seleccionar la persona inicial

Todos los gráficos comienzan con la persona seleccionada actualmente en el árbol (que se muestra en la barra de herramientas). La persona actualmente centrada aparece resaltada con una sombra. Usa el botón **Persona de inicio** para volver a tu persona de inicio, o el botón **Atrás** para volver a la persona que visualizaste anteriormente. Al hacer clic en la tarjeta de una persona en cualquier gráfico, el gráfico vuelve a centrarse en esa persona.

Si no has establecido ninguna persona de inicio, la página ofrece un botón **Establecer persona de inicio** para buscar y seleccionar una directamente. Si el árbol aún no contiene ninguna persona, los usuarios con el rol de Editor o superior verán en su lugar un botón **Nueva persona**; la primera persona creada en un árbol vacío se convierte automáticamente en tu persona de inicio, por lo que el gráfico se muestra de inmediato.

## Tipos de gráficos

### Árbol de antepasados

Un gráfico genealógico que muestra los antepasados de la persona seleccionada. Los padres aparecen a la izquierda (o a la derecha, según el diseño), los abuelos más alejados, y así sucesivamente.

### Árbol de descendientes

Muestra los descendientes de la persona seleccionada: hijos, nietos y demás.

### Gráfico de reloj de arena

Combina los antepasados encima de la persona seleccionada y los descendientes debajo de ella en una sola vista.

### Gráfico de relaciones

Muestra a la persona seleccionada con sus familiares en todas las direcciones, hasta el **Grado máximo de separación** establecido en las [preferencias](#chart-preferences).

Para ver qué relación tienen dos personas, elige la segunda persona con el botón **Conexión con otra persona** de la barra de herramientas. El gráfico solo muestra entonces a las personas que forman parte de las cadenas más cortas de vínculos familiares entre ambas, incluidos los vínculos por matrimonio. **Solo parientes consanguíneos** restringe los resultados a los vínculos por nacimiento, por lo que también se excluyen las relaciones adoptivas, de hermanastro o hermanastra y de acogida. En la página de una persona, la relación con tu persona de inicio es un enlace a este gráfico. Ambas funciones requieren Gramps Web API 3.27 o posterior.

Cada pareja está conectada mediante un pequeño nodo familiar entre ambos miembros. Pasa el cursor por encima, o haz clic o tócalo, para ver los detalles de la familia —como la fecha y el lugar del matrimonio y los hijos— sin salir del gráfico. El botón **Abrir** de la vista previa lleva a la página de la familia. El nodo de una pareja que no está casada tiene un contorno discontinuo.

:::note
La misma persona puede aparecer más de una vez en el gráfico; por ejemplo, cuando alguien se ha casado varias veces y aparece en varias unidades familiares. Esto es intencionado, no un error.
:::

### Gráfico de abanico

Un gráfico genealógico circular. Los antepasados se extienden radialmente hacia fuera desde la persona seleccionada en el centro.

Para ver también la pareja y los hijos de la persona, establece **Tipo de gráfico de abanico** en las [preferencias](#chart-preferences) como **Gráfico de abanico de 2 direcciones**. Si la persona tiene varias familias o más hijos de los que caben, una pestaña junto a la pareja o los hijos abre un menú para elegir entre ellos.

El botón **Color** de la barra de herramientas colorea los segmentos según una propiedad de cada persona: el número de eventos o notas, el año de nacimiento, el año de defunción, la edad, el apellido, la religión o la frecuencia de antepasados (la frecuencia con la que una persona aparece en el gráfico). La coloración por apellido usa el apellido del nombre de nacimiento de la persona o el del nombre principal si no tiene nombre de nacimiento. Para quitar la coloración, elimina el chip que muestra el color elegido.

### Duración de vidas

Muestra las vidas de la persona seleccionada, sus antepasados y sus hijos como barras en un eje temporal común, para que puedas ver quiénes estaban vivos al mismo tiempo.

- Una barra se desvanece cuando una fecha es incierta o falta, y `~` marca una edad calculada a partir de dicha fecha.
- Se considera que alguien nacido hace más de 100 años ha fallecido, aunque no se haya registrado ninguna defunción.
- La rueda de desplazamiento permite desplazarse por las personas. Para ampliar o reducir el eje temporal, mantén pulsada la tecla Ctrl (o Cmd) mientras te desplazas, o usa los botones de zoom.

## Moverse a familiares y expandir ramas

En el Árbol de antepasados y el Gráfico de abanico, la persona seleccionada tiene un botón con forma de chevrón que abre un menú con sus hijos. En el Árbol de descendientes, abre en su lugar un menú con sus padres. Al elegir una persona del menú, el gráfico se centra en ella.

En el Árbol de antepasados, el Árbol de descendientes y el Gráfico de reloj de arena, las personas situadas en el borde del gráfico cuyos padres o hijos no se muestran tienen un chevrón en el lado donde continúa su rama. Al hacer clic en él, se añade una generación más a esa rama, mientras la persona seleccionada permanece igual. De este modo, puedes ver, por ejemplo, a todos los abuelos y luego seguir solo una línea una generación más atrás. Las ramas expandidas se restablecen cuando seleccionas otra persona o cambias a otro gráfico.

## Controles de navegación

Todos los tipos de gráficos comparten una barra de herramientas con los siguientes botones:

- **Persona de inicio**: vuelve a tu persona de inicio
- **Atrás**: vuelve a la persona centrada anteriormente
- **Detalles de la persona**: abre la página de perfil completa de la persona actualmente centrada
- **Preferencias**: abre un diálogo para ajustar las opciones de visualización específicas del gráfico (consulta más abajo)

Todos los gráficos admiten **desplazamiento** (hacer clic y arrastrar) y, excepto [Duración de vidas](#lifespans), **zoom** con la rueda de desplazamiento o pellizcando.

## Preferencias del gráfico

El diálogo **Preferencias** (icono de engranaje en la barra de herramientas) te permite ajustar las siguientes opciones, según el tipo de gráfico:

- **Máximo de generaciones de antepasados**: cuántas generaciones de antepasados se muestran
- **Máximo de generaciones de descendientes**: cuántas generaciones de descendientes se muestran
- **Grado máximo de separación**: para el Gráfico de relaciones, cuántos vínculos familiares de distancia respecto a la persona seleccionada se muestran. Los valores altos pueden hacer que el gráfico tarde en cargarse en árboles grandes.
- **Número máximo de imágenes mostradas**: limita las fotos de perfil que se muestran en el gráfico para mejorar el rendimiento
- **Formato de visualización de nombres**: controla cómo se muestran los nombres en las tarjetas de las personas

Haz clic en **Restablecer** para restaurar los valores predeterminados o en **Cerrar** para aplicar los cambios.

La configuración de las preferencias del gráfico se almacena en el almacenamiento local del navegador, por lo que persiste entre sesiones en el mismo dispositivo.

## Tipo de gráfico predeterminado

El tipo de gráfico que se muestra cuando abres por primera vez la página Árbol genealógico se puede configurar en [Configuración de usuario](../settings/). El valor predeterminado que elijas se aplica en todos tus dispositivos.

## Editar el árbol

Los usuarios con el rol de Editor o superior pueden añadir y vincular personas directamente desde el Árbol de antepasados. Consulta [Editar el árbol genealógico](../tree-edit/) para obtener más información.
