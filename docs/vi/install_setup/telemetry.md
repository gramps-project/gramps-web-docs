---
title: Telemetry
description: Dữ liệu telemetry ẩn danh mà máy chủ Gramps Web gửi, lý do gửi và cách tắt.
---

Bắt đầu từ Gramps Web API phiên bản 3.2.0, theo mặc định Gramps Web gửi dữ liệu telemetry được ẩn danh hoàn toàn 24 giờ một lần đến một điểm cuối phân tích do nhóm Gramps Web kiểm soát. Trang này cung cấp thông tin về dữ liệu telemetry được thu thập, cách dữ liệu được sử dụng và cách tắt tính năng này nếu bạn muốn.

## Dữ liệu nào được thu thập?

Dữ liệu telemetry là một tải trọng JSON nhỏ có dạng sau:

```json
{
  "server_uuid": "c04325bfa7ae4578bcf134ec8fc046a7",
  "tree_uuid": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
  "timestamp": 1701234567,
}
```

Như bạn có thể tự kiểm tra [trong mã nguồn](https://github.com/gramps-project/gramps-web-api/blob/master/gramps_webapi/api/telemetry.py#L83-L87), các mã định danh máy chủ và cây là duy nhất đối với máy chủ và cây, nhưng không chứa bất kỳ thông tin nhận dạng cá nhân nào. `timestamp` là thời gian hiện tại dưới dạng dấu thời gian Unix

## Tại sao dữ liệu được thu thập?

Việc gửi một mã định danh duy nhất mỗi ngày cho phép nhóm Gramps Web theo dõi số lượng máy chủ duy nhất đang chạy Gramps Web và số lượng cây duy nhất đang được sử dụng.

Điều này rất quan trọng để hiểu tác động đến các dịch vụ bên ngoài được Gramps Web sử dụng, chẳng hạn như ô bản đồ.

## Dữ liệu được thu thập như thế nào?

Khi có yêu cầu được gửi đến máy chủ Gramps Web API của bạn, máy chủ sẽ kiểm tra xem telemetry có được gửi trong 24 giờ qua hay chưa (bằng cách kiểm tra một khóa trong bộ nhớ đệm cục bộ). Nếu chưa, tải trọng ở trên sẽ được gửi đến một điểm cuối ghi nhật ký dữ liệu.

Điểm cuối ghi nhật ký được lưu trữ trên Google Cloud Run và được triển khai trực tiếp từ một [kho lưu trữ mã nguồn mở](https://github.com/DavidMStraub/cloud-run-telemetry), vì vậy bạn có thể kiểm tra cách dữ liệu được xử lý.

## Dữ liệu sẽ được sử dụng như thế nào?

Trước hết, nhóm Gramps Web sẽ không sử dụng bất kỳ dữ liệu nào ngoài tải trọng đã được ẩn danh mà về mặt giả thuyết có thể được thu thập (chẳng hạn như địa chỉ IP của máy chủ).

Các mã định danh đã được ẩn danh và dấu thời gian được thu thập sẽ được tổng hợp để tạo ra các biểu đồ như:

- Số lượng cài đặt Gramps Web đang hoạt động theo thời gian
- Số lượng cây Gramps Web đang hoạt động theo thời gian

Các biểu đồ này sẽ được công bố trên trang tài liệu Gramps Web.

## Làm thế nào để tắt telemetry?

Vì dữ liệu thống kê hữu ích cho nhóm Gramps Web và chúng tôi đã đảm bảo rằng không có dữ liệu nhận dạng cá nhân nào được gửi, **chúng tôi sẽ rất cảm kích nếu bạn không tắt telemetry!**

Tuy nhiên, Gramps Web trao toàn quyền kiểm soát cho người dùng, vì vậy dĩ nhiên bạn có thể chọn tắt tính năng này nếu muốn.

Để thực hiện, bạn chỉ cần đặt tùy chọn cấu hình `DISABLE_TELEMETRY` thành `True` (ví dụ: đặt biến môi trường `GRAMPSWEB_DISABLE_TELEMETRY` thành `true` &ndash; xem [tài liệu cấu hình](../configuration/) để biết chi tiết).
