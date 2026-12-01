---
title: Filtrer à l’aide du langage de requête des objets Gramps
description: 'Comment filtrer les listes dans Gramps Web avec le langage de requête des objets Gramps (GOQL) : syntaxe, champs et exemples.'
---

Les [vues en liste des objets](../lists/) (personnes, familles, événements, ...) et la [liste des tâches](../tasks/) comportent un champ de filtre permettant de saisir des expressions dans le [langage de requête des objets Gramps](https://github.com/DavidMStraub/gramps-object-query-language) (GOQL).

Pour l’utiliser, ouvrez le panneau de filtrage, saisissez une expression dans le champ **GOQL**, puis appuyez sur Entrée (ou cliquez sur **Appliquer**). La liste est filtrée selon l’expression, en plus des autres filtres actifs éventuels. Si l’expression n’est pas valide, le champ est signalé comme comportant une erreur.

L’expression s’applique toujours aux objets de la liste dans laquelle vous vous trouvez : dans la liste des personnes, `surname == 'Smith'` recherche les personnes portant le nom Smith.

:::note
Le champ GOQL nécessite Gramps Web API 3.24 ou une version ultérieure.
:::

## Syntaxe

Une expression GOQL ressemble à une condition du langage de programmation Python. Vous n’avez pas besoin de connaître Python pour l’utiliser : les exemples ci-dessous couvrent la plupart des besoins.

### Comparaisons

Une comparaison se présente sous la forme `field operator value`, par exemple `surname == 'Smith'`.

Operator | Meaning
---------|--------
`==` | est égal à
`!=` | n’est pas égal à
`<`, `<=` | est inférieur à, inférieur ou égal à (antérieur, plus petit)
`>`, `>=` | est supérieur à, supérieur ou égal à (ultérieur, plus grand)
`in [ ... ]` | fait partie des valeurs répertoriées, par exemple `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | ne fait partie d’aucune des valeurs répertoriées
`'text' in field` | le champ contient le texte, par exemple `'mill' in surname`
`is None` | le champ est vide ou n’existe pas, par exemple `death.date.sortval is None`

Le texte doit être placé entre guillemets simples ou doubles (`'Smith'`), contrairement aux nombres (`1850`). Les comparaisons peuvent être enchaînées, par exemple `Date('1850') <= birth.date.sortval < Date('1900')`.

### Combinaison de conditions

Les conditions peuvent être combinées avec `and` et `or`, et inversées avec `not`. `and` est prioritaire sur `or` ; utilisez des parenthèses pour regrouper les conditions :

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### Motifs textuels

- `like(field, 'pattern')` recherche un motif dans lequel `%` représente n’importe quel texte et `_` un seul caractère, par exemple `like(given_name, 'J%')` pour tous les prénoms commençant par « J ».
- `regex(field, 'pattern')` recherche une [expression régulière](https://en.wikipedia.org/wiki/Regular_expression), par exemple `regex(surname, '^M[ae][iy]er$')`.

`like` et `'text' in field` ne tiennent pas compte des majuscules et des minuscules (avec SQLite, cela s’applique uniquement aux lettres A–Z sans accents). `regex` est sensible à la casse.

### Champs

Un champ est le nom d’une propriété de l’objet, comme `gender` ou `gramps_id`, ou le chemin vers une propriété imbriquée, comme `primary_name.first_name` ou `primary_name.surname_list[0].surname`. Les crochets permettent de sélectionner un élément d’une liste selon sa position, en commençant par 0. Les propriétés disponibles sont celles du [modèle de données Gramps](https://gramps-project.org/wiki/index.php/Gramps_Data_Model). Si un champ n’existe pas, le message d’erreur répertorie les champs disponibles.

Quelques raccourcis sont disponibles :

- Les personnes disposent de `given_name` et `surname`, le prénom et le nom de la fiche de nom principale.
- Les personnes disposent de `birth` et `death`, leurs événements de naissance et de décès, par exemple `birth.date.sortval` ou `death.place.name.value`.
- Les familles disposent de `father` et `mother`, par exemple `father.surname == 'Smith'`.
- Les événements disposent de `place`, les citations de `source`, et les lieux de `enclosed_by`, le lieu englobant.

Ces propriétés peuvent être enchaînées, par exemple `father.birth.place.name.value` dans la liste des familles. Deux champs peuvent également être comparés entre eux, par exemple `father.surname == mother.surname`.

### Listes d’objets associés

`any(collection, condition)` correspond si au moins un élément d’une collection satisfait la condition, et `len(collection)` compte les éléments. Sans condition, `any(collection)` correspond si la collection n’est pas vide. Les collections sont les suivantes :

- sur presque tous les objets : `notes`, `citations`, `media` et `tags`
- sur les personnes : `events`, `families` (en tant que partenaire), `parent_families` (en tant qu’enfant) et `associations`
- sur les familles : `children`
- sur tous les objets : `backlinks`, les objets qui y font référence ; leur type peut être vérifié avec `_class`, par exemple `any(backlinks, _class == 'Person')`

`any` et `len` fonctionnent également pour les listes stockées directement dans l’objet, telles que `alternate_names` ou `primary_name.surname_list`.

### Constantes et types

Les valeurs fixes de Gramps sont disponibles sous forme de constantes, telles que `Person.MALE`, `Person.FEMALE`, `Person.UNKNOWN`, ou les niveaux de confiance `Citation.CONF_VERY_LOW` à `Citation.CONF_VERY_HIGH`. Les types sont comparés par leur valeur avec des constantes telles que `EventType.BIRTH`, `FamilyRelType.MARRIED`, `NameType.BIRTH`, `PlaceType.VILLAGE` ou `RepositoryType.ARCHIVE` :

```python
type.value == EventType.BAPTISM
```

Les types personnalisés que vous avez vous-même saisis ne possèdent pas de constante propre.

### Dates

`Date('...')` transforme une date écrite sous forme de texte en une valeur qui peut être comparée à la valeur `sortval` d’une date, par exemple `birth.date.sortval < Date('1800')`.

La valeur `sortval` représente un seul point dans le temps et ignore le type et la précision d’une date : « avant 1800 », « vers 1800 » et « 1800 » ont tous la même valeur `sortval`, et pour une plage ou une période, il s’agit du début. Pour tenir compte de ces éléments, comparez le `modifier` ou la `quality` de la date avec des constantes telles que `Date.MOD_ABOUT`, `Date.MOD_BEFORE`, `Date.MOD_AFTER`, `Date.MOD_RANGE`, `Date.MOD_SPAN` ou `Date.QUAL_ESTIMATED` :

```python
date.modifier == Date.MOD_ABOUT
```

## Exemples commentés

Liste des personnes :

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

Femmes dont le prénom commence par « Mar ».

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

Personnes nées de 1850 à 1899.

```python
birth.place.name.value == death.place.name.value
```

Personnes nées et décédées dans un lieu portant le même nom.

```python
not any(notes)
```

Personnes sans notes.

```python
any(events, type.value == EventType.BURIAL)
```

Personnes ayant un événement d’inhumation.

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

Personnes ayant un nom secondaire dont le nom de famille est Meyer.

Liste des familles :

```python
len(children) > 10
```

Familles ayant plus de 10 enfants.

```python
len(children, gender == Person.FEMALE) == 3
```

Familles ayant trois filles.

```python
mother.death.date.sortval < father.death.date.sortval
```

Familles dans lesquelles la mère est décédée avant le père.

Liste des événements :

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Baptêmes dans un lieu nommé Berlin.

Liste des citations :

```python
confidence >= Citation.CONF_HIGH
```

Citations ayant un niveau de confiance élevé ou très élevé.

Liste des notes :

```python
'David' in text.string and private == True
```

Notes privées contenant « David ».

```python
not any(backlinks)
```

Notes qui ne sont associées à aucun objet.

## Référence complète

Pour consulter la référence complète du langage, reportez-vous à la [documentation GOQL](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md).
