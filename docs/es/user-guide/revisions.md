---
title: Historial de revisiones
description: Cómo ver el historial de todos los cambios realizados en tu árbol genealógico en Gramps Web y deshacerlos.
---

La vista del historial de revisiones muestra todas las ediciones que se han realizado en el árbol genealógico.

La vista de lista muestra las ediciones agrupadas por «transacciones». Una transacción es un grupo de una o más adiciones, eliminaciones o cambios en objetos de Gramps. Por ejemplo, añadir una nueva familia con dos personas existentes como padre y madre genera una transacción con un objeto de familia añadido y dos objetos de persona modificados (porque contienen el enlace al nuevo objeto de familia).

La lista se puede filtrar por fecha y por usuario. El filtro de usuario solo aparece cuando al menos dos usuarios han realizado cambios y requiere Gramps Web API 3.27 o posterior.

Al hacer clic en una transacción, se abre la vista de detalles de la transacción. Esta contiene la lista de adiciones, eliminaciones y actualizaciones individuales por objeto de Gramps.

Al seleccionar un cambio individual, se muestran los campos modificados. **JSON** debajo de ellos muestra la representación JSON sin procesar del objeto, con las adiciones y eliminaciones resaltadas en verde y rojo. Un botón situado encima de los cambios te lleva directamente a la página del propio objeto.

## Revisiones de un solo objeto

Para ver el historial de una persona, familia, evento u otro objeto en particular, abre su página y cambia a la pestaña **Revisiones**. Esta muestra todos los cambios realizados en ese objeto, empezando por los más recientes, junto con el tipo de cambio (añadido, actualizado o eliminado), el usuario que lo realizó y cuándo. Al hacer clic en una entrada, se abre la transacción a la que pertenece, donde puedes inspeccionar la diferencia o deshacerla.

Haz clic en **Mostrar más** para cargar entradas más antiguas; en el caso de objetos con un historial muy extenso, solo se muestran las revisiones más recientes. En el caso de objetos cuyo último cambio se realizó antes de que se registrara el historial de revisiones, la pestaña solo muestra la fecha del último cambio.

:::note
La pestaña Revisiones es visible para los miembros y niveles superiores, y requiere Gramps Web API versión 3.22 o posterior.
:::

## Deshacer una revisión

En la página de detalles de la transacción, un botón **Deshacer** te permite revertir esa transacción. Al hacer clic, se comprueba si la acción se puede deshacer correctamente.

**Deshacer sin conflictos**: si ninguno de los objetos afectados por la transacción se ha modificado desde entonces, la acción se puede deshacer sin riesgo. Se muestra un diálogo de confirmación y, al hacer clic en **Deshacer**, se revierte la transacción.

**Se requiere forzar**: si uno o más objetos afectados han sido modificados por una transacción posterior, no es posible deshacer la transacción sin conflictos. El diálogo advierte que forzar la acción puede provocar incoherencias en los datos, ya que los cambios posteriores que dependen de los objetos en cuestión se conservarán tal cual, aunque los objetos subyacentes se reviertan. A continuación, puedes cancelar o hacer clic en **Forzar deshacer** para continuar de todos modos.

En ambos casos, la acción de deshacer se ejecuta como una tarea en segundo plano y se muestra un indicador de progreso.
