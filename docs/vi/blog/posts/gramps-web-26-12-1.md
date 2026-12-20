---
title: 'Gramps Web 26.12.1: biểu đồ cây gia đình mới, bảng tác vụ và bản đồ nhiệt'
date: 2026-12-20
author: David Straub
description: Gramps Web 26.12.1 bổ sung biểu đồ tuổi thọ, biểu đồ hình quạt 2 chiều, biểu đồ mối quan hệ giữa hai người, bảng tác vụ nghiên cứu và bản đồ nhiệt về các địa điểm của bạn.
---

Vừa kịp cho kỳ nghỉ lễ, Gramps Web 26.12.1 bổ sung một số cách mới để xem cây gia đình của bạn: tuổi thọ của tổ tiên trên cùng một trục thời gian, biểu đồ hình quạt bao gồm bạn đời và con cái, cùng biểu đồ cho biết mối quan hệ giữa bất kỳ hai người nào.
Các tác vụ nghiên cứu có thể được hiển thị dưới dạng bảng, bản đồ có bản đồ nhiệt, và trang quản lý người dùng đã được thiết kế lại.

## Biểu đồ cây gia đình

### Tuổi thọ

![Biểu đồ tuổi thọ của George V, với các thanh biểu thị ông bà, cha mẹ và con cái của ông trên cùng một trục thời gian](/blog/gramps-web-26-12-1/lifespans.png)

Biểu đồ [Tuổi thọ](../../../../../user-guide/tree/#lifespans) mới hiển thị một người, tổ tiên và con cái của họ dưới dạng các thanh trên cùng một trục thời gian, được nhóm theo thế hệ.
Bạn có thể nhanh chóng thấy ai còn sống cùng thời, chẳng hạn như liệu một người có thể đã biết ông bà cố của mình hay không.
Các cuộc hôn nhân và ngày sinh của con cái được đánh dấu trên các thanh, cùng với tuổi của cha hoặc mẹ.
Khi một ngày tháng chỉ mang tính ước chừng hoặc bị thiếu, thanh sẽ mờ dần.
Biểu đồ này được đóng góp bởi [@sharst](https://github.com/sharst).

### Biểu đồ hình quạt 2 chiều

![Biểu đồ hình quạt 2 chiều của George V, với ba thế hệ tổ tiên tỏa ra phía trên ông và vợ ông là Mary xứ Teck cùng các con ở phía dưới](/blog/gramps-web-26-12-1/two-way-fan-chart.png)

Biểu đồ hình quạt hiện có thể hiển thị bạn đời và con cái của một người bên dưới các tổ tiên.
Để chuyển sang biểu đồ này, hãy đặt loại biểu đồ hình quạt thành **Biểu đồ hình quạt 2 chiều** trong [tùy chọn biểu đồ](../../../../../user-guide/tree/#fan-chart).
Tên trong cả hai loại biểu đồ hình quạt cũng được sắp xếp đều hơn và dễ đọc hơn.
Cả hai cải tiến đều được đóng góp bởi [@michaelarnauts](https://github.com/michaelarnauts).

### Mối quan hệ giữa hai người

![Đồ thị mối quan hệ nối George V và Nicholas II qua mẹ của họ, hai chị em Alexandra và Dagmar của Đan Mạch, cùng ông bà của họ là Christian IX và Louise xứ Hesse-Kassel](/blog/gramps-web-26-12-1/relationship.png)

Trong [đồ thị mối quan hệ](../../../../../user-guide/tree/#relationship-graph), giờ đây bạn có thể chọn người thứ hai để xem hai người được kết nối như thế nào.
Sau đó, biểu đồ chỉ hiển thị những người liên kết họ thông qua quan hệ huyết thống hoặc hôn nhân, hoặc chỉ thông qua họ hàng huyết thống.
Trên trang của một người, mối quan hệ với người gốc của bạn giờ đây liên kết đến biểu đồ này, vì vậy bạn có thể xem ý nghĩa đằng sau nhãn như “anh/chị/em họ đời thứ hai cách một thế hệ”.

Đồ thị mối quan hệ cũng dễ theo dõi hơn trong các gia đình lớn: các đường song song được tách xa nhau hơn, và các đường của những gia đình khác nhau có một khoảng hở nhỏ tại nơi chúng giao nhau.

## Bảng tác vụ

![Bảng tác vụ với các cột Mở, Đang thực hiện, Bị chặn và Hoàn tất, cùng các tác vụ nghiên cứu như “Tìm giấy chứng nhận lễ rửa tội của Mary xứ Teck” với thẻ, mức ưu tiên và thời gian tồn tại](/blog/gramps-web-26-12-1/task-board.png)

[Tác vụ nghiên cứu](../../../../../user-guide/tasks/#board-view) giờ đây có thể được hiển thị dưới dạng bảng với một cột cho mỗi trạng thái.
Kéo một tác vụ sang cột khác khi bạn bắt đầu thực hiện, gặp trở ngại hoặc hoàn tất tác vụ đó.
Danh sách vẫn còn đó và giờ đây nhóm các tác vụ theo trạng thái hoặc mức ưu tiên.
Bảng và danh sách được nhóm do [@Spenhouet](https://github.com/Spenhouet) đóng góp.

Các tác vụ đã hoàn tất giờ đây sẽ bị ẩn sau 14 ngày kể từ lần thay đổi cuối cùng, trong danh sách và trên bảng.
Chúng không bị xóa: bạn có thể hiển thị lại chúng bất kỳ lúc nào, hoặc [thay đổi số ngày hay tắt tính năng này](../../../../../user-guide/tasks/#hidden-done-tasks).

## Bản đồ nhiệt

![Bản đồ nhiệt về các địa điểm ở Anh và Ireland, với nhiều sự kiện nhất xung quanh London và Windsor, cùng bộ chuyển lớp với các cài đặt về kích thước và cường độ](/blog/gramps-web-26-12-1/heat-map.png)

Trong một cây lớn, hàng trăm điểm đánh dấu trên bản đồ khiến bạn khó biết phần lớn cuộc đời gia đình mình diễn ra ở đâu.
[Bản đồ nhiệt](../../../../../user-guide/map/#heat-map) thể hiện điều này dựa trên số sự kiện tại mỗi địa điểm.
Tính năng này hoạt động cùng với các bộ lọc và thanh trượt thời gian, vì vậy bạn có thể theo dõi cách một gia đình di chuyển qua các thế kỷ, hoặc chỉ xem tổ tiên của một người.
Bản đồ nhiệt cũng được đóng góp bởi [@Spenhouet](https://github.com/Spenhouet).

## Quản lý người dùng

![Trang quản lý người dùng với một tài khoản đang chờ duyệt phía trên danh sách người dùng, những người được hiển thị cùng ảnh hoặc chữ cái viết tắt, địa chỉ email, vai trò và người được liên kết](/blog/gramps-web-26-12-1/manage-users.png)

Trang [quản lý người dùng](../../../../../administration/users/) đã được thiết kế lại.
Các tài khoản mới đang chờ phê duyệt giờ đây được liệt kê riêng ở trên cùng, vì vậy bạn không còn phải tìm chúng giữa tất cả người dùng.
Danh sách hiển thị người trong cây mà mỗi tài khoản được liên kết, có thể được sắp xếp và sử dụng được trên điện thoại.

## Các cải tiến khác

- **Tùy chọn báo cáo rõ ràng hơn.** Mỗi tùy chọn giờ đây hiển thị tên riêng. Trước đây, các báo cáo như biểu đồ thống kê hiển thị cùng một văn bản trợ giúp bên cạnh nhiều tùy chọn.
- **Tên đối tượng vẫn dễ đọc trong các danh sách**, chẳng hạn như trên bảng điều khiển, khi một đối tượng có nhiều thẻ.
- **Đã sửa các mối quan hệ.** Các tổ tiên trực hệ, từ ông bà cố trở lên, không còn bị gắn nhãn là họ hàng kế nữa.
- **Các ngày không chắc chắn trên dòng thời gian** giờ đây được xử lý chính xác khi bạn giới hạn dòng thời gian trong một khoảng thời gian.
- **Các cây rất lớn** với hơn khoảng 330.000 đối tượng có thể được nhập lại mà không còn gặp lỗi từ chỉ mục tìm kiếm.

## Lưu ý dành cho quản trị viên

**Chúng tôi khuyến nghị nâng cấp tất cả máy chủ, vì Gramps Web API 3.27.2 bao gồm các bản sửa lỗi cho hai vấn đề bảo mật:**

- Người chỉnh sửa có thể sử dụng báo cáo để đọc các tệp hình ảnh [bên ngoài thư mục phương tiện](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784). Các tệp phương tiện trong S3 hoặc dịch vụ lưu trữ đối tượng khác không bị lộ. Hình ảnh trong [báo cáo](../../../../../user-guide/reports/#running-a-report) chưa bao giờ được hỗ trợ chính thức và các tùy chọn hình ảnh đã bị xóa.
- Các tệp HTML đã tải lên có thể [chạy tập lệnh trong trình duyệt](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc) của người dùng mở chúng. Các tệp HTML và hình ảnh SVG giờ đây được tải xuống thay vì mở.

Với thiết lập Docker tiêu chuẩn, không cần thêm bước nâng cấp nào. Nếu bạn chạy ứng dụng và API riêng biệt, hãy nâng cấp cả hai.

## Lời cảm ơn

Xin chân thành cảm ơn tất cả mọi người đã đóng góp mã cho bản phát hành này:
[@jat255](https://github.com/jat255) (đóng góp lần đầu),
[@michaelarnauts](https://github.com/michaelarnauts) (đóng góp lần đầu),
[@sharst](https://github.com/sharst) và
[@Spenhouet](https://github.com/Spenhouet) (đóng góp lần đầu),
cùng tất cả những người dịch trên [Weblate](https://hosted.weblate.org/projects/gramps-project/) đã giúp Gramps Web luôn khả dụng bằng rất nhiều ngôn ngữ.

## Tất cả thay đổi

Danh sách đầy đủ các thay đổi, kèm liên kết đến mọi yêu cầu kéo, có trong [ghi chú phát hành trên GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1).
