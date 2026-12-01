---
title: Gramps Nesne Sorgu Dili ile filtreleme
description: 'Gramps Nesne Sorgu Dili (GOQL) ile Gramps Web listelerini filtreleme: sözdizimi, alanlar ve örnekler.'
---

[nesne listesi görünümleri](../lists/) (kişiler, aileler, olaylar, ...) ve [görev listesi](../tasks/), [Gramps Nesne Sorgu Dili](https://github.com/DavidMStraub/gramps-object-query-language) (GOQL) ifadeleri için bir filtre alanına sahiptir.

Bunu kullanmak için filtre panelini açın, **GOQL** alanına bir ifade yazın ve Enter'a basın (veya **Uygula**'ya tıklayın). Liste, etkin olan diğer filtrelere ek olarak ifadeye göre filtrelenir. İfade geçersizse alan hata olarak işaretlenir.

İfade her zaman içinde bulunduğunuz listenin nesnelerine uygulanır: Kişiler listesinde `surname == 'Smith'`, soyadı Smith olan kişileri bulur.

:::note
GOQL alanı için Gramps Web API 3.24 veya daha yeni bir sürüm gerekir.
:::

## Sözdizimi

Bir GOQL ifadesi, Python programlama dilindeki bir koşula benzer. Kullanmak için Python bilmeniz gerekmez; aşağıdaki örnekler çoğu ihtiyacı kapsar.

### Karşılaştırmalar

Bir karşılaştırma `field operator value` biçimindedir; örneğin `surname == 'Smith'`.

Operator | Meaning
---------|--------
`==` | eşittir
`!=` | eşit değildir
`<`, `<=` | küçüktür, küçük veya eşittir (daha önceki, daha küçük)
`>`, `>=` | büyüktür, büyük veya eşittir (daha sonraki, daha büyük)
`in [ ... ]` | listelenen değerlerden biridir; örneğin `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | listelenen değerlerin hiçbirinden değildir
`'text' in field` | alan metni içerir; örneğin `'mill' in surname`
`is None` | alan boştur veya mevcut değildir; örneğin `death.date.sortval is None`

Metinler tek veya çift tırnak içine alınır (`'Smith'`), sayılar alınmaz (`1850`). Karşılaştırmalar zincirlenebilir; örneğin `Date('1850') <= birth.date.sortval < Date('1900')`.

### Koşulları birleştirme

Koşullar `and` ve `or` ile birleştirilebilir, `not` ile tersine çevrilebilir. `and`, `or` işlemine göre önceliklidir; koşulları gruplamak için parantezleri kullanın:

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### Metin kalıpları

- `like(field, 'pattern')`, `%` işaretinin herhangi bir metni ve `_` işaretinin tek bir karakteri temsil ettiği bir kalıpla eşleşir; örneğin "J" ile başlayan tüm adlar için `like(given_name, 'J%')`.
- `regex(field, 'pattern')`, bir [düzenli ifadeyle](https://en.wikipedia.org/wiki/Regular_expression) eşleşir; örneğin `regex(surname, '^M[ae][iy]er$')`.

`like` ve `'text' in field`, büyük ve küçük harfleri yok sayar (SQLite'ta bu yalnızca aksansız A–Z harfleri için geçerlidir). `regex` büyük/küçük harfe duyarlıdır.

### Alanlar

Alan, `gender` veya `gramps_id` gibi nesnenin bir özelliğinin adı ya da `primary_name.first_name` veya `primary_name.surname_list[0].surname` gibi iç içe bir özelliğe giden yoldur. Köşeli parantezler, bir listenin konumuna göre 0'dan başlayarak bir öğesini seçer. Kullanılabilir özellikler [Gramps veri modelinde](https://gramps-project.org/wiki/index.php/Gramps_Data_Model) bulunan özelliklerdir. Bir alan mevcut değilse hata mesajı, mevcut olan alanları listeler.

Bazı kısayollar kullanılabilir:

- Kişilerde, birincil adın adı ve soyadı olan `given_name` ve `surname` bulunur.
- Kişilerde, doğum ve ölüm olayları olan `birth` ve `death` bulunur; örneğin `birth.date.sortval` veya `death.place.name.value`.
- Ailelerde `father` ve `mother` bulunur; örneğin `father.surname == 'Smith'`.
- Olaylarda `place`, kaynakçalarda `source` ve yerlerde, yerin içinde bulunduğu yeri belirten `enclosed_by` bulunur.

Bunlar zincirlenebilir; örneğin Aileler listesinde `father.birth.place.name.value`. İki alan da birbiriyle karşılaştırılabilir; örneğin `father.surname == mother.surname`.

### İlişkili nesnelerin listeleri

`any(collection, condition)`, bir koleksiyonun en az bir öğesi koşulu karşılıyorsa eşleşir ve `len(collection)` öğeleri sayar. Koşul olmadan `any(collection)`, koleksiyon boş değilse eşleşir. Koleksiyonlar şunlardır:

- neredeyse her nesnede: `notes`, `citations`, `media` ve `tags`
- kişilerde: `events`, `families` (eş olarak), `parent_families` (çocuk olarak) ve `associations`
- ailelerde: `children`
- tüm nesnelerde: kendisine başvuran nesneler olan `backlinks`; bunların türü `_class` ile test edilebilir, örneğin `any(backlinks, _class == 'Person')`

`any` ve `len`, `alternate_names` veya `primary_name.surname_list` gibi nesnenin kendisinde depolanan listelerle de çalışır.

### Sabitler ve türler

Gramps'ın sabit değerleri `Person.MALE`, `Person.FEMALE`, `Person.UNKNOWN` veya `Citation.CONF_VERY_LOW` ile `Citation.CONF_VERY_HIGH` arasındaki güven düzeyleri gibi sabitler olarak kullanılabilir. Türler, `EventType.BIRTH`, `FamilyRelType.MARRIED`, `NameType.BIRTH`, `PlaceType.VILLAGE` veya `RepositoryType.ARCHIVE` gibi sabitlerle `value` değerleri üzerinden karşılaştırılır:

```python
type.value == EventType.BAPTISM
```

Kendiniz girdiğiniz özel türlerin kendilerine ait bir sabiti yoktur.

### Tarihler

`Date('...')`, metin olarak yazılmış bir tarihi, bir tarihin `sortval` değeriyle karşılaştırılabilecek bir değere dönüştürür; örneğin `birth.date.sortval < Date('1800')`.

`sortval`, tek bir zaman noktasını belirtir ve bir tarihin türünü ve kesinliğini yok sayar: "1800'den önce", "yaklaşık 1800" ve "1800" ifadelerinin tümü aynı `sortval` değerine sahiptir; aralık veya zaman dilimi için bu değer başlangıçtır. Bunları dikkate almak için tarihin `modifier` veya `quality` değerini `Date.MOD_ABOUT`, `Date.MOD_BEFORE`, `Date.MOD_AFTER`, `Date.MOD_RANGE`, `Date.MOD_SPAN` veya `Date.QUAL_ESTIMATED` gibi sabitlerle karşılaştırın:

```python
date.modifier == Date.MOD_ABOUT
```

## Açıklamalı örnekler

Kişiler listesi:

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

Adı "Mar" ile başlayan kadınlar.

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

1850 ile 1899 arasında doğan kişiler.

```python
birth.place.name.value == death.place.name.value
```

Aynı ada sahip bir yerde doğup ölen kişiler.

```python
not any(notes)
```

Notu olmayan kişiler.

```python
any(events, type.value == EventType.BURIAL)
```

Defin olayı bulunan kişiler.

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

Soyadı Meyer olan alternatif bir adı bulunan kişiler.

Aileler listesi:

```python
len(children) > 10
```

10'dan fazla çocuğu olan aileler.

```python
len(children, gender == Person.FEMALE) == 3
```

Üç kız çocuğu olan aileler.

```python
mother.death.date.sortval < father.death.date.sortval
```

Annenin babadan önce öldüğü aileler.

Olaylar listesi:

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Berlin adlı bir yerde gerçekleşen vaftizler.

Kaynakçalar listesi:

```python
confidence >= Citation.CONF_HIGH
```

Yüksek veya çok yüksek güven düzeyine sahip kaynakçalar.

Notlar listesi:

```python
'David' in text.string and private == True
```

"David" içeren özel notlar.

```python
not any(backlinks)
```

Herhangi bir nesneye eklenmemiş notlar.

## Tam başvuru

Dil başvurusunun tamamı için [GOQL belgelerine](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md) bakın.
