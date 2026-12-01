---
title: Lịch sử sửa đổi
description: Cách xem lịch sử tất cả thay đổi đối với cây gia phả của bạn trong Gramps Web và hoàn tác chúng.
---

Chế độ xem lịch sử sửa đổi hiển thị tất cả chỉnh sửa đã được thực hiện đối với cây gia phả.

Chế độ xem danh sách hiển thị các chỉnh sửa được nhóm theo “giao dịch”. Một giao dịch là một nhóm gồm một hoặc nhiều thao tác thêm, xóa hoặc thay đổi đối tượng Gramps. Ví dụ: việc thêm một gia đình mới với hai người hiện có làm cha và mẹ sẽ tạo ra một giao dịch gồm một đối tượng gia đình được thêm và hai đối tượng người được sửa đổi (vì chúng chứa liên kết đến đối tượng gia đình mới).

Nhấp vào một giao dịch sẽ mở chế độ xem chi tiết giao dịch. Chế độ xem này chứa danh sách các thao tác thêm, xóa và cập nhật riêng lẻ theo đối tượng Gramps.

Chọn một thay đổi riêng lẻ sẽ mở chế độ xem biểu diễn JSON thô của đối tượng Gramps, trong đó các nội dung thêm và xóa lần lượt được đánh dấu màu xanh lá cây và đỏ. Một nút phía trên phần khác biệt sẽ đưa bạn thẳng đến trang riêng của đối tượng.

## Các lần sửa đổi của một đối tượng

Để xem lịch sử của một người, gia đình, sự kiện hoặc đối tượng cụ thể khác, hãy mở trang của đối tượng đó và chuyển sang tab **Lần sửa đổi**. Tab này liệt kê mọi thay đổi được thực hiện đối với đối tượng đó, với thay đổi mới nhất ở đầu, cùng loại thay đổi (đã thêm, đã cập nhật hoặc đã xóa), người thực hiện và thời điểm. Nhấp vào một mục sẽ mở giao dịch mà mục đó thuộc về, nơi bạn có thể kiểm tra phần khác biệt hoặc hoàn tác giao dịch.

Nhấp vào **Hiển thị thêm** để tải các mục cũ hơn; đối với những đối tượng có lịch sử rất dài, chỉ các lần sửa đổi gần đây nhất được hiển thị. Đối với các đối tượng được thay đổi lần cuối trước khi lịch sử sửa đổi được ghi lại, tab này chỉ hiển thị thời điểm thay đổi cuối cùng.

:::note
Tab Lần sửa đổi hiển thị với thành viên trở lên và yêu cầu Gramps Web API phiên bản 3.22 trở lên.
:::

## Hoàn tác một lần sửa đổi

Trên trang chi tiết giao dịch, nút **Hoàn tác** cho phép bạn đảo ngược giao dịch đó. Nhấp vào nút này sẽ kiểm tra xem thao tác hoàn tác có thể được thực hiện một cách an toàn hay không.

**Hoàn tác sạch** – nếu không có đối tượng nào bị ảnh hưởng bởi giao dịch được sửa đổi kể từ đó, thao tác hoàn tác có thể được thực hiện mà không có rủi ro. Một hộp thoại xác nhận sẽ được hiển thị và khi bạn nhấp vào **Hoàn tác**, giao dịch sẽ được đảo ngược.

**Yêu cầu cưỡng chế** – nếu một hoặc nhiều đối tượng bị ảnh hưởng đã được sửa đổi bởi một giao dịch mới hơn, không thể thực hiện hoàn tác sạch. Hộp thoại sẽ cảnh báo rằng việc cưỡng chế hoàn tác có thể dẫn đến sự không nhất quán dữ liệu, vì các thay đổi mới hơn phụ thuộc vào các đối tượng liên quan sẽ được giữ nguyên như hiện tại, mặc dù các đối tượng nền tảng đang được hoàn nguyên. Sau đó, bạn có thể hủy hoặc nhấp vào **Cưỡng chế hoàn tác** để vẫn tiếp tục.

Trong cả hai trường hợp, thao tác hoàn tác sẽ chạy dưới dạng tác vụ nền và chỉ báo tiến trình sẽ được hiển thị.
