---
title: Cách Gramps tổ chức dữ liệu
description: Cách Gramps và Gramps Web tổ chức cây gia phả dưới dạng những người, gia đình, sự kiện, địa điểm và nguồn được liên kết với nhau, cũng như cách nhập ngày tháng.
---

Gramps Web lưu trữ cây gia phả không phải dưới dạng biểu đồ, mà dưới dạng các đối tượng riêng biệt – người, gia đình, sự kiện, địa điểm, nguồn, v.v. – được liên kết với nhau. Khi bạn hiểu cách các đối tượng này kết nối với nhau, việc nhập dữ liệu sẽ trở nên dễ đoán: bất kỳ thứ gì bạn muốn liên kết đều phải tồn tại trước.

Gramps Web sử dụng cùng một mô hình dữ liệu như Gramps Desktop, vì vậy mọi nội dung trên trang này đều áp dụng cho cả hai.

## Các khối cấu thành

| Đối tượng | Đại diện cho | Ví dụ |
|---|---|---|
| Person | Một cá nhân | Bạn, bà của bạn |
| Family | Một cặp đôi, con cái của họ hoặc cả hai | Bố mẹ và con cái của bạn |
| Event | Một sự việc đã xảy ra, có ngày tháng và địa điểm | Sinh, kết hôn, điều tra dân số, di cư |
| Place | Một địa điểm địa lý | Một ngôi làng, một giáo xứ, một quốc gia |
| Source | Một tài liệu hoặc tập hợp thông tin | Sổ đăng ký giáo xứ, tài liệu điều tra dân số, một cuốn sách |
| Citation | Một tham chiếu cụ thể trong một nguồn | Trang 12, mục 3 trong sổ đăng ký giáo xứ |
| Repository | Nơi lưu giữ một nguồn | Một kho lưu trữ, thư viện, trang web |
| Note | Văn bản tự do | Bản chép lại, ghi chú nghiên cứu |
| Media object | Một tệp | Ảnh, giấy chứng nhận được quét |

Mỗi loại đối tượng có danh sách riêng trong Gramps Web, xem [Danh sách](../lists/).

## Người và gia đình

Cha mẹ và con cái không được liên kết trực tiếp với nhau mà thông qua một **gia đình**. Một gia đình có tối đa hai người bạn đời và số lượng con bất kỳ:

- Bạn, bố mẹ của bạn được liên kết với nhau thông qua gia đình mà trong đó bạn là con.
- Anh chị em của bạn là những người con khác của cùng gia đình đó.
- Bạn và vợ/chồng của bạn tạo thành một gia đình khác, trong đó hai bạn là người bạn đời, cùng với các con của mình.

Một người có thể là con trong một gia đình và là bạn đời trong nhiều gia đình. Mỗi người con có một mối quan hệ với từng cha mẹ, chẳng hạn như ruột, nhận nuôi hoặc con riêng, và mỗi gia đình có một loại mối quan hệ, chẳng hạn như kết hôn hoặc kết hợp dân sự.

Đây là lý do "thêm cha mẹ" cho một người có nghĩa là thêm người đó làm con vào một gia đình – thao tác mà [biểu đồ cây](../tree-edit/) thực hiện cho bạn trong một bước.

## Sự kiện

Việc sinh, chết hoặc kết hôn không phải là một trường của một người mà là một **sự kiện** riêng, có loại, ngày tháng, địa điểm và mô tả. Người được liên kết với một sự kiện bằng một **vai trò**: người có sự kiện sinh là "Chính", trong khi một người khác có thể được liên kết với cùng sự kiện đó với vai trò nhân chứng.

Các sự kiện liên quan đến một cặp đôi, chẳng hạn như kết hôn, thuộc về gia đình thay vì thuộc về một trong hai người bạn đời. Một sự kiện cũng có thể được chia sẻ bởi nhiều người – ví dụ, một hồ sơ điều tra dân số liệt kê cả một hộ gia đình – thay vì được nhập một lần cho mỗi người.

Điều này ảnh hưởng đến việc chỉnh sửa. Bản thân sự kiện – loại, ngày tháng, địa điểm và mô tả – giống nhau đối với tất cả những người được liên kết với sự kiện đó, vì vậy việc chỉnh sửa một sự kiện được chia sẻ từ trang của một người sẽ thay đổi sự kiện đó cho tất cả họ. Do đó, hộp thoại chỉnh sửa sẽ liệt kê những người tham gia khác trước, và các trường chỉ có thể chỉnh sửa sau khi chọn **Chỉnh sửa cho mọi người**. Những gì thuộc về liên kết của một người với sự kiện – vai trò, cùng các trích dẫn, ghi chú và thuộc tính chỉ áp dụng cho người đó – được chỉnh sửa trên trang của sự kiện, trong thẻ **Người tham gia** ở chế độ chỉnh sửa. Tại đó, bạn cũng có thể thêm và xóa người tham gia. Ví dụ, vai trò cha/mẹ đỡ đầu và ghi chú "ký bằng dấu" thuộc về liên kết của cha/mẹ đỡ đầu với lễ rửa tội, không thuộc về bản thân lễ rửa tội.

Điều tương tự cũng áp dụng cho các phần khác của một hồ sơ. Tên, thuộc tính, địa chỉ, mối liên hệ, liên kết giữa một người con và gia đình của họ, và liên kết đến một đối tượng phương tiện có thể có các trích dẫn và ghi chú riêng – ví dụ, một trích dẫn cho tên chỉ được tìm thấy trong một nguồn. Hãy thêm chúng trong hộp thoại chỉnh sửa của hàng đó; đối với liên kết phương tiện, hãy dùng biểu tượng bút chì trên ô của nó trong thư viện.

## Các đối tượng được chia sẻ: địa điểm và nguồn

Địa điểm, nguồn, trích dẫn, kho lưu trữ, ghi chú và đối tượng phương tiện tồn tại độc lập, và bất kỳ số lượng đối tượng nào khác cũng có thể tham chiếu đến cùng một đối tượng. Điều này dẫn đến một số hệ quả:

- **Tạo một lần, chọn nhiều lần.** Ngôi làng nơi mười tổ tiên của bạn được sinh ra chỉ là một địa điểm, được chọn trong mười sự kiện sinh. Nếu bạn sửa tên hoặc tọa độ của địa điểm đó, thay đổi sẽ áp dụng ở mọi nơi.
- **Tạo trước khi chọn.** Các biểu mẫu trong Gramps Web chọn những địa điểm và nguồn đã tồn tại. Trước tiên, hãy tạo địa điểm hoặc nguồn mới bằng nút **+** (Thêm) trên thanh ứng dụng phía trên.
- **Địa điểm được lồng ghép.** Một địa điểm có thể nằm trong một địa điểm lớn hơn – một ngôi làng nằm trong một huyện, huyện nằm trong một quốc gia – vì vậy bạn không phải lặp lại toàn bộ hệ thống phân cấp cho từng ngôi làng.
- **Nguồn và trích dẫn là những thứ riêng biệt.** Một nguồn là toàn bộ sổ đăng ký giáo xứ; một trích dẫn là mục cụ thể hỗ trợ cho một sự kiện, cùng với trang, ngày tháng và mức độ tin cậy của bạn đối với mục đó. Nhiều trích dẫn có thể trỏ đến cùng một nguồn.

Nếu bạn vô tình tạo cùng một địa điểm hoặc nguồn hai lần, bạn có thể [gộp các bản trùng lặp](../lists/#merge).

## Chỉnh sửa trang của một đối tượng

Trên trang của một nguồn, kho lưu trữ hoặc đối tượng phương tiện, hãy nhấp vào tiêu đề ở chế độ chỉnh sửa để thay đổi tiêu đề đó (đối với đối tượng phương tiện là mô tả của đối tượng). Nhấn Enter, nhấp vào ✓ hoặc nhấp vào nơi khác để lưu; nhấn Escape hoặc nhấp vào ✕ để hủy.

Hầu hết danh sách trên trang của một đối tượng đều giữ thứ tự mà bạn sắp xếp, chẳng hạn như các sự kiện, tên, thuộc tính, địa chỉ, trích dẫn hoặc con cái của một gia đình. Ở chế độ chỉnh sửa, hãy chọn một hàng và di chuyển hàng đó bằng các nút lên và xuống, hoặc kéo hàng đến vị trí mới: bằng chuột, nhấn vào hàng và di chuyển hàng; trên màn hình cảm ứng, nhấn và giữ hàng cho đến khi hàng được nhấc lên. Nhấn Escape trong khi kéo để hủy. Phương tiện trong thư viện có thể được sắp xếp lại theo cách tương tự, xem [Ảnh hồ sơ](../media/#profile-pictures).

## Người chính

Người chính là người mà các biểu đồ cây gia phả bắt đầu từ đó và là điểm bắt đầu mặc định cho các báo cáo. Xem [Đăng nhập lần đầu](../first-login/) để biết cách thiết lập.

:::note[Khác với Gramps Desktop]
Trong Gramps Desktop, Người chính được lưu trong cơ sở dữ liệu cây gia phả, vì vậy người này giống nhau đối với mọi người mở cơ sở dữ liệu đó. Gramps Web không sử dụng thông tin này. Thay vào đó, Người chính được lưu trong trình duyệt của bạn, riêng biệt cho từng cây: thông tin này không được chia sẻ với những người dùng khác và không theo bạn sang trình duyệt hoặc thiết bị khác. Sau khi nhập một cây từ Gramps Desktop, hoặc khi bạn sử dụng Gramps Web trên một thiết bị khác, bạn phải thiết lập lại.
:::

## Thứ tự được khuyến nghị

Khi nhập thủ công một gia đình mới, thứ tự này giúp bạn tránh phải chuyển đi chuyển lại giữa các biểu mẫu:

1. **Địa điểm và nguồn.** Tạo những địa điểm bạn cần và, nếu bạn ghi lại các nguồn, hãy tạo nguồn mà bạn đang sử dụng.
2. **Người.** Thêm những người cùng với ngày tháng và địa điểm sinh, chết của họ. Cách nhanh nhất là thực hiện trong chế độ chỉnh sửa của biểu đồ Cây gia phả, chế độ này sẽ tạo các gia đình cho bạn – xem [Bắt đầu một cây mới](../start-tree/) và [Chỉnh sửa cây gia phả](../tree-edit/).
3. **Các sự kiện khác.** Mở một gia đình (ví dụ từ thẻ Mối quan hệ của một người) để thêm sự kiện kết hôn, và mở trang của một người để thêm các sự kiện khác.
4. **Trích dẫn.** Trong thẻ Trích dẫn nguồn của người, sự kiện hoặc đối tượng khác được một nguồn hỗ trợ, hãy thêm một trích dẫn mới, chọn nguồn và nhập trang.
5. **Ghi chú và phương tiện.** Đính kèm bản chép lại, ảnh và bản quét – xem [Thêm tệp phương tiện](../media/).

## Nhập ngày tháng

Ngày tháng được nhập dưới dạng các trường năm, tháng và ngày riêng biệt; bạn cũng có thể điền các trường này bằng bộ chọn ngày. Bỏ qua những phần bạn không biết: chỉ nhập năm cũng là một ngày tháng hợp lệ.
Thay vì đoán một ngày chính xác, hãy mô tả những gì bạn thực sự biết bằng cách chọn loại ngày tháng với các nút phía trên các trường. Gợi ý bên dưới các nút giải thích loại đã chọn:

| Điều bạn biết | Loại | Ví dụ |
|---|---|---|
| Ngày tháng chính xác hoặc một phần của ngày tháng | Thông thường | 12 tháng 3 năm 1850 hoặc chỉ 1850 |
| Ngày tháng gần đúng | Khoảng | khoảng năm 1850 |
| Một giới hạn | Trước, Sau | trước năm 1900 |
| Ngày tháng nằm trong một khoảng thời gian | Khoảng thời gian | giữa năm 1850 và 1855 (các trường "Sớm nhất" và "Muộn nhất") |
| Một điều kéo dài trong một khoảng thời gian | Khoảng kéo dài | từ năm 1850 đến năm 1855 |

Đối với Khoảng kéo dài, một trong hai ngày tháng ("Từ" và "Đến") có thể để trống, vì vậy "từ năm 1850" hoặc "đến năm 1855" là Khoảng kéo dài chỉ có một ngày tháng.

Các trường **Chất lượng** và **Lịch** nằm dưới **Tùy chọn khác**, phần này tự mở khi ngày tháng sử dụng một trong hai trường đó. Chất lượng ghi lại cách bạn xác định ngày tháng: "Ước tính" cho một phỏng đoán có cơ sở, "Tính toán" cho ngày tháng được suy ra từ thông tin khác, chẳng hạn như năm sinh được tính từ tuổi khi chết.

:::caution[Ngày tháng gần đúng và ngày tháng ước tính bao phủ 50 năm theo mỗi hướng]
Khi Gramps so sánh ngày tháng, chương trình coi ngày tháng thuộc loại "khoảng" – và bất kỳ ngày tháng nào có chất lượng "Ước tính" – là một khoảng kéo dài từ 50 năm trước đến 50 năm sau ngày tháng đã cho. Ví dụ, việc lọc danh sách Người để tìm những người sinh từ năm 1840 đến 1860 cũng sẽ tìm thấy một người sinh "khoảng năm 1880", vì ngày tháng đó được coi là bao phủ từ năm 1830 đến năm 1930. Tương tự, "trước" và "sau" được coi là kéo dài tối đa 50 năm trước hoặc sau ngày tháng.

Điều này có thể dẫn đến kết quả bất ngờ, vì vậy chỉ sử dụng "khoảng" và "Ước tính" khi bạn không thể thu hẹp ngày tháng hơn nữa. Nếu bạn biết một khoảng thời gian ngắn hơn, một Khoảng thời gian như "giữa năm 1878 và 1882" sẽ chính xác hơn.
:::

Lịch cho phép bạn nhập ngày tháng theo lịch được sử dụng trong hồ sơ gốc, chẳng hạn như lịch Julian, thay vì tự chuyển đổi ngày tháng.
