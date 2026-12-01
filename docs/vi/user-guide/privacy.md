---
title: Bản ghi riêng tư
description: 'Cách bản ghi riêng tư hoạt động trong Gramps Web: ai có thể xem chúng, cách đánh dấu bản ghi là riêng tư và những điều cần lưu ý.'
---

Bất kỳ bản ghi nào trong cây cũng có thể được đánh dấu là riêng tư. Cùng với [vai trò người dùng](../../install_setup/users/#user-roles), điều này quyết định ai xem được nội dung nào.

## Ai có thể xem nội dung nào

Gramps Web không bao giờ công khai: chỉ người dùng có tài khoản mới có thể xem bất kỳ nội dung nào. "Công khai" trong Gramps đơn giản có nghĩa là "không riêng tư", tức là mọi người dùng đã đăng nhập của cây đều có thể nhìn thấy.

| Vai trò | Bản ghi công khai | Bản ghi riêng tư |
|---|---|---|
| Khách | xem | – |
| Thành viên | xem | xem |
| Cộng tác viên | xem, thêm | xem, thêm |
| Biên tập viên, Chủ sở hữu, Quản trị viên | xem, thêm, chỉnh sửa, xóa | xem, thêm, chỉnh sửa, xóa |

Đối với khách, các bản ghi riêng tư không tồn tại: chúng bị loại khỏi các trang, danh sách, kết quả tìm kiếm, biểu đồ, báo cáo, bản xuất và câu trả lời của trợ lý AI. Điều này được thực thi tại nơi máy chủ đọc cơ sở dữ liệu, chứ không phải bằng cách ẩn nội dung trong ứng dụng, vì vậy khách cũng không thể truy cập dữ liệu riêng tư theo bất kỳ cách nào khác.

Các tài khoản chưa được phê duyệt (sau khi [tự đăng ký](../registration/)) hoàn toàn không thể đăng nhập.

Vì vậy, nếu họ hàng hoặc những người khác có tài khoản khách không nên xem một số thông tin nhất định, hãy đánh dấu thông tin đó là riêng tư. Nếu tất cả người dùng của một cây đều có thể xem mọi thứ, hãy cấp cho họ vai trò thành viên (hoặc cao hơn) và không cần đánh dấu bất kỳ nội dung nào là riêng tư.

## Người còn sống không tự động là riêng tư

Không có nội dung nào được tự động đặt thành riêng tư – kể cả những người vẫn còn sống. Dữ liệu của người còn sống vẫn hiển thị với khách cho đến khi bạn đánh dấu dữ liệu đó là riêng tư. Điều này cũng áp dụng cho các cây được nhập.

Để đặt những người có khả năng còn sống thành riêng tư trong Gramps Web:

1. Trong danh sách người, mở [bộ lọc nâng cao](../lists/#advanced-filter) và thêm điều kiện "Người có khả năng còn sống" (để trống ngày để sử dụng ngày hiện tại). Áp dụng bộ lọc.
2. Nhấp vào **Chọn**, đánh dấu hộp kiểm trong phần đầu trang và chọn **Chọn tất cả**.
3. Chọn thao tác **Quyền riêng tư** và đánh dấu các bản ghi là riêng tư.

"Người có khả năng còn sống" được ước tính dựa trên ngày tháng của người đó và người thân của họ. Những người không có ngày tháng có thể sử dụng được được xem là còn sống. Hãy kiểm tra kết quả và lưu ý rằng ước tính có thể thay đổi khi bạn bổ sung dữ liệu.

Việc đánh dấu một người là riêng tư sẽ ẩn người đó, nhưng không ẩn các sự kiện, ghi chú, phương tiện hoặc gia đình của họ – xem bên dưới. Gramps Desktop có thêm các công cụ để đặt quyền riêng tư cho nhiều bản ghi liên quan cùng lúc, mà bạn có thể sử dụng với [tiện ích bổ sung Sync](../../administration/sync/).

Những người qua đời sau đó cũng không tự động trở thành công khai. Việc bạn có muốn như vậy hay không là tùy bạn – nhiều nhà nghiên cứu thích giữ thông tin đã thu thập ở chế độ riêng tư trong một thời gian.

## Đọc các biểu tượng ổ khóa

Người dùng có thể xem dữ liệu riêng tư sẽ thấy một ổ khóa bên cạnh các mục riêng tư. Có hai loại:

- **Ổ khóa đặc** – bản ghi đó là riêng tư. Ví dụ, trên trang của một người, ổ khóa đặc bên cạnh một sự kiện có nghĩa là sự kiện đó là riêng tư, còn bên cạnh một người con có nghĩa là người con đó là riêng tư.
- **Ổ khóa viền** – chỉ *liên kết* là riêng tư, không phải bản ghi mà liên kết đó dẫn đến. Ví dụ, liên kết của một người đến một sự kiện có thể là riêng tư trong khi bản thân sự kiện là công khai. Khi đó, sự kiện bị ẩn khỏi trang của người đó nhưng vẫn hiển thị ở nơi khác, chẳng hạn như trên trang của những người tham gia khác hoặc trong danh sách sự kiện.

Nếu cả bản ghi và liên kết của bản ghi đều là riêng tư, ổ khóa đặc sẽ được hiển thị.

Sự phân biệt tương tự cũng áp dụng cho con cái (người con hoặc liên kết của người con đến gia đình), quan hệ, liên kết kho lưu trữ của một nguồn và phương tiện trong thư viện. Tên, thuộc tính, địa chỉ và URL thuộc về bản ghi của chúng và chỉ có ổ khóa đặc.

## Đặt nội dung thành riêng tư

Bạn cần có quyền chỉnh sửa để thay đổi quyền riêng tư.

- **Toàn bộ bản ghi**: mở trang của bản ghi, chuyển sang chế độ chỉnh sửa và nhấp vào nút ổ khóa trên thanh công cụ.
- **Một phần của bản ghi** – tên thay thế, thuộc tính, địa chỉ, URL, quan hệ, liên kết người con hoặc liên kết kho lưu trữ: mở hộp thoại chỉnh sửa của mục đó và bật công tắc **Riêng tư**. Tên chính không có công tắc này, vì nếu không người đó sẽ hiển thị là "Riêng tư".
- **Một sự kiện từ trang của một người hoặc gia đình**: hộp thoại chỉnh sửa của sự kiện có công tắc quyền riêng tư cho chính sự kiện đó. Nếu sự kiện được chia sẻ với những người khác, sự kiện chỉ có thể chỉnh sửa sau khi chọn **Chỉnh sửa cho mọi người**, vì sự kiện là riêng tư đối với tất cả họ.
- **Liên kết của một người đến một sự kiện**: trên trang sự kiện, mở hàng của người tham gia ở chế độ chỉnh sửa. Công tắc quyền riêng tư tại đó chỉ áp dụng cho liên kết của người tham gia đó, vì vậy sự kiện vẫn hiển thị với những người tham gia khác.
- **Một đối tượng phương tiện trong thư viện**: trong chế độ chỉnh sửa, nhấp vào ổ khóa ở góc của ô.
- **Nhiều bản ghi cùng lúc**: chọn chúng trong một danh sách và sử dụng thao tác **Quyền riêng tư**, xem [Danh sách](../lists/#tags-and-privacy).

Để kiểm tra những bản ghi nào trong một danh sách là riêng tư, hãy bật cột **Quyền riêng tư** trong bộ chọn cột của danh sách.

## Những điều cần lưu ý

- Việc đặt một bản ghi thành riêng tư không làm cho các bản ghi mà nó liên kết đến trở thành riêng tư. Nếu một người là riêng tư, các sự kiện của họ, những gia đình mà họ thuộc về và các ghi chú đính kèm họ vẫn hiển thị trừ khi chính các bản ghi đó là riêng tư. Hãy sử dụng bộ lọc nâng cao hoặc cột **Quyền riêng tư** để kiểm tra các bản ghi liên quan.
- Việc đặt một gia đình hoặc sự kiện thành riêng tư sẽ ẩn gia đình hoặc sự kiện đó, nhưng không ẩn những người trong đó.
- [Các kết quả trùng khớp DNA và dữ liệu Y-DNA](../dna-matches/#private-matches) có công tắc **Riêng tư** riêng trong hộp thoại của chúng.
- Các bản xuất và kho lưu trữ phương tiện được tạo bởi người dùng không thể xem dữ liệu riêng tư sẽ không chứa bản ghi hoặc tệp riêng tư.
- Quyền riêng tư là một tính năng của Gramps, vì vậy các bản ghi được đánh dấu là riêng tư trong Gramps Desktop cũng sẽ là riêng tư trong Gramps Web và ngược lại.
