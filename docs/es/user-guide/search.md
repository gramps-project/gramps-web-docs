---
title: Búsqueda
description: Cómo encontrar personas, lugares, fuentes y otros registros con la búsqueda de texto completo de Gramps Web, y la sintaxis de búsqueda.
---

Puedes acceder a la página de búsqueda haciendo clic en el icono de la lupa en la barra superior de la aplicación o pulsando el `s` [atajo de teclado](../shortcuts/).

## Búsqueda de texto completo

Escribe una consulta en el campo de búsqueda. Los resultados aparecen mientras escribes, a partir del segundo carácter; pulsa Intro para buscar un solo carácter. Gramps Web busca en todos los tipos de objetos –personas, familias, eventos, lugares, fuentes, citas, repositorios, notas y multimedia– y devuelve los resultados coincidentes ordenados por relevancia. Para borrar la búsqueda, haz clic en el botón de borrar del campo o pulsa Escape.

Cada resultado muestra el tipo de objeto, su nombre y algunos detalles, como el nacimiento y la defunción de una persona, el matrimonio de una familia, el autor de una fuente o la primera línea de una nota. Haz clic en cualquier resultado para abrir la página de detalles correspondiente.

## Sintaxis de búsqueda

- **Todas las palabras deben coincidir.** `Müller Berlin` encuentra objetos que contienen ambas palabras.
- **`or`** encuentra objetos que contienen cualquiera de las dos palabras, por ejemplo, `Meyer or Maier`. También puedes escribir `and` entre las palabras, pero no cambia el resultado.
- `or` se aplica a las palabras que tiene directamente a su lado: `Meyer or Maier Berlin` significa "(Meyer or Maier) and Berlin". No se admiten paréntesis.
- **Las comillas** buscan una frase, es decir, palabras en este orden: `"Johann Georg"`.
- **Comodín:** un `*` al final coincide con cualquier terminación; por ejemplo, `Mey*` coincide con "Meyer", "Meyers", "Meyerhofer", etc. También funciona con frases: `"Johann Georg"*`.
- **La última palabra se completa.** Si la consulta termina en una letra o un dígito, se busca como si terminara en `*`, de modo que `Anna Smi` ya encuentra "Anna Smith". Para buscar exactamente la última palabra, termina la consulta con un espacio o pon la palabra entre comillas. Lo mismo se aplica a los cuadros de búsqueda de los selectores de objetos y al [mapa](../map/#search).
- `or` y `and` se reconocen en cualquier combinación de mayúsculas y minúsculas. Para buscar una de estas palabras como tal, ponla entre comillas.
- No se pueden excluir palabras; no existe "not".

## Qué encuentra la búsqueda

- No es necesario que coincidan los acentos: "Müller" también encuentra "Muller", y "muller" encuentra "Müller".
- Las familias y los eventos también se encuentran por los nombres de sus personas; por ejemplo, "Müller" encuentra las familias y los eventos de todas las personas llamadas Müller. Estos resultados aparecen después de las coincidencias directas.
- Los tipos estándar se encuentran por sus nombres en el idioma de tu interfaz; por ejemplo, "Taufe" encuentra bautismos en la interfaz en alemán.
- Los guiones bajos separan palabras, por lo que "microfilm" encuentra un archivo multimedia llamado `scanned_microfilm.png`.
- Los usuarios que no pueden ver registros privados no encuentran objetos mediante información privada, como una familia a través del nombre de un miembro privado.

## Filtrar por tipo de objeto

Debajo del campo de búsqueda, los botones de alternancia de cada tipo de objeto (Personas, Familias, Eventos, Lugares, …) te permiten limitar los resultados a uno o varios tipos específicos. De forma predeterminada, se buscan todos los tipos. Al activar uno o varios botones de alternancia, los resultados se limitan únicamente a esos tipos.
