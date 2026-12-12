---
title: Cách Gramps tổ chức dữ liệu
description: Cách Gramps và Gramps Web tổ chức cây gia phả thành những người, gia đình, sự kiện, địa điểm và nguồn được liên kết, cũng như cách nhập ngày tháng.
---

Gramps Web lưu trữ cây gia phả không phải dưới dạng biểu đồ, mà dưới dạng các đối tượng riêng biệt – người, gia đình, sự kiện, địa điểm, nguồn, v.v. – được liên kết với nhau. Khi bạn hiểu cách các đối tượng này kết nối với nhau, việc nhập dữ liệu sẽ trở nên dễ đoán: bất kỳ đối tượng nào bạn muốn liên kết đến đều phải tồn tại trước.

Gramps Web sử dụng cùng một mô hình dữ liệu với Gramps Desktop, vì vậy mọi nội dung trên trang này đều áp dụng cho cả hai.

## Các khối xây dựng

| Đối tượng | Đại diện cho | Ví dụ |
|---|---|---|
| Người | Một cá nhân | Bạn, bà của bạn |
| Gia đình | Một cặp đôi, con cái của họ, hoặc cả hai | Cha mẹ và các con của bạn |
| Sự kiện | Một việc đã xảy ra, cùng ngày tháng và địa điểm | Sinh, kết hôn, điều tra dân số, di cư |
| Địa điểm | Một vị trí địa lý | Một làng, một giáo xứ, một quốc gia |
| Nguồn | Một tài liệu hoặc tập hợp thông tin | Sổ giáo xứ, tài liệu điều tra dân số, một cuốn sách |
| Trích dẫn | Một tham chiếu cụ thể trong một nguồn | Trang 12, mục 3 trong sổ giáo xứ |
| Kho lưu trữ | Nơi lưu giữ một nguồn | Một kho lưu trữ, thư viện, trang web |
| Ghi chú | Văn bản tự do | Bản chép lại, nhận xét nghiên cứu |
| Đối tượng phương tiện | Một tệp | Ảnh, giấy chứng nhận được quét |

Mỗi loại đối tượng có danh sách riêng trong Gramps Web, xem [Danh sách](../lists/).

## Người và gia đình

Cha mẹ và con cái không được liên kết trực tiếp với nhau mà thông qua một **gia đình**. Một gia đình có tối đa hai người bạn đời và bất kỳ số lượng con cái nào:

- Cha mẹ và bạn được liên kết thông qua gia đình mà trong đó bạn là con.
- Anh chị em của bạn là những người con khác trong cùng gia đình.
- Bạn và vợ/chồng của bạn tạo thành một gia đình khác, trong đó bạn là một người bạn đời, cùng với các con của bạn.

Một người có thể là con trong một gia đình và là bạn đời trong nhiều gia đình. Mỗi người con có một mối quan hệ với từng cha mẹ, chẳng hạn như sinh, nhận nuôi hoặc con riêng, và mỗi gia đình có một loại quan hệ, chẳng hạn như kết hôn hoặc kết hợp dân sự.

Đây là lý do “thêm cha mẹ” cho một người có nghĩa là thêm người đó làm con vào một gia đình – thao tác mà [biểu đồ cây](../tree-edit/) thực hiện cho bạn chỉ trong một bước.

## Sự kiện

Sinh, mất hoặc kết hôn không phải là một trường của một người mà là một **sự kiện** riêng, có loại, ngày tháng, địa điểm và mô tả. Người được liên kết với một sự kiện bằng một **vai trò**: người mà sự kiện sinh nở đó thuộc về có vai trò “Chính”, trong khi một người khác có thể được liên kết với cùng sự kiện với vai trò nhân chứng.

Các sự kiện liên quan đến một cặp đôi, chẳng hạn như kết hôn, thuộc về gia đình chứ không thuộc về một trong hai người bạn đời. Một sự kiện cũng có thể được chia sẻ bởi nhiều người – ví dụ, một hồ sơ điều tra dân số liệt kê cả một hộ gia đình – thay vì được nhập một lần cho mỗi người.

Điều này ảnh hưởng đến việc chỉnh sửa. Bản thân sự kiện – loại, ngày tháng, địa điểm và mô tả – giống nhau đối với mọi người được liên kết với sự kiện đó, vì vậy việc chỉnh sửa một sự kiện được chia sẻ từ trang của một người sẽ thay đổi sự kiện đó đối với tất cả họ. Do đó, hộp thoại chỉnh sửa trước tiên liệt kê những người tham gia khác, và các trường chỉ có thể chỉnh sửa sau khi chọn **Chỉnh sửa cho mọi người**. Những gì thuộc về liên kết của một người với sự kiện – vai trò, cũng như các trích dẫn, ghi chú và thuộc tính chỉ áp dụng cho người đó – được chỉnh sửa trên trang của sự kiện, trong thẻ **Người tham gia** ở chế độ chỉnh sửa. Tại đó, bạn cũng có thể thêm và xóa người tham gia. Ví dụ, vai trò của cha/mẹ đỡ đầu và ghi chú “ký bằng dấu” thuộc về liên kết của cha/mẹ đỡ đầu với lễ rửa tội, chứ không thuộc về bản thân lễ rửa tội.

Điều tương tự cũng áp dụng cho các phần khác của một bản ghi. Tên, thuộc tính, địa chỉ, liên kết giữa một người con và gia đình của họ, và liên kết đến một đối tượng phương tiện có thể có các trích dẫn và ghi chú riêng – ví dụ, một trích dẫn cho một cái tên chỉ được tìm thấy trong một nguồn. Hãy thêm chúng trong hộp thoại chỉnh sửa của hàng đó; đối với một liên kết phương tiện, hãy dùng biểu tượng bút chì trên ô của liên kết đó trong thư viện.

## Các đối tượng được chia sẻ: địa điểm và nguồn

Địa điểm, nguồn, trích dẫn, kho lưu trữ, ghi chú và đối tượng phương tiện tồn tại độc lập, và bất kỳ số lượng đối tượng nào khác cũng có thể tham chiếu đến cùng một đối tượng. Điều này dẫn đến một số hệ quả:

- **Tạo một lần, chọn nhiều lần.** Ngôi làng nơi mười tổ tiên của bạn được sinh ra là một địa điểm, được chọn trong mười sự kiện sinh. Nếu bạn sửa tên hoặc tọa độ của địa điểm, thay đổi đó sẽ được áp dụng ở mọi nơi.
- **Tạo trước khi chọn.** Các biểu mẫu trong Gramps Web chọn những địa điểm và nguồn đã tồn tại. Trước tiên, hãy tạo địa điểm hoặc nguồn mới bằng nút **+** (Thêm) trên thanh ứng dụng phía trên.
- **Địa điểm được lồng nhau.** Một địa điểm có thể được bao quanh bởi một địa điểm lớn hơn – một ngôi làng thuộc một huyện, huyện thuộc một quốc gia – vì vậy bạn không phải lặp lại toàn bộ hệ thống phân cấp cho từng ngôi làng.
- **Nguồn và trích dẫn là hai đối tượng riêng biệt.** Một nguồn là toàn bộ sổ giáo xứ; một trích dẫn là mục cụ thể làm căn cứ cho một sự kiện, cùng với trang, ngày tháng và mức độ tin cậy của bạn đối với mục đó. Nhiều trích dẫn có thể trỏ đến cùng một nguồn.

Nếu bạn vô tình tạo cùng một địa điểm hoặc nguồn hai lần, bạn có thể [hợp nhất các bản sao](../lists/#merge).

## Chỉnh sửa trang của một đối tượng

Trên trang của một nguồn, kho lưu trữ hoặc đối tượng phương tiện, hãy nhấp vào tiêu đề ở chế độ chỉnh sửa để thay đổi tiêu đề đó (đối với đối tượng phương tiện, là mô tả của đối tượng). Nhấn Enter, nhấp vào ✓ hoặc nhấp vào vị trí khác để lưu; nhấn Escape hoặc nhấp vào ✕ để hủy.

Hầu hết danh sách trên trang của một đối tượng giữ nguyên thứ tự mà bạn sắp xếp, chẳng hạn như các sự kiện, tên, thuộc tính, địa chỉ, trích dẫn hoặc con cái của một gia đình. Ở chế độ chỉnh sửa, hãy chọn một hàng và di chuyển hàng đó bằng các nút lên và xuống, hoặc kéo hàng đó đến vị trí mới: bằng chuột, nhấn vào hàng và di chuyển hàng; trên màn hình cảm ứng, nhấn và giữ hàng cho đến khi hàng được nhấc lên. Nhấn Escape trong khi kéo để hủy. Các phương tiện trong thư viện có thể được sắp xếp lại theo cách tương tự, xem [Ảnh hồ sơ](../media/#profile-pictures).

## Người gốc

Người gốc là người mà các biểu đồ cây gia phả bắt đầu từ đó và là điểm bắt đầu mặc định cho các báo cáo. Xem [Đăng nhập lần đầu](../first-login/) để biết cách thiết lập.

:::note[Khác với Gramps Desktop]
Trong Gramps Desktop, Người gốc được lưu trong cơ sở dữ liệu cây gia phả, vì vậy đó là cùng một người đối với tất cả những ai mở cơ sở dữ liệu đó. Gramps Web không sử dụng thông tin này. Thay vào đó, Người gốc được lưu trong trình duyệt của bạn, riêng biệt cho từng cây: thông tin này không được chia sẻ với những người dùng khác và không đi theo bạn sang một trình duyệt hoặc thiết bị khác. Sau khi nhập một cây từ Gramps Desktop, hoặc khi bạn sử dụng Gramps Web trên một thiết bị khác, bạn phải thiết lập lại.
:::

## Thứ tự được khuyến nghị

Khi nhập thủ công một gia đình mới, thứ tự này giúp bạn tránh phải chuyển qua lại giữa các biểu mẫu:

1. **Địa điểm và nguồn.** Tạo các địa điểm bạn cần và, nếu bạn ghi lại nguồn, hãy tạo nguồn mà bạn đang sử dụng.
2. **Người.** Thêm những người cùng ngày tháng và địa điểm sinh, mất của họ. Cách nhanh nhất là thực hiện trong chế độ chỉnh sửa của biểu đồ Cây gia phả, chế độ này sẽ tạo các gia đình cho bạn – xem [Bắt đầu một cây mới](../start-tree/) và [Chỉnh sửa cây gia phả](../tree-edit/).
3. **Các sự kiện khác.** Mở một gia đình (ví dụ từ thẻ Quan hệ của một người) để thêm sự kiện kết hôn, và mở trang của một người để thêm các sự kiện khác.
4. **Trích dẫn.** Trong thẻ Trích dẫn nguồn của người, sự kiện hoặc đối tượng khác mà nguồn hỗ trợ, hãy thêm một trích dẫn mới, chọn nguồn và nhập trang.
5. **Ghi chú và phương tiện.** Đính kèm bản chép lại, ảnh và bản quét – xem [Thêm tệp phương tiện](../media/).

## Nhập ngày tháng

Ngày tháng được nhập dưới dạng các trường năm, tháng và ngày riêng biệt; bạn cũng có thể điền các trường này bằng bộ chọn ngày. Hãy bỏ qua những phần bạn không biết: chỉ riêng năm cũng là một ngày tháng hợp lệ.
Thay vì đoán một ngày cụ thể, hãy mô tả chính xác những gì bạn biết bằng cách chọn loại ngày tháng qua các chip phía trên các trường. Gợi ý bên dưới các chip giải thích loại đã chọn:

| Bạn biết gì | Loại | Ví dụ |
|---|---|---|
| Ngày tháng chính xác hoặc một phần của ngày tháng | Thông thường | 12 tháng 3 năm 1850, hoặc chỉ 1850 |
| Ngày tháng gần đúng | Khoảng | khoảng năm 1850 |
| Một giới hạn | Trước, Sau | trước năm 1900 |
| Ngày tháng nằm đâu đó trong một khoảng thời gian | Khoảng thời gian | từ năm 1850 đến năm 1855 (các trường “Sớm nhất” và “Muộn nhất”) |
| Một việc kéo dài trong một khoảng thời gian | Khoảng kéo dài | từ năm 1850 đến năm 1855 |

Đối với Khoảng kéo dài, một trong hai ngày tháng (“Từ” và “Đến”) có thể để trống, vì vậy “từ năm 1850” hoặc “đến năm 1855” là một Khoảng kéo dài chỉ có một ngày tháng.

Các trường **Chất lượng** và **Lịch** nằm dưới **Tùy chọn khác**, phần này sẽ tự mở khi ngày tháng sử dụng một trong hai trường đó. Chất lượng ghi lại cách bạn xác định ngày tháng: “Ước tính” cho một phỏng đoán có cơ sở, “Tính toán” cho một ngày tháng được suy ra từ thông tin khác, chẳng hạn như năm sinh được tính từ tuổi lúc qua đời.

:::caution[Ngày tháng khoảng và ngày tháng ước tính bao phủ 50 năm theo cả hai hướng]
Khi Gramps so sánh ngày tháng, Gramps coi ngày tháng có loại “khoảng” – và mọi ngày tháng có chất lượng “Ước tính” – là một khoảng kéo dài từ 50 năm trước đến 50 năm sau ngày tháng đã cho. Ví dụ, khi lọc danh sách Người để tìm những người sinh từ năm 1840 đến năm 1860, kết quả cũng tìm thấy một người sinh “khoảng năm 1880”, vì ngày tháng đó được coi là bao phủ khoảng thời gian từ năm 1830 đến năm 1930. Tương tự, “trước” và “sau” được coi là kéo dài đến 50 năm trước hoặc sau ngày tháng.

Điều này có thể dẫn đến các kết quả bất ngờ, vì vậy chỉ sử dụng “khoảng” và “Ước tính” khi bạn không thể thu hẹp ngày tháng hơn nữa. Nếu bạn biết một khoảng thời gian ngắn hơn, một Khoảng thời gian như “từ năm 1878 đến năm 1882” sẽ chính xác hơn.
:::

Lịch cho phép bạn nhập ngày tháng theo lịch được sử dụng trong bản ghi gốc, chẳng hạn như lịch Julian, thay vì tự chuyển đổi ngày tháng.
