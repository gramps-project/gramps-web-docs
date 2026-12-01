---
title: Registros privados
description: 'Cómo funcionan los registros privados en Gramps Web: quién puede verlos, cómo marcar registros como privados y qué debes tener en cuenta.'
---

Cualquier registro del árbol puede marcarse como privado. Junto con los [roles de usuario](../../install_setup/users/#user-roles), esto determina quién ve qué.

## Quién puede ver qué

Gramps Web nunca está abierto al público: solo los usuarios con una cuenta pueden ver algo. «Público» en Gramps simplemente significa «no privado», es decir, visible para todos los usuarios que hayan iniciado sesión en el árbol.

| Rol | Registros públicos | Registros privados |
|---|---|---|
| Invitado | ver | – |
| Miembro | ver | ver |
| Colaborador | ver, añadir | ver, añadir |
| Editor, Propietario, Administrador | ver, añadir, editar, eliminar | ver, añadir, editar, eliminar |

Para los invitados, los registros privados no existen: se excluyen de las páginas, listas, resultados de búsqueda, gráficos, informes, exportaciones y respuestas del asistente de IA. Esto se aplica cuando el servidor lee la base de datos, no ocultando elementos en la aplicación, por lo que un invitado tampoco puede acceder a los datos privados de ninguna otra manera.

Las cuentas que aún no han sido aprobadas (después del [registro automático](../registration/)) no pueden iniciar sesión.

Por tanto, si no quieres que tus familiares u otras personas con una cuenta de invitado vean cierta información, márcala como privada. Si todos los usuarios de un árbol pueden verlo todo, asígnales el rol de miembro (o uno superior) y no será necesario marcar nada como privado.

## Las personas vivas no son privadas automáticamente

Nada se hace privado automáticamente, ni siquiera las personas que aún están vivas. Los datos de las personas vivas son visibles para los invitados hasta que los marques como privados. Esto también se aplica a los árboles importados.

Para hacer privadas en Gramps Web a las personas que probablemente estén vivas:

1. En la lista de personas, abre el [filtro avanzado](../lists/#advanced-filter) y añade la condición «Personas probablemente vivas» (deja la fecha vacía para usar la fecha de hoy). Aplica el filtro.
2. Haz clic en **Seleccionar**, marca la casilla de verificación del encabezado y elige **Seleccionar todo**.
3. Elige la acción **Privacidad** y marca los registros como privados.

«Probablemente vivas» se estima a partir de las fechas de la persona y sus familiares. Las personas sin fechas utilizables se consideran vivas. Comprueba el resultado y ten en cuenta que la estimación puede cambiar a medida que añades datos.

Marcar a una persona como privada oculta a la persona, pero no sus eventos, notas, elementos multimedia ni familias; consulta más abajo. Gramps Desktop tiene más herramientas para establecer de una vez la privacidad de muchos registros relacionados, que puedes usar con el [complemento Sync](../../administration/sync/).

Las personas que mueren posteriormente tampoco pasan a ser públicas automáticamente. Tú decides si quieres que lo sean; muchos investigadores prefieren mantener privada durante algún tiempo la información recopilada.

## Cómo interpretar los iconos de candado

Los usuarios que pueden ver datos privados ven un candado junto a los elementos privados. Hay dos tipos:

- **Candado relleno**: el propio registro es privado. En la página de una persona, por ejemplo, un candado relleno junto a un evento significa que el evento es privado, y junto a un hijo, que el hijo es privado.
- **Candado contorneado**: solo el *enlace* es privado, no el registro al que conduce. Por ejemplo, el enlace de una persona a un evento puede ser privado mientras el evento en sí es público. En ese caso, el evento se oculta en la página de esa persona, pero sigue siendo visible en otros lugares, como las páginas de otros participantes o la lista de eventos.

Si tanto el registro como su enlace son privados, se muestra el candado relleno.

La misma distinción se aplica a los hijos (el hijo o el enlace del hijo a la familia), las asociaciones, los enlaces a repositorios de una fuente y los elementos multimedia de una galería. Los nombres, atributos, direcciones y URL pertenecen a su registro y solo tienen el candado relleno.

## Cómo hacer algo privado

Necesitas permisos de edición para cambiar la privacidad.

- **Un registro completo**: abre su página, entra en el modo de edición y haz clic en el botón del candado de la barra de herramientas.
- **Parte de un registro**: un nombre alternativo, atributo, dirección, URL, asociación, enlace de un hijo o enlace a un repositorio: abre el diálogo de edición de ese elemento y activa el interruptor **Privado**. El nombre principal no tiene este interruptor, ya que, de lo contrario, la persona aparecería como «Privado».
- **Un evento desde la página de una persona o familia**: el diálogo de edición del evento tiene un interruptor de privacidad para el propio evento. Si el evento se comparte con otras personas, solo se puede editar después de **Editar para todos**, ya que es privado para todas ellas.
- **El enlace de una persona a un evento**: en la página del evento, abre la fila del participante en modo de edición. El interruptor de privacidad se aplica únicamente al enlace de ese participante, por lo que el evento seguirá siendo visible para los demás participantes.
- **Un objeto multimedia de una galería**: en el modo de edición, haz clic en el candado situado en la esquina del mosaico.
- **Muchos registros a la vez**: selecciónalos en una lista y usa la acción **Privacidad**; consulta [Listas](../lists/#tags-and-privacy).

Para comprobar qué registros de una lista son privados, activa la columna **Privacidad** en el selector de columnas de la lista.

## Aspectos que debes tener en cuenta

- Hacer privado un registro no hace privados los registros a los que enlaza. Si una persona es privada, sus eventos, las familias a las que pertenece y las notas adjuntas a ella siguen siendo visibles, a menos que también sean privadas. Usa el filtro avanzado o la columna **Privacidad** para comprobar los registros relacionados.
- Hacer privada una familia o un evento lo oculta, pero no oculta a las personas que forman parte de él.
- Las [coincidencias de ADN y los datos de ADN-Y](../dna-matches/#private-matches) tienen su propio interruptor **Privado** en sus diálogos.
- Las exportaciones y los archivos multimedia creados por un usuario que no puede ver datos privados no contienen registros ni archivos privados.
- La privacidad es una función de Gramps, por lo que los registros marcados como privados en Gramps Desktop también son privados en Gramps Web, y viceversa.
