---
title: Historial de revisiones
description: Cómo ver el historial de todos los cambios en tu árbol genealógico en Gramps Web y deshacerlos.
---

La vista del historial de revisiones muestra todas las ediciones que se han realizado en el árbol genealógico.

La vista de lista muestra las ediciones agrupadas por «transacciones». Una transacción es un grupo de una o más adiciones, eliminaciones o cambios en objetos de Gramps. Por ejemplo, al añadir una nueva familia con dos personas existentes como padre y madre, se genera una transacción con un objeto de familia añadido y dos objetos de persona modificados (porque contienen el vínculo al nuevo objeto de familia).

Al hacer clic en una transacción, se abre la vista de detalles de la transacción. Esta contiene la lista de adiciones, eliminaciones y actualizaciones individuales por objeto de Gramps.

Al seleccionar un cambio individual, se abre una vista de la representación JSON sin procesar del objeto de Gramps, con las adiciones y eliminaciones resaltadas en verde y rojo, respectivamente. Un botón situado encima de la diferencia te lleva directamente a la propia página del objeto.

## Revisiones de un solo objeto

Para ver el historial de una persona, familia, evento u otro objeto concreto, abre su página y cambia a la pestaña **Revisiones**. Esta muestra todos los cambios realizados en ese objeto, comenzando por los más recientes, junto con el tipo de cambio (añadido, actualizado o eliminado), el usuario que lo realizó y cuándo. Al hacer clic en una entrada, se abre la transacción a la que pertenece, donde puedes inspeccionar la diferencia o deshacerla.

Haz clic en **Mostrar más** para cargar entradas más antiguas; en el caso de objetos con un historial muy extenso, solo se muestran las revisiones más recientes. Para los objetos cuyo último cambio se realizó antes de que se registrara el historial de revisiones, la pestaña solo muestra la fecha y hora del último cambio.

:::note
La pestaña Revisiones es visible para los miembros y niveles superiores, y requiere la versión 3.22 o posterior de Gramps Web API.
:::

## Deshacer una revisión

En la página de detalles de la transacción, un botón **Deshacer** permite revertir esa transacción. Al hacer clic, se comprueba si el deshacer puede realizarse correctamente.

**Deshacer sin conflictos**: si ninguno de los objetos afectados por la transacción se ha modificado desde entonces, el deshacer puede realizarse sin riesgos. Se muestra un cuadro de diálogo de confirmación y, al hacer clic en **Deshacer**, se revierte la transacción.

**Se requiere forzar**: si uno o más objetos afectados han sido modificados por una transacción posterior, no es posible realizar un deshacer sin conflictos. El cuadro de diálogo advierte que forzar el deshacer puede provocar incoherencias en los datos, ya que los cambios posteriores que dependen de los objetos en cuestión se conservarán tal cual, aunque los objetos subyacentes se estén revirtiendo. Entonces puedes cancelar o hacer clic en **Forzar deshacer** para continuar de todos modos.

En ambos casos, el deshacer se ejecuta como una tarea en segundo plano y se muestra un indicador de progreso.
