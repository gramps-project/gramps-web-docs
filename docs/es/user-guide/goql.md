---
title: Filtrar mediante el lenguaje de consultas de objetos de Gramps
description: 'Cómo filtrar listas en Gramps Web con el lenguaje de consultas de objetos de Gramps (GOQL): sintaxis, campos y ejemplos.'
---

Las [vistas de listas de objetos](../lists/) (personas, familias, eventos, ...) y la [lista de tareas](../tasks/) tienen un campo de filtro para expresiones en el [lenguaje de consultas de objetos de Gramps](https://github.com/DavidMStraub/gramps-object-query-language) (GOQL).

Para usarlo, abre el panel de filtros, escribe una expresión en el campo **GOQL** y pulsa Intro (o haz clic en **Aplicar**). La lista se filtra según la expresión, además de cualquier otro filtro activo. Si la expresión no es válida, el campo se marca como error.

La expresión siempre se aplica a los objetos de la lista en la que te encuentras: en la lista de personas, `surname == 'Smith'` encuentra las personas cuyo apellido es Smith.

:::note
El campo GOQL requiere Gramps Web API 3.24 o posterior.
:::

## Sintaxis

Una expresión GOQL tiene el aspecto de una condición del lenguaje de programación Python. No necesitas conocer Python para usarla: los ejemplos siguientes cubren la mayoría de las necesidades.

### Comparaciones

Una comparación tiene la forma `field operator value`, por ejemplo, `surname == 'Smith'`.

Operador | Significado
---------|--------
`==` | es igual a
`!=` | no es igual a
`<`, `<=` | es menor que, menor o igual que (anterior, más pequeño)
`>`, `>=` | es mayor que, mayor o igual que (posterior, más grande)
`in [ ... ]` | es uno de los valores enumerados, por ejemplo, `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | no es ninguno de los valores enumerados
`'text' in field` | el campo contiene el texto, por ejemplo, `'mill' in surname`
`is None` | el campo está vacío o no existe, por ejemplo, `death.date.sortval is None`

El texto se escribe entre comillas simples o dobles (`'Smith'`), pero los números no (`1850`). Las comparaciones se pueden encadenar, por ejemplo, `Date('1850') <= birth.date.sortval < Date('1900')`.

### Combinación de condiciones

Las condiciones se pueden combinar con `and` y `or`, e invertir con `not`. `and` tiene precedencia sobre `or`; usa paréntesis para agrupar condiciones:

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### Patrones de texto

- `like(field, 'pattern')` busca coincidencias con un patrón en el que `%` representa cualquier texto y `_` un solo carácter, por ejemplo, `like(given_name, 'J%')` para todos los nombres que empiezan por «J».
- `regex(field, 'pattern')` busca coincidencias con una [expresión regular](https://en.wikipedia.org/wiki/Regular_expression), por ejemplo, `regex(surname, '^M[ae][iy]er$')`.

`like` y `'text' in field` ignoran las mayúsculas y minúsculas (en SQLite, esto solo se aplica a las letras A-Z sin acentos). `regex` distingue entre mayúsculas y minúsculas.

### Campos

Un campo es el nombre de una propiedad del objeto, como `gender` o `gramps_id`, o una ruta a una propiedad anidada, como `primary_name.first_name` o `primary_name.surname_list[0].surname`. Los corchetes seleccionan un elemento de una lista según su posición, empezando por 0. Las propiedades disponibles son las del [modelo de datos de Gramps](https://gramps-project.org/wiki/index.php/Gramps_Data_Model). Si un campo no existe, el mensaje de error muestra los campos que sí existen.

Hay algunos atajos disponibles:

- Las personas tienen `given_name` y `surname`, el nombre y el apellido del nombre principal.
- Las personas tienen `birth` y `death`, sus eventos de nacimiento y defunción, por ejemplo, `birth.date.sortval` o `death.place.name.value`.
- Las familias tienen `father` y `mother`, por ejemplo, `father.surname == 'Smith'`.
- Los eventos tienen `place`, las citas tienen `source` y los lugares tienen `enclosed_by`, el lugar que los contiene.

Estos se pueden encadenar, por ejemplo, `father.birth.place.name.value` en la lista de familias. También se pueden comparar dos campos entre sí, por ejemplo, `father.surname == mother.surname`.

### Listas de objetos relacionados

`any(collection, condition)` coincide si al menos un elemento de una colección cumple la condición, y `len(collection)` cuenta los elementos. Sin una condición, `any(collection)` coincide si la colección no está vacía. Las colecciones son:

- en casi todos los objetos: `notes`, `citations`, `media` y `tags`
- en las personas: `events`, `families` (como pareja), `parent_families` (como hijo) y `associations`
- en las familias: `children`
- en todos los objetos: `backlinks`, los objetos que hacen referencia a él, cuyo tipo se puede comprobar con `_class`, por ejemplo, `any(backlinks, _class == 'Person')`

`any` y `len` también funcionan con listas almacenadas en el propio objeto, como `alternate_names` o `primary_name.surname_list`.

### Constantes y tipos

Los valores fijos de Gramps están disponibles como constantes, como `Person.MALE`, `Person.FEMALE`, `Person.UNKNOWN` o los niveles de confianza de `Citation.CONF_VERY_LOW` a `Citation.CONF_VERY_HIGH`. Los tipos se comparan mediante su `value` con constantes como `EventType.BIRTH`, `FamilyRelType.MARRIED`, `NameType.BIRTH`, `PlaceType.VILLAGE` o `RepositoryType.ARCHIVE`:

```python
type.value == EventType.BAPTISM
```

Los tipos personalizados que hayas introducido no tienen una constante propia.

### Fechas

`Date('...')` convierte una fecha escrita como texto en un valor que se puede comparar con el `sortval` de una fecha, por ejemplo, `birth.date.sortval < Date('1800')`.

El `sortval` es un único punto en el tiempo e ignora el tipo y la calidad de una fecha: «antes de 1800», «alrededor de 1800» y «1800» tienen el mismo `sortval`, y en el caso de un intervalo o periodo corresponde al inicio. Para tener esto en cuenta, compara el `modifier` o `quality` de la fecha con constantes como `Date.MOD_ABOUT`, `Date.MOD_BEFORE`, `Date.MOD_AFTER`, `Date.MOD_RANGE`, `Date.MOD_SPAN` o `Date.QUAL_ESTIMATED`:

```python
date.modifier == Date.MOD_ABOUT
```

## Ejemplos comentados

Lista de personas:

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

Mujeres cuyo nombre empieza por «Mar».

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

Personas nacidas entre 1850 y 1899.

```python
birth.place.name.value == death.place.name.value
```

Personas que nacieron y murieron en un lugar con el mismo nombre.

```python
not any(notes)
```

Personas sin notas.

```python
any(events, type.value == EventType.BURIAL)
```

Personas con un evento de entierro.

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

Personas con un nombre alternativo cuyo apellido es Meyer.

Lista de familias:

```python
len(children) > 10
```

Familias con más de 10 hijos.

```python
len(children, gender == Person.FEMALE) == 3
```

Familias con tres hijas.

```python
mother.death.date.sortval < father.death.date.sortval
```

Familias en las que la madre murió antes que el padre.

Lista de eventos:

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Bautismos en un lugar llamado Berlín.

Lista de citas:

```python
confidence >= Citation.CONF_HIGH
```

Citas con un nivel de confianza alto o muy alto.

Lista de notas:

```python
'David' in text.string and private == True
```

Notas privadas que contienen «David».

```python
not any(backlinks)
```

Notas que no están asociadas a ningún objeto.

## Referencia completa

Para consultar la referencia completa del lenguaje, visita la [documentación de GOQL](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md).
