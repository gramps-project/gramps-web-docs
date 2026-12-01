---
title: Trabajar con coincidencias de ADN
description: Cómo introducir, ver y editar datos de coincidencias de ADN autosómico en Gramps Web, y cómo comprobar las estimaciones de parentesco con respecto a tu árbol.
---

Las coincidencias de ADN son segmentos de ADN que coinciden entre dos personas, identificados por la presencia de marcadores, los llamados SNP (el acrónimo de polimorfismos de nucleótido único, pronunciado &ldquo;snips&rdquo;).

Para obtener estos datos, necesitas tener acceso a una prueba de ADN cargada en una base de datos de coincidencias que permita ver los datos de coincidencias de segmentos de ADN (por ejemplo, MyHeritage, Gedmatch o FamilytreeDNA). Gramps Web no realiza las coincidencias por sí mismo, ya que solo tiene acceso a los datos que cargas.

## Introducir datos de coincidencias de ADN

Para introducir datos de coincidencias de ADN, necesitas [permisos de edición](../../install_setup/users/) porque los datos se almacenan como una nota en la base de datos de Gramps. La vista de ADN, accesible desde el menú principal, ofrece una forma cómoda de introducir estos datos en el formato correcto.

Para introducir una coincidencia nueva, haz clic en el botón + situado en la esquina inferior derecha. En el diálogo que se abre, selecciona las dos personas. Ten en cuenta que la «Primera persona» y la «Segunda persona» se tratan de forma diferente: la coincidencia se almacena como una asociación de la primera persona con la segunda. Solo la primera persona se podrá seleccionar en la vista de coincidencias de ADN y en el navegador de cromosomas. Normalmente, la primera persona es aquella cuya prueba de ADN tienes disponible y la segunda persona es un familiar más lejano.

Si la segunda persona no está en la base de datos, primero debes crearla mediante el botón «Crear persona» situado en la esquina superior derecha de la interfaz de usuario. Una vez creada la persona, puedes volver a la vista de coincidencias de ADN y seleccionar la persona que acabas de crear.

A continuación, pega los datos sin procesar en el campo de texto. Los datos deben ser una tabla de coincidencias separada por comas o tabulaciones, que normalmente contenga el número del cromosoma, las posiciones inicial y final de la coincidencia, el número de SNP de la coincidencia y la longitud de la coincidencia en centimorgan (cM). También puedes arrastrar y soltar un archivo con los datos de coincidencias en el campo de texto.

Un ejemplo mínimo de una tabla de este tipo es:

```csv
Chromosome,Start Location,End Location,Centimorgans,SNPs
6,6358001,18115715,19.6,7424
7,150135758,154205894,10.9,2816
```

Si el formato es válido, debajo del campo de texto se muestra una vista previa en forma de tabla. 

Por último, haz clic en el botón «Guardar» para almacenar la coincidencia en la base de datos.

## Ver datos de coincidencias de ADN

La vista de coincidencias de ADN tiene un menú desplegable que permite seleccionar a cada persona de la base de datos que tenga una coincidencia de ADN asociada. Una vez seleccionada una persona, sus coincidencias aparecen en una tabla: el nombre de la coincidencia, su parentesco con la persona seleccionada, la longitud total del ADN compartido en centimorgan (cM), el número de segmentos compartidos y la longitud del mayor de estos segmentos.

Para las coincidencias que ya están ubicadas en el árbol, la columna de parentesco muestra el parentesco registrado en el árbol (determinado automáticamente a partir de la base de datos de Gramps). Para las coincidencias que no tienen parentesco con la persona seleccionada en el árbol, muestra el parentesco estimado a partir del ADN compartido, marcado con «≈».

Al hacer clic en una coincidencia, se abre su página, que contiene un resumen del ADN compartido, la [estimación del parentesco](#relationship-estimate), un gráfico del parentesco en el árbol y la lista de segmentos. Cada segmento muestra si corresponde al lado paterno o materno. El lado se puede introducir manualmente (proporcionando una `P` para el lado paterno o una `M` para el lado materno en una columna llamada `Side` en los datos sin procesar) o determinar automáticamente a partir del antepasado común más reciente. El botón de descarga situado junto a los segmentos los guarda como un archivo CSV en el formato que acepta el diálogo de coincidencias.

## Estimación del parentesco

El ADN compartido no demuestra un parentesco específico: la cantidad de ADN que comparten dos familiares varía mucho y los distintos parentescos se solapan. Por ello, Gramps Web muestra un intervalo de posibles parentescos con sus probabilidades, calculadas a partir del número y la longitud de los segmentos compartidos (requiere Gramps Web API 3.26 o posterior).

Los parentescos se agrupan por su *grado*:

- **Padre o hijo** y **hermano de padre y madre** se muestran por separado.
- **Familiar de grado 2** incluye hermanos por parte de padre o madre, abuelos y nietos, así como tíos, tías, sobrinos y sobrinas.
- **Familiar de grado 3** incluye primos hermanos, bisabuelos, bisabuelas, tíos abuelos, tías abuelas y tíos y tías por parte de padre o madre.
- Cada grado adicional equivale aproximadamente a una generación más de distancia; por ejemplo, los primos hermanos una vez separados son de grado 4 y los primos segundos son de grado 5. El grado 9 y los posteriores se agrupan como «9+».

Los parentescos del mismo grado comparten aproximadamente la misma cantidad de ADN de media, por lo que el ADN por sí solo no permite distinguirlos. Usa las edades de las personas para decidir entre ellos: un familiar de grado 2 de 30 años respecto a una persona de 60 años probablemente sea más una sobrina que una abuela.

La estimación es más fiable para familiares cercanos. En los parentescos lejanos, las coincidencias comparten pocos segmentos y las probabilidades se distribuyen entre varios grados.

### Comprobar el árbol con respecto al ADN

Si la coincidencia está ubicada en el árbol, Gramps Web comprueba si el ADN compartido encaja con el parentesco registrado allí. Si el ADN es muy improbable para ese parentesco, se muestra un icono de advertencia en la tabla de coincidencias y una advertencia en la página de la coincidencia. El número entre paréntesis, por ejemplo, «1 : 500», compara la probabilidad del ADN para el parentesco registrado con la probabilidad para el parentesco más probable.

Una advertencia es un motivo para examinar la información con más detenimiento, no una prueba de que exista un error. Entre las causas habituales se encuentran:

- un error en el árbol, como un progenitor incorrecto;
- una atribución errónea de la filiación, por ejemplo, una adopción desconocida o un padre biológico diferente;
- datos de coincidencias incompletos, por ejemplo, si solo se copiaron del servicio de pruebas los segmentos que superaban un umbral alto;
- parentescos a través de más de una línea, por ejemplo, personas emparentadas tanto por su madre como por su padre («colapso del pedigrí»), que comparten más ADN del esperado.

Los parentescos que no son de nacimiento, como los derivados de una adopción, no se comprueban.

## Editar una coincidencia

Para editar una coincidencia, abre su página y haz clic en el botón de edición o pulsa `e`. Ten en cuenta que puedes cambiar los datos sin procesar, pero no las personas asociadas con la coincidencia; si quieres cambiar las personas, debes eliminar la coincidencia y crear una nueva.

## Coincidencias privadas

Los diálogos para añadir y editar una coincidencia tienen un interruptor **Privada**. Una coincidencia privada, incluidos sus segmentos, queda oculta para los usuarios que no pueden ver registros privados. Las coincidencias privadas aparecen marcadas con un candado para todos los demás usuarios. Consulta [Registros privados](../privacy/) para obtener más información sobre la privacidad.

## Trabajar con datos de coincidencias en Gramps Desktop

Los datos de coincidencias de ADN se almacenan como una nota en la base de datos de Gramps. El formato es compatible con el 
[complemento DNA Segment Map Addon](https://gramps-project.org/wiki/index.php/Addon:DNASegmentMapGramplet)
disponible para Gramps Desktop. Su página wiki contiene más información sobre cómo obtener los datos, cómo interpretarlos y cómo introducirlos en Gramps.

:::note
Gramps Web API v2.8.0 introdujo algunos cambios para aceptar un intervalo más amplio de datos de coincidencias de ADN sin procesar, que todavía no está disponible en el complemento de Gramps Desktop. El complemento de Gramps Desktop se actualizará en el futuro para admitir también los mismos formatos.
:::
