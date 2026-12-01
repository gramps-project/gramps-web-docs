---
title: Фильтрация с использованием языка запросов к объектам Gramps
description: 'Как фильтровать списки в Gramps Web с помощью языка запросов к объектам Gramps (GOQL): синтаксис, поля и примеры.'
---

В [представлениях списков объектов](../lists/) (люди, семьи, события и т. д.) и [списке задач](../tasks/) есть поле фильтра для выражений на [языке запросов к объектам Gramps](https://github.com/DavidMStraub/gramps-object-query-language) (GOQL).

Чтобы использовать его, откройте панель фильтра, введите выражение в поле **GOQL** и нажмите Enter (или выберите **Применить**). Список фильтруется по этому выражению поверх всех других активных фильтров. Если выражение недействительно, поле отмечается как содержащее ошибку.

Выражение всегда применяется к объектам текущего списка: в списке людей выражение `surname == 'Smith'` находит людей с фамилией Smith.

:::note
Для поля GOQL требуется Gramps Web API версии 3.24 или новее.
:::

## Синтаксис

Выражение GOQL выглядит как условие в языке программирования Python. Вам не нужно знать Python, чтобы использовать GOQL, — приведённые ниже примеры охватывают большинство задач.

### Сравнения

Сравнение имеет форму `field operator value`, например `surname == 'Smith'`.

Оператор | Значение
---------|--------
`==` | равно
`!=` | не равно
`<`, `<=` | меньше, меньше или равно (раньше, меньше)
`>`, `>=` | больше, больше или равно (позже, больше)
`in [ ... ]` | является одним из перечисленных значений, например `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | не является ни одним из перечисленных значений
`'text' in field` | поле содержит текст, например `'mill' in surname`
`is None` | поле пусто или не существует, например `death.date.sortval is None`

Текст заключается в одинарные или двойные кавычки (`'Smith'`), а числа — нет (`1850`). Сравнения можно объединять в цепочку, например `Date('1850') <= birth.date.sortval < Date('1900')`.

### Объединение условий

Условия можно объединять с помощью `and` и `or`, а также инвертировать с помощью `not`. Оператор `and` имеет приоритет над `or`; для группировки условий используйте круглые скобки:

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### Текстовые шаблоны

- `like(field, 'pattern')` сопоставляет шаблон, в котором `%` обозначает любой текст, а `_` — один символ, например `like(given_name, 'J%')` для всех имён, начинающихся с «J».
- `regex(field, 'pattern')` сопоставляет [регулярное выражение](https://en.wikipedia.org/wiki/Regular_expression), например `regex(surname, '^M[ae][iy]er$')`.

`like` и `'text' in field` игнорируют регистр (в SQLite это относится только к буквам A–Z без диакритических знаков). `regex` учитывает регистр.

### Поля

Поле — это имя свойства объекта, например `gender` или `gramps_id`, либо путь к вложенному свойству, например `primary_name.first_name` или `primary_name.surname_list[0].surname`. Квадратные скобки выбирают элемент списка по его позиции, начиная с 0. Доступные свойства перечислены в [модели данных Gramps](https://gramps-project.org/wiki/index.php/Gramps_Data_Model). Если поле не существует, в сообщении об ошибке перечисляются существующие поля.

Доступно несколько сокращений:

- У людей есть `given_name` и `surname` — имя и фамилия из основного имени.
- У людей есть `birth` и `death` — события рождения и смерти, например `birth.date.sortval` или `death.place.name.value`.
- У семей есть `father` и `mother`, например `father.surname == 'Smith'`.
- У событий есть `place`, у источников — `source`, а у мест — `enclosed_by`, то есть внешнее место.

Их можно объединять в цепочку, например `father.birth.place.name.value` в списке семей. Два поля также можно сравнивать друг с другом, например `father.surname == mother.surname`.

### Списки связанных объектов

`any(collection, condition)` возвращает соответствие, если хотя бы один элемент коллекции удовлетворяет условию, а `len(collection)` подсчитывает количество элементов. Без условия `any(collection)` возвращает соответствие, если коллекция не пуста. Коллекции:

- почти у каждого объекта: `notes`, `citations`, `media` и `tags`
- у людей: `events`, `families` (в качестве партнёра), `parent_families` (в качестве ребёнка) и `associations`
- у семей: `children`
- у всех объектов: `backlinks` — объекты, ссылающиеся на данный объект; их тип можно проверить с помощью `_class`, например `any(backlinks, _class == 'Person')`

`any` и `len` также работают со списками, хранящимися непосредственно в объекте, например `alternate_names` или `primary_name.surname_list`.

### Константы и типы

Фиксированные значения Gramps доступны в виде констант, например `Person.MALE`, `Person.FEMALE`, `Person.UNKNOWN` или уровни достоверности от `Citation.CONF_VERY_LOW` до `Citation.CONF_VERY_HIGH`. Типы сравниваются по их значению `value` с константами, такими как `EventType.BIRTH`, `FamilyRelType.MARRIED`, `NameType.BIRTH`, `PlaceType.VILLAGE` или `RepositoryType.ARCHIVE`:

```python
type.value == EventType.BAPTISM
```

У пользовательских типов, которые вы ввели самостоятельно, нет собственной константы.

### Даты

`Date('...')` преобразует дату, записанную в виде текста, в значение, которое можно сравнить с `sortval` даты, например `birth.date.sortval < Date('1800')`.

`sortval` — это единственный момент времени; он игнорирует тип и точность даты: «до 1800 года», «около 1800 года» и «1800 год» имеют одинаковый `sortval`, а для диапазона или периода это его начало. Чтобы учесть эти параметры, сравнивайте `modifier` или `quality` даты с такими константами, как `Date.MOD_ABOUT`, `Date.MOD_BEFORE`, `Date.MOD_AFTER`, `Date.MOD_RANGE`, `Date.MOD_SPAN` или `Date.QUAL_ESTIMATED`:

```python
date.modifier == Date.MOD_ABOUT
```

## Примеры с комментариями

Список людей:

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

Женщины, чьё имя начинается с «Mar».

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

Люди, родившиеся с 1850 по 1899 год.

```python
birth.place.name.value == death.place.name.value
```

Люди, родившиеся и умершие в местах с одинаковым названием.

```python
not any(notes)
```

Люди без заметок.

```python
any(events, type.value == EventType.BURIAL)
```

Люди, у которых есть событие погребения.

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

Люди с альтернативным именем и фамилией Meyer.

Список семей:

```python
len(children) > 10
```

Семьи, в которых больше 10 детей.

```python
len(children, gender == Person.FEMALE) == 3
```

Семьи с тремя дочерьми.

```python
mother.death.date.sortval < father.death.date.sortval
```

Семьи, в которых мать умерла раньше отца.

Список событий:

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Крещения в месте с названием Berlin.

Список источников:

```python
confidence >= Citation.CONF_HIGH
```

Источники с высокой или очень высокой достоверностью.

Список заметок:

```python
'David' in text.string and private == True
```

Личные заметки, содержащие «David».

```python
not any(backlinks)
```

Заметки, не прикреплённые ни к одному объекту.

## Полный справочник

Полный справочник по языку см. в [документации GOQL](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md).
