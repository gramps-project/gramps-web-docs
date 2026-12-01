---
title: Фільтрування за допомогою мови запитів до об’єктів Gramps
description: 'Як фільтрувати списки в Gramps Web за допомогою мови запитів до об’єктів Gramps (GOQL): синтаксис, поля та приклади.'
---

У [поданнях списків об’єктів](../lists/) (людей, сімей, подій тощо) та [списку завдань](../tasks/) є поле фільтра для виразів мовою [мови запитів до об’єктів Gramps](https://github.com/DavidMStraub/gramps-object-query-language) (GOQL).

Щоб скористатися ним, відкрийте панель фільтрів, введіть вираз у поле **GOQL** і натисніть Enter (або натисніть **Застосувати**). Список буде відфільтровано за виразом на додаток до всіх інших активних фільтрів. Якщо вираз недійсний, поле буде позначено як таке, що містить помилку.

Вираз завжди застосовується до об’єктів списку, у якому ви перебуваєте: у списку людей `surname == 'Smith'` знаходить людей із прізвищем Smith.

:::note
Для поля GOQL потрібен Gramps Web API версії 3.24 або новішої.
:::

## Синтаксис

Вираз GOQL має вигляд умови в мові програмування Python. Вам не потрібно знати Python, щоб користуватися ним — наведені нижче приклади охоплюють більшість потреб.

### Порівняння

Порівняння має форму `field operator value`, наприклад `surname == 'Smith'`.

Operator | Meaning
---------|--------
`==` | дорівнює
`!=` | не дорівнює
`<`, `<=` | менше, менше або дорівнює (раніше, менше)
`>`, `>=` | більше, більше або дорівнює (пізніше, більше)
`in [ ... ]` | є одним із наведених значень, наприклад `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | не є жодним із наведених значень
`'text' in field` | поле містить текст, наприклад `'mill' in surname`
`is None` | поле порожнє або не існує, наприклад `death.date.sortval is None`

Текст потрібно брати в одинарні або подвійні лапки (`'Smith'`), а числа — ні (`1850`). Порівняння можна об’єднувати в ланцюжки, наприклад `Date('1850') <= birth.date.sortval < Date('1900')`.

### Об’єднання умов

Умови можна об’єднувати за допомогою `and` і `or`, а також інвертувати за допомогою `not`. `and` має вищий пріоритет, ніж `or`; для групування умов використовуйте дужки:

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### Шаблони тексту

- `like(field, 'pattern')` відповідає шаблону, у якому `%` означає будь-який текст, а `_` — один символ, наприклад `like(given_name, 'J%')` для всіх імен, що починаються з «J».
- `regex(field, 'pattern')` відповідає [регулярному виразу](https://en.wikipedia.org/wiki/Regular_expression), наприклад `regex(surname, '^M[ae][iy]er$')`.

`like` і `'text' in field` ігнорують регістр (у SQLite це стосується лише літер A–Z без діакритичних знаків). `regex` враховує регістр.

### Поля

Поле — це назва властивості об’єкта, наприклад `gender` або `gramps_id`, або шлях до вкладеної властивості, наприклад `primary_name.first_name` чи `primary_name.surname_list[0].surname`. Квадратні дужки вибирають елемент списку за його позицією, починаючи з 0. Доступними є властивості [моделі даних Gramps](https://gramps-project.org/wiki/index.php/Gramps_Data_Model). Якщо поле не існує, повідомлення про помилку містить список доступних полів.

Доступні кілька скорочень:

- Люди мають `given_name` і `surname` — ім’я та прізвище з основного імені.
- Люди мають `birth` і `death` — події народження та смерті, наприклад `birth.date.sortval` або `death.place.name.value`.
- Сім’ї мають `father` і `mother`, наприклад `father.surname == 'Smith'`.
- Події мають `place`, цитування мають `source`, а місця мають `enclosed_by` — місце, до якого вони входять.

Їх можна об’єднувати в ланцюжки, наприклад `father.birth.place.name.value` у списку сімей. Два поля також можна порівнювати між собою, наприклад `father.surname == mother.surname`.

### Списки пов’язаних об’єктів

`any(collection, condition)` відповідає умові, якщо принаймні один елемент колекції відповідає умові, а `len(collection)` підраховує кількість елементів. Без умови `any(collection)` відповідає умові, якщо колекція не порожня. Колекції:

- майже в кожному об’єкті: `notes`, `citations`, `media` і `tags`
- у людей: `events`, `families` (як партнерів), `parent_families` (як дитину) та `associations`
- у сімей: `children`
- у всіх об’єктах: `backlinks` — об’єкти, які посилаються на цей об’єкт; їхній тип можна перевірити за допомогою `_class`, наприклад `any(backlinks, _class == 'Person')`

`any` і `len` також працюють зі списками, що зберігаються безпосередньо в об’єкті, наприклад `alternate_names` або `primary_name.surname_list`.

### Константи й типи

Фіксовані значення Gramps доступні як константи, наприклад `Person.MALE`, `Person.FEMALE`, `Person.UNKNOWN` або рівні достовірності від `Citation.CONF_VERY_LOW` до `Citation.CONF_VERY_HIGH`. Типи порівнюються за їхнім `value` з такими константами, як `EventType.BIRTH`, `FamilyRelType.MARRIED`, `NameType.BIRTH`, `PlaceType.VILLAGE` або `RepositoryType.ARCHIVE`:

```python
type.value == EventType.BAPTISM
```

Користувацькі типи, які ви ввели самостійно, не мають власної константи.

### Дати

`Date('...')` перетворює дату, записану як текст, на значення, яке можна порівняти з `sortval` дати, наприклад `birth.date.sortval < Date('1800')`.

`sortval` — це одна точка в часі; він ігнорує тип і якість дати: «до 1800», «приблизно 1800» і «1800» мають однаковий `sortval`, а для діапазону або проміжку це його початок. Щоб врахувати ці характеристики, порівнюйте `modifier` або `quality` дати з такими константами, як `Date.MOD_ABOUT`, `Date.MOD_BEFORE`, `Date.MOD_AFTER`, `Date.MOD_RANGE`, `Date.MOD_SPAN` або `Date.QUAL_ESTIMATED`:

```python
date.modifier == Date.MOD_ABOUT
```

## Приклади з поясненнями

Список людей:

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

Жінки, чиє ім’я починається з «Mar».

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

Люди, народжені з 1850 до 1899 року.

```python
birth.place.name.value == death.place.name.value
```

Люди, які народилися і померли в місцях з однаковою назвою.

```python
not any(notes)
```

Люди без приміток.

```python
any(events, type.value == EventType.BURIAL)
```

Люди з подією поховання.

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

Люди з альтернативним іменем і прізвищем Meyer.

Список сімей:

```python
len(children) > 10
```

Сім’ї, у яких більше ніж 10 дітей.

```python
len(children, gender == Person.FEMALE) == 3
```

Сім’ї з трьома дочками.

```python
mother.death.date.sortval < father.death.date.sortval
```

Сім’ї, у яких мати померла раніше за батька.

Список подій:

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Хрещення в місці під назвою Berlin.

Список цитувань:

```python
confidence >= Citation.CONF_HIGH
```

Цитування з високою або дуже високою достовірністю.

Список приміток:

```python
'David' in text.string and private == True
```

Приватні примітки, що містять «David».

```python
not any(backlinks)
```

Примітки, не прикріплені до жодного об’єкта.

## Повний довідник

Повний довідник мови дивіться в [документації GOQL](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md).
