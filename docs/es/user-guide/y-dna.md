---
title: Uso de Gramps Web para el análisis de Y-DNA
description: Cómo Gramps Web determina el haplogrupo de Y-DNA de una persona a partir de datos SNP sin procesar y muestra su línea paterna en el árbol del cromosoma Y.
---

:::note[Nota]
Esta función requiere la versión 3.3.0 o posterior de la API de Gramps Web y la versión 25.9.0 o posterior del frontend de Gramps Web.
:::

La vista de Y-DNA en Gramps Web puede utilizar datos sin procesar de polimorfismos de nucleótido único (SNP) del cromosoma Y para determinar el haplogrupo de Y-DNA más probable de una persona y mostrar los antepasados derivados en el árbol del cromosoma Y humano junto con estimaciones temporales.

## Cómo obtener y almacenar los datos SNP de Y-DNA

Para obtener los datos SNP de Y-DNA, necesitas realizar una prueba de Y-DNA a través de un servicio de pruebas genéticas. El resultado se representa como un conjunto de mutaciones (SNP), cada una identificada por una cadena (por ejemplo, `R-BY44535`) y un signo `+` o `-` que indica si la mutación está presente o ausente. Gramps Web espera que la cadena de todos los SNP analizados, con el formato `SNP1+, SNP2-, SNP3+,...`, se almacene en un atributo de persona de tipo personalizado `Y-DNA` (distingue entre mayúsculas y minúsculas). Puedes crear manualmente este atributo en Gramps Web o Gramps Desktop, o ir a la vista de Y-DNA en Gramps Web, hacer clic en el botón azul "Añadir", seleccionar la persona a la que quieres añadir los datos y pegar la cadena de SNP. En cualquier caso, los datos se almacenarán como un atributo de persona en tu base de datos de Gramps.

[Consulta más abajo](#instructions-for-obtaining-snp-data-from-testing-services) las instrucciones sobre cómo obtener los datos SNP de varios servicios de pruebas.

## Cómo funciona

Una vez que una persona tiene un atributo `Y-DNA` que contiene los datos SNP, Gramps Web utilizará la biblioteca de Python de código abierto [yclade](https://github.com/DavidMStraub/yclade) para determinar la posición más probable de la persona en el árbol del cromosoma Y humano. El árbol ha sido creado por el proyecto [YFull](https://www.yfull.com/) a partir de decenas de miles de pruebas de Y-DNA. Ten en cuenta que Gramps Web utiliza una copia local del árbol de YFull, por lo que no se envían datos a terceros.

El árbol se recorre desde la raíz hasta las hojas y, en cada nodo, los SNP asociados a ese nodo se comparan con los SNP de la persona que han dado positivo y negativo, y se sigue la rama correspondiente.

El resultado final es una sucesión de clados desde la raíz del árbol (el ["Adán" cromosómico Y](https://en.wikipedia.org/wiki/Y-chromosomal_Adam)) hasta el clado más derivado que es compatible con los datos SNP de la persona. Cada clado tiene una antigüedad estimada basada en las edades de las muestras de la base de datos de YFull que pertenecen a ese clado.

Como los cromosomas Y se heredan de padre a hijo, esta sucesión corresponde a un fragmento de la ascendencia patrilineal de la persona.

## Cómo interpretar los resultados

La información más importante es el haplogrupo más probable de la persona, que se muestra en la parte superior de la página. El nombre enlaza con la página correspondiente del sitio web de [YFull](https://www.yfull.com/), que contiene más información, como el país de origen de las muestras analizadas que pertenecen a ese haplogrupo.

En el árbol de antepasados patrilineales que se muestra en Gramps Web, el cuadro situado directamente encima de la persona analizada corresponde al antepasado común más reciente (MRCA) de todas las muestras analizadas que pertenecen al haplogrupo de la persona. La fecha que se muestra para este antepasado es su fecha de nacimiento aproximada estimada. El antepasado situado encima de él es aquel en el que apareció por primera vez la mutación que define este haplogrupo.

Debido a la lenta tasa de mutación de los cromosomas Y, el MRCA puede encontrarse muchos cientos de años en el pasado. En el caso de haplogrupos poco frecuentes (es decir, haplogrupos de los que se han analizado pocas personas hasta ahora), incluso puede remontarse a miles de años.

Entre el MRCA y la persona analizada, el gráfico muestra la línea paterna hasta donde está documentada en tu árbol: el padre, su padre y así sucesivamente, empezando por el más antiguo. La línea de puntos situada encima del antepasado documentado más antiguo representa las generaciones que no están documentadas, con una estimación de su número. Solo se siguen los padres biológicos: la línea se detiene en un padre adoptivo o padrastro, ya que no transmitieron el cromosoma Y. Haz clic en una persona de la línea para abrir su página.

El icono de cada cuadro de clado abre ese clado en el sitio web de YFull.

## Datos privados de Y-DNA

Los diálogos para añadir y editar datos de Y-DNA tienen un interruptor **Privado**. Los datos privados de Y-DNA están ocultos para los usuarios que no pueden ver registros privados. Consulta [Registros privados](../privacy/).


## Instrucciones para obtener datos SNP de servicios de pruebas

### [YSEQ](https://www.yseq.net/)

Una vez que hayas iniciado sesión en "Mi cuenta", ve a "Mis resultados / Ver mis alelos" y desplázate hasta la parte inferior de la página. El campo de texto " Lista de alelos compacta" se ha añadido específicamente para Gramps Web y tiene exactamente el formato adecuado para pegarlo en el atributo `Y-DNA`.
