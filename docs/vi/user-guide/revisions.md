---
title: Lịch sử sửa đổi
description: Cách xem lịch sử tất cả thay đổi đối với cây gia phả của bạn trong Gramps Web và hoàn tác chúng.
---

Chế độ xem lịch sử sửa đổi hiển thị tất cả chỉnh sửa đã được thực hiện đối với cây gia phả.

Chế độ xem danh sách hiển thị các chỉnh sửa được nhóm theo "giao dịch". Một giao dịch là một nhóm gồm một hoặc nhiều thao tác thêm, xóa hoặc thay đổi đối với các đối tượng Gramps. Ví dụ: khi thêm một gia đình mới với hai người hiện có làm cha và mẹ, hệ thống sẽ tạo một giao dịch gồm một đối tượng gia đình được thêm và hai đối tượng người được sửa đổi (vì chúng chứa liên kết đến đối tượng gia đình mới).

Danh sách có thể được lọc theo ngày và người dùng. Bộ lọc người dùng chỉ xuất hiện khi có ít nhất hai người dùng đã thực hiện thay đổi và yêu cầu Gramps Web API phiên bản 3.27 trở lên.

Nhấp vào một giao dịch sẽ mở chế độ xem chi tiết giao dịch. Chế độ xem này chứa danh sách các thao tác thêm, xóa và cập nhật riêng lẻ theo đối tượng Gramps.

Chọn một thay đổi riêng lẻ sẽ hiển thị các trường đã thay đổi. **JSON** bên dưới các trường này hiển thị biểu diễn JSON thô của đối tượng, trong đó các nội dung thêm và xóa được đánh dấu lần lượt bằng màu xanh lá cây và đỏ. Một nút phía trên các thay đổi đưa bạn thẳng đến trang riêng của đối tượng.

## Các bản sửa đổi của một đối tượng

Để xem lịch sử của một người, gia đình, sự kiện hoặc đối tượng cụ thể khác, hãy mở trang của đối tượng đó và chuyển sang tab **Các bản sửa đổi**. Tab này liệt kê mọi thay đổi được thực hiện đối với đối tượng, với thay đổi mới nhất ở đầu danh sách, cùng loại thay đổi (đã thêm, đã cập nhật hoặc đã xóa), người dùng thực hiện thay đổi và thời điểm thay đổi. Nhấp vào một mục sẽ mở giao dịch mà mục đó thuộc về, tại đây bạn có thể kiểm tra phần khác biệt hoặc hoàn tác giao dịch.

Nhấp vào **Hiển thị thêm** để tải các mục cũ hơn; đối với những đối tượng có lịch sử rất dài, chỉ các bản sửa đổi gần đây nhất được hiển thị. Đối với những đối tượng được thay đổi lần cuối trước khi lịch sử sửa đổi được ghi lại, tab chỉ hiển thị thời điểm của thay đổi gần nhất.

:::note
Tab Các bản sửa đổi hiển thị với thành viên trở lên và yêu cầu Gramps Web API phiên bản 3.22 trở lên.
:::

## Hoàn tác một bản sửa đổi

Trên trang chi tiết giao dịch, nút **Hoàn tác** cho phép bạn đảo ngược giao dịch đó. Khi nhấp vào nút này, hệ thống sẽ kiểm tra xem có thể thực hiện việc hoàn tác một cách an toàn hay không.

**Hoàn tác an toàn** – nếu không có đối tượng nào bị ảnh hưởng bởi giao dịch được sửa đổi kể từ đó, việc hoàn tác có thể được thực hiện mà không có rủi ro. Một hộp thoại xác nhận sẽ hiển thị và khi nhấp vào **Hoàn tác**, giao dịch sẽ được đảo ngược.

**Yêu cầu bắt buộc** – nếu một hoặc nhiều đối tượng bị ảnh hưởng đã được sửa đổi trong một giao dịch sau đó, không thể hoàn tác an toàn. Hộp thoại cảnh báo rằng việc buộc hoàn tác có thể dẫn đến sự không nhất quán dữ liệu, vì các thay đổi sau đó phụ thuộc vào các đối tượng liên quan sẽ được giữ nguyên, mặc dù các đối tượng cơ sở đang được hoàn nguyên. Sau đó, bạn có thể hủy hoặc nhấp vào **Buộc hoàn tác** để tiếp tục.

Trong cả hai trường hợp, việc hoàn tác được chạy dưới dạng tác vụ nền và một chỉ báo tiến trình sẽ hiển thị.
