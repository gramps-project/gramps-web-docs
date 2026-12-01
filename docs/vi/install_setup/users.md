---
title: Hệ thống người dùng
description: Các quyền của từng vai trò người dùng trong Gramps Web và cách quản trị viên máy chủ quản lý người dùng trên dòng lệnh.
---

Gramps Web không được thiết kế để cung cấp quyền truy cập công khai trên internet mà chỉ dành cho người dùng đã xác thực. Chủ sở hữu trang web có thể tạo tài khoản người dùng thông qua dòng lệnh hoặc giao diện web, hoặc người dùng có thể tự đăng ký rồi chờ chủ sở hữu trang web phê duyệt.

## Vai trò người dùng

Các vai trò người dùng sau đây hiện được định nghĩa.

Vai trò | ID vai trò | Quyền
-----|---------|------------
Khách | 0 | Xem các đối tượng không riêng tư
Thành viên | 1 | Khách + xem các đối tượng riêng tư
Cộng tác viên* | 2 | Thành viên + thêm đối tượng
Biên tập viên | 3 | Cộng tác viên + chỉnh sửa và xóa đối tượng
Chủ sở hữu | 4 | Biên tập viên + quản lý người dùng
Quản trị viên | 5 | Chủ sở hữu + chỉnh sửa các cây khác trong thiết lập nhiều cây

Việc một bản ghi có riêng tư hay không được thiết lập cho từng bản ghi, xem [Bản ghi riêng tư](../../user-guide/privacy/). Theo mặc định, không có gì là riêng tư, kể cả những người còn sống.

\* Lưu ý rằng vai trò "Cộng tác viên" hiện chỉ được hỗ trợ một phần; ví dụ, không thể thêm các đối tượng gia đình vì thao tác này ngụ ý sửa đổi các đối tượng người Gramps cơ sở của các thành viên gia đình. Bạn nên sử dụng các vai trò khác bất cứ khi nào có thể.

## Cấu hình những người có thể sử dụng trò chuyện AI

Nếu bạn đã [cấu hình trò chuyện AI](../chat/), bạn sẽ thấy tùy chọn tại đây để chọn những nhóm người dùng được phép sử dụng tính năng trò chuyện.

## Quản lý người dùng

Có hai cách để quản lý người dùng:

- Với quyền chủ sở hữu thông qua giao diện web
- Trên dòng lệnh của máy chủ

Tài khoản chủ sở hữu cần thiết để truy cập ứng dụng web lần đầu có thể được thêm trong trình hướng dẫn bắt đầu, trình hướng dẫn này sẽ tự động khởi chạy khi bạn truy cập Gramps Web với cơ sở dữ liệu người dùng trống.

### Quản lý người dùng trên dòng lệnh

Khi sử dụng [Docker Compose](../deployment/), lệnh cơ bản là

```bash
docker compose run grampsweb python3 -m gramps_webapi user COMMAND [ARGS]
```

`COMMAND` có thể là `add`, `set-password` hoặc `delete`. Sử dụng `--help` cho `[ARGS]` để hiển thị cú pháp và các tùy chọn cấu hình có thể có.

`set-password NAME` đặt mật khẩu mới cho người dùng hiện có mà không cần mật khẩu cũ, chẳng hạn khi không ai có thể đăng nhập nữa và email chưa được thiết lập để đặt lại mật khẩu (Gramps Web API 3.26+). Lệnh này yêu cầu nhập mật khẩu hai lần mà không hiển thị mật khẩu, vì vậy mật khẩu sẽ không xuất hiện trong lịch sử shell. Tất cả các phiên của người dùng sẽ bị kết thúc.

### Phê duyệt người dùng tự đăng ký

Khi một người dùng tự đăng ký, bạn không cấp quyền truy cập ngay lập tức cho họ. Một email sẽ được gửi cho chủ sở hữu cây về việc đăng ký người dùng mới và một email yêu cầu xác nhận địa chỉ email sẽ được gửi cho người dùng. Việc xác nhận thành công địa chỉ email sẽ thay đổi vai trò của người dùng từ `unconfirmed` thành `disabled`. Khi tài khoản người dùng đang ở một trong hai vai trò này, người dùng không thể đăng nhập. Chủ sở hữu cây phải xem xét yêu cầu của người dùng và chỉ định cho người dùng một vai trò phù hợp trước khi họ được phép đăng nhập.
