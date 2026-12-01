---
title: Lọc bằng Ngôn ngữ truy vấn đối tượng Gramps
description: 'Cách lọc danh sách trong Gramps Web bằng Ngôn ngữ truy vấn đối tượng Gramps (GOQL): cú pháp, trường và ví dụ.'
---

Các [chế độ xem danh sách đối tượng](../lists/) (người, gia đình, sự kiện, ...) và [danh sách tác vụ](../tasks/) có một trường lọc dành cho các biểu thức trong [Ngôn ngữ truy vấn đối tượng Gramps](https://github.com/DavidMStraub/gramps-object-query-language) (GOQL).

Để sử dụng, hãy mở bảng điều khiển bộ lọc, nhập một biểu thức vào trường **GOQL** và nhấn Enter (hoặc nhấp vào **Áp dụng**). Danh sách được lọc theo biểu thức, bên cạnh mọi bộ lọc đang hoạt động khác. Nếu biểu thức không hợp lệ, trường sẽ được đánh dấu là có lỗi.

Biểu thức luôn áp dụng cho các đối tượng của danh sách bạn đang ở trong đó: trong danh sách Người, `surname == 'Smith'` tìm những người có họ Smith.

:::note
Trường GOQL yêu cầu Gramps Web API 3.24 trở lên.
:::

## Cú pháp

Một biểu thức GOQL có dạng giống như một điều kiện trong ngôn ngữ lập trình Python. Bạn không cần biết Python để sử dụng – các ví dụ dưới đây đáp ứng hầu hết nhu cầu.

### So sánh

Một phép so sánh có dạng `field operator value`, ví dụ `surname == 'Smith'`.

Operator | Meaning
---------|--------
`==` | bằng
`!=` | không bằng
`<`, `<=` | nhỏ hơn, nhỏ hơn hoặc bằng (sớm hơn, nhỏ hơn)
`>`, `>=` | lớn hơn, lớn hơn hoặc bằng (muộn hơn, lớn hơn)
`in [ ... ]` | là một trong các giá trị được liệt kê, ví dụ `surname in ['Meyer', 'Maier']`
`not in [ ... ]` | không phải bất kỳ giá trị nào được liệt kê
`'text' in field` | trường chứa văn bản, ví dụ `'mill' in surname`
`is None` | trường trống hoặc không tồn tại, ví dụ `death.date.sortval is None`

Văn bản được đặt trong dấu ngoặc kép đơn hoặc kép (`'Smith'`), còn số thì không (`1850`). Có thể nối các phép so sánh, ví dụ `Date('1850') <= birth.date.sortval < Date('1900')`.

### Kết hợp các điều kiện

Có thể kết hợp các điều kiện bằng `and` và `or`, cũng như đảo ngược bằng `not`. `and` được ưu tiên hơn `or`; hãy dùng dấu ngoặc để nhóm các điều kiện:

```python
(gender == Person.MALE and surname == 'Smith') or given_name == 'Mary'
```

### Mẫu văn bản

- `like(field, 'pattern')` khớp với một mẫu trong đó `%` đại diện cho bất kỳ văn bản nào và `_` đại diện cho một ký tự đơn, ví dụ `like(given_name, 'J%')` cho tất cả tên bắt đầu bằng "J".
- `regex(field, 'pattern')` khớp với một [biểu thức chính quy](https://en.wikipedia.org/wiki/Regular_expression), ví dụ `regex(surname, '^M[ae][iy]er$')`.

`like` và `'text' in field` không phân biệt chữ hoa chữ thường (trên SQLite, điều này chỉ áp dụng cho các chữ cái A–Z không có dấu). `regex` phân biệt chữ hoa chữ thường.

### Các trường

Một trường là tên của một thuộc tính của đối tượng, chẳng hạn như `gender` hoặc `gramps_id`, hoặc đường dẫn đến một thuộc tính lồng nhau, chẳng hạn như `primary_name.first_name` hoặc `primary_name.surname_list[0].surname`. Dấu ngoặc vuông chọn một phần tử của danh sách theo vị trí, bắt đầu từ 0. Các thuộc tính có sẵn là những thuộc tính của [mô hình dữ liệu Gramps](https://gramps-project.org/wiki/index.php/Gramps_Data_Model). Nếu một trường không tồn tại, thông báo lỗi sẽ liệt kê các trường thực sự tồn tại.

Có một số cách viết tắt:

- Người có `given_name` và `surname`, là tên và họ trong tên chính.
- Người có `birth` và `death`, là các sự kiện sinh và mất của họ, ví dụ `birth.date.sortval` hoặc `death.place.name.value`.
- Gia đình có `father` và `mother`, ví dụ `father.surname == 'Smith'`.
- Sự kiện có `place`, trích dẫn có `source`, và địa điểm có `enclosed_by`, là địa điểm bao quanh.

Các trường này có thể được nối với nhau, ví dụ `father.birth.place.name.value` trong danh sách Gia đình. Hai trường cũng có thể được so sánh với nhau, ví dụ `father.surname == mother.surname`.

### Danh sách các đối tượng liên quan

`any(collection, condition)` khớp nếu ít nhất một phần tử của tập hợp thỏa mãn điều kiện, còn `len(collection)` đếm số phần tử. Nếu không có điều kiện, `any(collection)` khớp nếu tập hợp không trống. Các tập hợp gồm:

- trên hầu hết mọi đối tượng: `notes`, `citations`, `media` và `tags`
- trên người: `events`, `families` (với tư cách là bạn đời), `parent_families` (với tư cách là con) và `associations`
- trên gia đình: `children`
- trên tất cả đối tượng: `backlinks`, các đối tượng tham chiếu đến đối tượng đó; có thể kiểm tra kiểu của chúng bằng `_class`, ví dụ `any(backlinks, _class == 'Person')`

`any` và `len` cũng hoạt động với các danh sách được lưu trữ trực tiếp trong đối tượng, chẳng hạn như `alternate_names` hoặc `primary_name.surname_list`.

### Hằng số và kiểu

Các giá trị cố định của Gramps có sẵn dưới dạng hằng số, chẳng hạn như `Person.MALE`, `Person.FEMALE`, `Person.UNKNOWN`, hoặc các mức độ tin cậy từ `Citation.CONF_VERY_LOW` đến `Citation.CONF_VERY_HIGH`. Các kiểu được so sánh bằng `value` của chúng với các hằng số như `EventType.BIRTH`, `FamilyRelType.MARRIED`, `NameType.BIRTH`, `PlaceType.VILLAGE` hoặc `RepositoryType.ARCHIVE`:

```python
type.value == EventType.BAPTISM
```

Các kiểu tùy chỉnh do bạn tự nhập không có hằng số riêng.

### Ngày tháng

`Date('...')` chuyển đổi một ngày được viết dưới dạng văn bản thành một giá trị có thể so sánh với `sortval` của một ngày, ví dụ `birth.date.sortval < Date('1800')`.

`sortval` là một thời điểm duy nhất và bỏ qua kiểu cũng như chất lượng của ngày: "trước năm 1800", "khoảng năm 1800" và "1800" đều có cùng `sortval`, còn đối với một khoảng hoặc quãng thời gian, đó là thời điểm bắt đầu. Để tính đến các yếu tố này, hãy so sánh `modifier` hoặc `quality` của ngày với các hằng số như `Date.MOD_ABOUT`, `Date.MOD_BEFORE`, `Date.MOD_AFTER`, `Date.MOD_RANGE`, `Date.MOD_SPAN` hoặc `Date.QUAL_ESTIMATED`:

```python
date.modifier == Date.MOD_ABOUT
```

## Ví dụ có chú thích

Danh sách Người:

```python
gender == Person.FEMALE and like(given_name, 'Mar%')
```

Phụ nữ có tên bắt đầu bằng "Mar".

```python
Date('1850') <= birth.date.sortval < Date('1900')
```

Những người sinh từ năm 1850 đến năm 1899.

```python
birth.place.name.value == death.place.name.value
```

Những người sinh và mất tại một địa điểm có cùng tên.

```python
not any(notes)
```

Những người không có ghi chú.

```python
any(events, type.value == EventType.BURIAL)
```

Những người có sự kiện an táng.

```python
any(alternate_names, surname_list[0].surname == 'Meyer')
```

Những người có tên thay thế với họ Meyer.

Danh sách Gia đình:

```python
len(children) > 10
```

Các gia đình có hơn 10 người con.

```python
len(children, gender == Person.FEMALE) == 3
```

Các gia đình có ba con gái.

```python
mother.death.date.sortval < father.death.date.sortval
```

Các gia đình trong đó người mẹ mất trước người cha.

Danh sách Sự kiện:

```python
type.value == EventType.BAPTISM and place.name.value == 'Berlin'
```

Các lễ rửa tội tại một địa điểm có tên Berlin.

Danh sách Trích dẫn:

```python
confidence >= Citation.CONF_HIGH
```

Các trích dẫn có độ tin cậy cao hoặc rất cao.

Danh sách Ghi chú:

```python
'David' in text.string and private == True
```

Các ghi chú riêng tư có chứa "David".

```python
not any(backlinks)
```

Các ghi chú không được đính kèm với bất kỳ đối tượng nào.

## Tham chiếu đầy đủ

Để xem tài liệu tham chiếu đầy đủ về ngôn ngữ, hãy xem [tài liệu GOQL](https://github.com/DavidMStraub/gramps-object-query-language/blob/main/docs/where_expr.md).
