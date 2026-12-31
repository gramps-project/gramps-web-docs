---
title: Editar el árbol genealógico
description: Cómo añadir padres, hijos, parejas y hermanos directamente en el gráfico del árbol genealógico de Gramps Web.
---

Los [gráficos del árbol genealógico](../tree/) ofrecen una forma rápida de crear y ampliar la estructura de tu árbol genealógico sin salir del gráfico.

:::note
La edición del árbol está disponible en las pestañas Árbol de antepasados, Árbol de descendientes, Gráfico de reloj de arena y Gráfico de relaciones. No está disponible en el Gráfico de abanico ni en Duraciones de vida. Solo los usuarios con el rol de Editor o superior pueden utilizarla.
:::

## Entrar y salir del modo de edición

Los usuarios con permisos de edición ven un botón flotante con un lápiz (abajo a la derecha) en las páginas de gráficos compatibles. Haz clic en él para entrar en el modo de edición o pulsa el atajo de [teclado](../shortcuts/) `e`. La barra de la aplicación mostrará un indicador del modo de edición.

Cada cambio (añadir o vincular a una persona) se guarda inmediatamente en la base de datos al confirmarlo en el diálogo. Para salir del modo de edición, haz clic en el botón de cierre de la barra de la aplicación o cambia a otra pestaña de gráficos.

:::note
Cambiar de pestaña de gráficos cierra automáticamente el modo de edición.
:::

## Añadir un miembro de la familia

En el modo de edición, cada tarjeta de persona del gráfico muestra un pequeño botón **+**. Al hacer clic en él, se abre el diálogo **Añadir miembro de la familia** para esa persona, con uno o dos iconos para cada relación disponible:

- **Padre** – solo se muestra si la persona aún no tiene padre en su familia parental principal
- **Madre** – solo se muestra si la persona aún no tiene madre en su familia parental principal
- **Hijo**
- **Cónyuge**

Cada relación ofrece dos opciones una al lado de la otra:

- **Icono de enlace** – conecta a una persona existente que ya está en la base de datos
- **Icono +** – crea una persona completamente nueva

## Vincular a una persona existente

Elige el icono de enlace y busca a la persona por su nombre. Selecciónala en los resultados para crear el vínculo familiar.

Para un **hijo**, también puedes establecer el tipo de relación con el padre y la madre (Biológico, Adoptado, Hijastro, etc.).

Para un **cónyuge**, puedes establecer el tipo de relación familiar (Casados, Unión civil, Desconocido, etc.).

## Crear una persona nueva

Elige el icono + para abrir un formulario de creación mínimo. Los campos disponibles son:

- **Nombre** (nombre y apellidos)
- **Género** (Desconocido, Hombre, Mujer, Otro)
- **Fecha y lugar de nacimiento**
- **Fecha y lugar de defunción**

La nueva persona se guarda y se vincula inmediatamente a la persona seleccionada en el gráfico.

## Limitaciones

La vista de edición del árbol está diseñada para crear rápidamente el esqueleto de un árbol genealógico. Utiliza la página de detalles de la persona para cualquier aspecto que vaya más allá de lo básico: citas, notas, archivos multimedia, atributos, nombres alternativos, detalles de eventos existentes, varias familias parentales (aquí solo se puede acceder a la familia principal) y gestión de múltiples cónyuges.

Usa **Detalles de la persona** (el icono de tarjeta de cuenta de la barra de herramientas) para ir directamente a la vista de edición completa de la persona que está actualmente centrada.
