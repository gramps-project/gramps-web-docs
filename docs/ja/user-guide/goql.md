---
title: Gramps オブジェクトクエリ言語を使用したフィルター
description: 'Gramps オブジェクトクエリ言語（GOQL）を使用して Gramps Web のリストをフィルターする方法：構文、フィールド、例。'
---

[オブジェクトリストビュー](../lists/)（人、家族、イベントなど）と[タスクリスト](../tasks/)には、[Gramps オブジェクトクエリ言語](https://github.com/DavidMStraub/gramps-object-query-language)（GOQL）による式を入力するフィールドがあります。

使用するには、フィルターパネルを開き、**GOQL** フィールドに式を入力して Enter キーを押します（または **適用** をクリックします）。リストは、その他の有効なフィルターに加えて、その式によってフィルターされます。式が無効な場合、フィールドにエラーが表示されます。

式は常に、現在表示しているリストのオブジェクトに適用されます。たとえば、「人」リストで `surname == 'Smith'` と入力すると、姓が Smith の人が検索されます。

:::note
GOQL フィールドには Gramps Web API 3.24 以降が必要です。
:::

## 構文

GOQL 式は、Python プログラミング言語の条件式に似ています。GOQL を使用するために Python を知っている必要はありません。以下の例で、ほとんどの用途に対応できます。

### 比較

比較は `field operator value` の形式で記述します。たとえば、`surname == 'Smith'` のようになります。

Operator | Meaning
---------|--------
`==` | 等しい
`!=` | 等しくない
`<`、`<=` | より小さい、以下（より早い、より小さい）
`>`、`>=` | より大きい、以上（より遅い、より大きい）
`in [ ... ]` | 指定した値のいずれかである。例：`surname in ['Meyer', 'Maier']`
`not in [ ... ]` | 指定した値のいずれでもない
`'text' in field` | フィールドにそのテキストが含まれる。例：`'mill' in surname`
`is None` | フィールドが空、または存在しない。例：`death.date.sortval is None`

テキストは一重引用符または二重引用符（`'Smith'`）で囲みますが、数値（`1850`）は囲みません。比較は連結できます。例：`Date('1850') <= birth.date.sortval < Date('1900')`。

### 条件の組み合わせ

条件は `and` と `or` で組み合わせたり、`not` で反転したりできます。`and` は `or` より優先されます。条件をグループ化するには、かっこを使用します。

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### テキストパターン

- `like(field, 'pattern')` はパターンに一致します。パターン内では、`%` は任意のテキスト、`_` は 1 文字を表します。たとえば、`like(given_name, 'J%')` は、名が「J」で始まるすべての人に一致します。
- `regex(field, 'pattern')` は[正規表現](https://en.wikipedia.org/wiki/Regular_expression)に一致します。例：`regex(surname, '^M[ae][iy]er$')`。

`like` と `'text' in field` では、大文字と小文字が区別されません（SQLite では、アクセント記号のない A～Z の文字にのみ適用されます）。`regex` では大文字と小文字が区別されます。

### フィールド

フィールドとは、`gender` や `gramps_id` のようなオブジェクトのプロパティ名、または `primary_name.first_name` や `primary_name.surname_list[0].surname` のようなネストされたプロパティへのパスです。角かっこは、リスト内の要素を位置で選択します。位置は 0 から始まります。利用可能なプロパティは、[Gramps データモデル](https://gramps-project.org/wiki/index.php/Gramps_Data_Model)のプロパティです。フィールドが存在しない場合は、存在するフィールドがエラーメッセージに一覧表示されます。

いくつかのショートカットを使用できます。

- 人には、主名の名と姓を表す `given_name` と `surname` があります。
- 人には、出生イベントと死亡イベントを表す `birth` と `death` があります。例：`birth.date.sortval` または `death.place.name.value`。
- 家族には `father` と `mother` があります。例：`father.surname == 'Smith'`。
- イベントには `place` があり、引用には `source` があり、場所にはそれを包含する場所を表す `enclosed_by` があります。

これらは連結できます。たとえば、家族リストでは `father.birth.place.name.value` のように記述します。2 つのフィールドを相互に比較することもできます。例：`father.surname == mother.surname`。

### 関連オブジェクトのリスト

`any(collection, condition)` は、コレクション内に条件を満たす項目が少なくとも 1 つある場合に一致します。`len(collection)` は項目数を数えます。条件を指定しない場合、`any(collection)` はコレクションが空でない場合に一致します。コレクションには次のものがあります。

- ほぼすべてのオブジェクト：`notes`、`citations`、`media`、`tags`
- 人：`events`、`families`（パートナーとして）、`parent_families`（子として）、`associations`
- 家族：`children`
- すべてのオブジェクト：それを参照するオブジェクトである `backlinks`。`_class` を使用して型をテストできます。例：`any(backlinks, _class == 'Person')`

`any` と `len` は、`alternate_names` や `primary_name.surname_list` のように、オブジェクト自体に保存されているリストにも使用できます。

### 定数と型

Gramps の固定値は定数として利用できます。たとえば、`Person.MALE`、`Person.FEMALE`、`Person.UNKNOWN`、または `Citation.CONF_VERY_LOW` から `Citation.CONF_VERY_HIGH` までの信頼度レベルがあります。型は、`EventType.BIRTH`、`FamilyRelType.MARRIED`、`NameType.BIRTH`、`PlaceType.VILLAGE`、`RepositoryType.ARCHIVE` などの定数と、その `value` を比較します。

```python
type.value == EventType.BAPTISM
```

自分で入力したカスタム型には、独自の定数はありません。

### 日付

`Date('...')` は、テキストとして記述された日付を、日付の `sortval` と比較できる値に変換します。例：`birth.date.sortval < Date('1800')`。

`sortval` は単一の時点であり、日付の種類と精度は無視されます。「1800 年より前」、「およそ 1800 年」、「1800 年」はすべて同じ `sortval` を持ち、範囲または期間の場合は開始時点になります。これらを考慮するには、日付の `modifier` または `quality` を、`Date.MOD_ABOUT`、`Date.MOD_BEFORE`、`Date.MOD_AFTER`、`Date.MOD_RANGE`、`Date.MOD_SPAN`、`Date.QUAL_ESTIMATED` などの定数と比較します。

```python
date.modifier == Date.MOD_ABOUT
```

## コメント付きの例

人リスト：

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

名が「Mar」で始まる女性。

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

1850 年から 1899 年に生まれた人。

```python
birth.place.name.value == death.place.name.value
```

同じ名前の場所で生まれ、亡くなった人。

```python
not any(notes)
```

メモがない人。

```python
any(events, type.value == EventType.BURIAL)
```

埋葬イベントがある人。

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

姓が Meyer である別名を持つ人。

家族リスト：

```python
len(children) > 10
```

子どもが 10 人を超える家族。

```python
len(children, gender == Person.FEMALE) == 3
```

娘が 3 人いる家族。

```python
mother.death.date.sortval < father.death.date.sortval
```

母親が父親より先に亡くなった家族。

イベントリスト：

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Berlin という名前の場所で行われた洗礼。

引用リスト：

```python
confidence >= Citation.CONF_HIGH
```

信頼度が高または非常に高い引用。

メモリスト：

```python
'David' in text.string and private == True
```

「David」を含む非公開メモ。

```python
not any(backlinks)
```

どのオブジェクトにも関連付けられていないメモ。

## 完全なリファレンス

言語の完全なリファレンスについては、[GOQL ドキュメント](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md)を参照してください。
