---
title: Cómo organiza los datos Gramps
description: Cómo Gramps y Gramps Web organizan un árbol genealógico como personas, familias, eventos, lugares y fuentes vinculados, y cómo introducir fechas.
---

Gramps Web almacena un árbol genealógico no como un gráfico, sino como objetos independientes: personas, familias, eventos, lugares, fuentes, etc., vinculados entre sí. Cuando sabes cómo encajan estos objetos, introducir datos resulta predecible: cualquier elemento al que quieras vincular algo tiene que existir primero.

Gramps Web utiliza el mismo modelo de datos que Gramps Desktop, por lo que todo lo que aparece en esta página se aplica a ambos.

## Los componentes básicos

| Objeto | Qué representa | Ejemplos |
|---|---|---|
| Persona | Un individuo | Tú, tu abuela |
| Familia | Una pareja, sus hijos o ambas cosas | Tus padres y sus hijos |
| Evento | Algo que ocurrió, con una fecha y un lugar | Nacimiento, matrimonio, censo, emigración |
| Lugar | Una ubicación geográfica | Un pueblo, una parroquia, un país |
| Fuente | Un documento o una colección de información | Un registro parroquial, un censo, un libro |
| Cita | Una referencia específica dentro de una fuente | Página 12, entrada 3 del registro parroquial |
| Repositorio | Dónde se conserva una fuente | Un archivo, una biblioteca, un sitio web |
| Nota | Texto libre | Una transcripción, observaciones de investigación |
| Objeto multimedia | Un archivo | Una foto, un certificado escaneado |

Cada tipo de objeto tiene su propia lista en Gramps Web; consulta [Listas](../lists/).

## Personas y familias

Los padres y los hijos no están vinculados directamente entre sí, sino a través de una **familia**. Una familia puede tener hasta dos parejas y cualquier número de hijos:

- Tus padres y tú están vinculados a través de la familia en la que eres hijo.
- Tus hermanos son los otros hijos de esa misma familia.
- Tú y tu cónyuge formáis otra familia, en la que sois pareja, junto con vuestros hijos.

Una persona puede ser hijo en una familia y pareja en varias. Cada hijo tiene una relación con cada uno de sus padres, como nacimiento, adopción o hijastro, y cada familia tiene un tipo de relación, como matrimonio o unión civil.

Por eso, «añadir padres» a una persona significa añadir a la persona como hijo de una familia, algo que el [gráfico del árbol](../tree-edit/) hace por ti en un solo paso.

## Eventos

Un nacimiento, una muerte o un matrimonio no es un campo de una persona, sino un **evento** independiente, con un tipo, una fecha, un lugar y una descripción. Las personas están vinculadas a un evento mediante un **rol**: la persona cuyo nacimiento se registra tiene el rol «Principal», mientras que otra persona podría estar vinculada al mismo evento como testigo.

Los eventos que conciernen a una pareja, como un matrimonio, pertenecen a la familia y no a ninguno de los miembros de la pareja. Un evento también puede compartirse entre varias personas —por ejemplo, un registro censal que enumera a todo un hogar— en lugar de introducirse una vez por persona.

Esto afecta a la edición. El evento en sí —su tipo, fecha, lugar y descripción— es el mismo para todas las personas vinculadas a él, por lo que editar un evento compartido desde la página de una persona lo cambia para todas ellas. Por eso, el diálogo de edición muestra primero a los demás participantes, y los campos solo se pueden editar después de seleccionar **Editar para todos**. Lo que pertenece al vínculo de una persona con el evento —el rol, las citas, las notas y los atributos que solo se aplican a esa persona— se edita en la página del evento, en la pestaña **Participantes** durante el modo de edición. Allí también puedes añadir y eliminar participantes. Por ejemplo, el rol de un padrino y la nota «firmó con una marca» pertenecen al vínculo del padrino con el bautismo, no al bautismo en sí.

Lo mismo se aplica a otras partes de un registro. Los nombres, atributos, direcciones, el vínculo entre un hijo y su familia y el vínculo con un objeto multimedia pueden tener sus propias citas y notas; por ejemplo, una cita para un nombre que solo aparece en una fuente. Añádelas en el diálogo de edición de la fila; para un vínculo multimedia, utiliza el lápiz de su tarjeta en la galería.

## Objetos compartidos: lugares y fuentes

Los lugares, las fuentes, las citas, los repositorios, las notas y los objetos multimedia existen por sí mismos, y cualquier número de otros objetos puede hacer referencia al mismo objeto. Esto tiene algunas consecuencias:

- **Créalo una vez y selecciónalo muchas veces.** El pueblo donde nacieron diez de tus antepasados es un solo lugar, seleccionado en diez eventos de nacimiento. Si corriges su nombre o sus coordenadas, la corrección se aplica en todas partes.
- **Créalo antes de seleccionarlo.** Los formularios de Gramps Web seleccionan lugares y fuentes que ya existen. Crea primero un lugar o una fuente nuevos mediante el botón **+** (Añadir) de la barra superior de la aplicación.
- **Los lugares están anidados.** Un lugar puede estar contenido por otro más grande —un pueblo por un condado, el condado por un país—, por lo que no tienes que repetir toda la jerarquía para cada pueblo.
- **Las fuentes y las citas son independientes.** Una fuente es el registro parroquial completo; una cita es la entrada específica que respalda un hecho, con su página, fecha y tu grado de confianza en ella. Muchas citas pueden apuntar a la misma fuente.

Si has creado accidentalmente dos veces el mismo lugar o fuente, puedes [fusionar los duplicados](../lists/#merge).

## Editar la página de un objeto

En la página de una fuente, un repositorio o un objeto multimedia, haz clic en el título en el modo de edición para cambiarlo (en el caso de un objeto multimedia, cambia su descripción). Pulsa Intro, haz clic en ✓ o haz clic en otro lugar para guardar; pulsa Escape o haz clic en ✕ para cancelar.

La mayoría de las listas de la página de un objeto conservan el orden que les das; por ejemplo, los eventos, nombres, atributos, direcciones, citas o hijos de una familia. En el modo de edición, selecciona una fila y muévela con los botones de subir y bajar, o arrástrala hasta su nueva posición: con el ratón, pulsa la fila y muévela; en una pantalla táctil, mantén pulsada la fila hasta levantarla. Pulsa Escape mientras la arrastras para cancelar. Los elementos multimedia de la galería se pueden reordenar del mismo modo; consulta [Imágenes de perfil](../media/#profile-pictures).

## La persona de inicio

La persona de inicio es la persona desde la que comienzan los gráficos del árbol genealógico y el punto de partida predeterminado para los informes. Consulta [Primer inicio de sesión](../first-login/) para saber cómo establecerla.

:::note[Distinta de Gramps Desktop]
En Gramps Desktop, la persona de inicio se almacena en la base de datos del árbol genealógico, por lo que es la misma para todos los que abren esa base de datos. Gramps Web no la utiliza. En su lugar, la persona de inicio se almacena en tu navegador, por separado para cada árbol: no se comparte con otros usuarios ni te sigue a otro navegador o dispositivo. Después de importar un árbol desde Gramps Desktop, o cuando utilizas Gramps Web en otro dispositivo, tienes que establecerla de nuevo.
:::

## Un orden recomendado

Cuando introduces manualmente una familia nueva, este orden evita saltar de un formulario a otro:

1. **Lugares y fuentes.** Crea los lugares que necesites y, si registras fuentes, la fuente con la que estás trabajando.
2. **Personas.** Añade las personas con sus fechas y lugares de nacimiento y defunción. Esto es más rápido en el modo de edición del gráfico del árbol genealógico, que crea las familias por ti; consulta [Iniciar un árbol nuevo](../start-tree/) y [Editar el árbol genealógico](../tree-edit/).
3. **Más eventos.** Abre una familia (por ejemplo, desde la pestaña Relaciones de una persona) para añadir el matrimonio, y la página de una persona para añadir otros eventos.
4. **Citas.** En la pestaña Citas de fuentes de la persona, el evento u otro objeto al que respalda una fuente, añade una cita nueva, selecciona la fuente e introduce la página.
5. **Notas y elementos multimedia.** Adjunta transcripciones, fotos y escaneos; consulta [Añadir archivos multimedia](../media/).

## Introducir fechas

Una fecha se introduce mediante campos independientes para el año, el mes y el día, que también se pueden rellenar usando un selector de fechas. Omite las partes que no conozcas: un año por sí solo es una fecha válida.
En lugar de adivinar un día exacto, describe lo que realmente sabes seleccionando el tipo de fecha mediante los indicadores situados sobre los campos. Una indicación debajo de los indicadores explica el tipo seleccionado:

| Lo que sabes | Tipo | Ejemplo |
|---|---|---|
| La fecha exacta o parte de ella | Normal | 12 de marzo de 1850 o simplemente 1850 |
| Una fecha aproximada | Aproximada | aproximadamente 1850 |
| Un límite | Antes, Después | antes de 1900 |
| La fecha se encuentra en algún momento dentro de un periodo | Intervalo | entre 1850 y 1855 (campos «Más antiguo» y «Más reciente») |
| Algo duró durante un periodo | Duración | de 1850 a 1855 |

En una Duración, cualquiera de las dos fechas («Desde» y «Hasta») puede dejarse vacía, por lo que «desde 1850» o «hasta 1855» es una Duración con una sola fecha.

Los campos **Calidad** y **Calendario** se encuentran en **Más opciones**, que se abre automáticamente cuando una fecha utiliza cualquiera de ellos. La calidad registra cómo llegaste a una fecha: «Estimada» para una conjetura fundamentada, «Calculada» para una fecha derivada de otra información, como un año de nacimiento calculado a partir de la edad al morir.

:::caution[Las fechas aproximadas y estimadas abarcan 50 años en cada dirección]
Cuando Gramps compara fechas, trata una fecha del tipo «aproximada» —y cualquier fecha con la calidad «Estimada»— como un intervalo que va desde 50 años antes hasta 50 años después de la fecha indicada. Por ejemplo, al filtrar la lista de Personas para buscar personas nacidas entre 1840 y 1860, también se encuentra una persona nacida «aproximadamente en 1880», porque se considera que esa fecha abarca desde 1830 hasta 1930. Del mismo modo, se considera que «antes» y «después» abarcan hasta 50 años antes o después de la fecha.

Esto puede producir resultados sorprendentes, así que utiliza «aproximada» y «Estimada» solo cuando no puedas precisar más la fecha. Si conoces un periodo más corto, un Intervalo como «entre 1878 y 1882» es más preciso.
:::

El calendario te permite introducir una fecha en el calendario utilizado en el registro original, como el calendario juliano, en lugar de convertirla tú mismo.
