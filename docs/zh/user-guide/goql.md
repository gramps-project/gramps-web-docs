---
title: 使用 Gramps 对象查询语言进行筛选
description: '如何使用 Gramps 对象查询语言（GOQL）在 Gramps Web 中筛选列表：语法、字段和示例。'
---

[对象列表视图](../lists/)（人员、家庭、事件等）和[任务列表](../tasks/)都有一个筛选字段，用于输入[Gramps 对象查询语言](https://github.com/DavidMStraub/gramps-object-query-language)（GOQL）表达式。

要使用它，请打开筛选面板，在 **GOQL** 字段中输入表达式，然后按 Enter 键（或点击 **应用**）。列表将根据该表达式进行筛选，并叠加于其他已启用的筛选条件之上。如果表达式无效，该字段会标记为错误。

表达式始终应用于您所在列表中的对象：在人员列表中，`surname == 'Smith'` 会查找姓氏为 Smith 的人员。

:::note
GOQL 字段需要 Gramps Web API 3.24 或更高版本。
:::

## 语法

GOQL 表达式类似于 Python 编程语言中的条件。您无需了解 Python 即可使用它——下面的示例涵盖了大多数需求。

### 比较

比较的形式为 `field operator value`，例如 `surname == 'Smith'`。

Operator | Meaning
---------|--------
`==` | 等于
`!=` | 不等于
`<`、`<=` | 小于、小于或等于（更早、更小）
`>`、`>=` | 大于、大于或等于（更晚、更大）
`in [ ... ]` | 是列出的值之一，例如 `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | 不属于列出的值
`'text' in field` | 字段包含该文本，例如 `'mill' in surname`
`is None` | 字段为空或不存在，例如 `death.date.sortval is None`

文本需放在单引号或双引号中（`'Smith'`），数字不需要（`1850`）。比较可以串联，例如 `Date('1850') <= birth.date.sortval < Date('1900')`。

### 组合条件

条件可以使用 `and` 和 `or` 进行组合，并使用 `not` 进行反转。`and` 的优先级高于 `or`；请使用括号对条件进行分组：

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### 文本模式

- `like(field, 'pattern')` 匹配一种模式，其中 `%` 表示任意文本，`_` 表示单个字符，例如 `like(given_name, 'J%')` 可匹配所有以 "J" 开头的名字。
- `regex(field, 'pattern')` 匹配[正则表达式](https://en.wikipedia.org/wiki/Regular_expression)，例如 `regex(surname, '^M[ae][iy]er$')`。

`like` 和 `'text' in field` 不区分大小写（在 SQLite 中，这仅适用于不带重音符号的 A–Z 字母）。`regex` 区分大小写。

### 字段

字段是对象某个属性的名称，例如 `gender` 或 `gramps_id`，也可以是嵌套属性的路径，例如 `primary_name.first_name` 或 `primary_name.surname_list[0].surname`。方括号用于按位置选择列表中的元素，位置从 0 开始。可用属性是 [Gramps 数据模型](https://gramps-project.org/wiki/index.php/Gramps_Data_Model)中的属性。如果字段不存在，错误消息会列出实际存在的字段。

以下是一些可用的简写：

- 人员具有 `given_name` 和 `surname`，分别表示主要姓名中的名字和姓氏。
- 人员具有 `birth` 和 `death`，分别表示其出生和死亡事件，例如 `birth.date.sortval` 或 `death.place.name.value`。
- 家庭具有 `father` 和 `mother`，例如 `father.surname == 'Smith'`。
- 事件具有 `place`，引用具有 `source`，地点具有 `enclosed_by`，表示其所属地点。

这些字段可以串联使用，例如在家庭列表中使用 `father.birth.place.name.value`。两个字段也可以相互比较，例如 `father.surname == mother.surname`。

### 相关对象列表

如果集合中至少有一个项目满足条件，`any(collection, condition)` 就会匹配；`len(collection)` 则会统计项目数量。不带条件时，`any(collection)` 会在集合非空时匹配。集合包括：

- 几乎所有对象上的：`notes`、`citations`、`media` 和 `tags`
- 人员上的：`events`、`families`（作为伴侣）、`parent_families`（作为子女）和 `associations`
- 家庭上的：`children`
- 所有对象上的：`backlinks`，即引用该对象的对象；可以使用 `_class` 检查其类型，例如 `any(backlinks, _class == 'Person')`

`any` 和 `len` 也适用于对象自身存储的列表，例如 `alternate_names` 或 `primary_name.surname_list`。

### 常量和类型

Gramps 的固定值可作为常量使用，例如 `Person.MALE`、`Person.FEMALE`、`Person.UNKNOWN`，或置信度级别 `Citation.CONF_VERY_LOW` 到 `Citation.CONF_VERY_HIGH`。类型通过其 `value` 与以下常量进行比较：`EventType.BIRTH`、`FamilyRelType.MARRIED`、`NameType.BIRTH`、`PlaceType.VILLAGE` 或 `RepositoryType.ARCHIVE`：

```python
type.value == EventType.BAPTISM
```

您自行输入的自定义类型没有对应的常量。

### 日期

`Date('...')` 会将以文本形式书写的日期转换为一个值，该值可以与日期的 `sortval` 进行比较，例如 `birth.date.sortval < Date('1800')`。

`sortval` 是一个单独的时间点，并且会忽略日期的类型和精确度：“1800 年之前”“大约 1800 年”和“1800 年”具有相同的 `sortval`；对于范围或时间跨度，它表示起点。若要将这些因素考虑在内，请将日期的 `modifier` 或 `quality` 与 `Date.MOD_ABOUT`、`Date.MOD_BEFORE`、`Date.MOD_AFTER`、`Date.MOD_RANGE`、`Date.MOD_SPAN` 或 `Date.QUAL_ESTIMATED` 等常量进行比较：

```python
date.modifier == Date.MOD_ABOUT
```

## 带注释的示例

人员列表：

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

名字以 "Mar" 开头的女性。

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

出生于 1850 至 1899 年的人员。

```python
birth.place.name.value == death.place.name.value
```

出生地和死亡地名称相同的人员。

```python
not any(notes)
```

没有备注的人员。

```python
any(events, type.value == EventType.BURIAL)
```

有安葬事件的人员。

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

具有姓氏为 Meyer 的别名的人员。

家庭列表：

```python
len(children) > 10
```

子女超过 10 人的家庭。

```python
len(children, gender == Person.FEMALE) == 3
```

有三个女儿的家庭。

```python
mother.death.date.sortval < father.death.date.sortval
```

母亲先于父亲去世的家庭。

事件列表：

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

发生在名为 Berlin 的地点的洗礼事件。

引用列表：

```python
confidence >= Citation.CONF_HIGH
```

具有高或极高置信度的引用。

备注列表：

```python
'David' in text.string and private == True
```

包含 "David" 的私人备注。

```python
not any(backlinks)
```

未附加到任何对象的备注。

## 完整参考

如需完整的语言参考，请参阅 [GOQL 文档](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md)。
