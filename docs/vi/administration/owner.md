---
title: Tạo tài khoản cho chủ cây phả hệ
description: Cách tạo tài khoản quản trị viên hoặc chủ cây phả hệ đầu tiên của một phiên bản Gramps Web mới, cho thiết lập một cây và nhiều cây.
---

Trước khi có thể bắt đầu sử dụng Gramps Web, bạn cần tạo tài khoản cho chủ cây phả hệ. Nếu chưa có tài khoản người dùng nào cho một cây nhất định, một biểu mẫu sẽ được hiển thị để tạo tài khoản. Biểu mẫu phụ thuộc vào việc máy chủ được thiết lập cho một cây hay nhiều cây.

## Thiết lập một cây: tạo tài khoản quản trị viên

Trên máy chủ có thiết lập một cây, khi chưa có tài khoản người dùng nào, việc mở Gramps Web sẽ hiển thị biểu mẫu để tạo tài khoản quản trị viên. Người dùng quản trị viên vừa là chủ sở hữu của cây (duy nhất), vừa là quản trị viên của hệ thống. Biểu mẫu cũng cho phép thiết lập cấu hình e-mail cần thiết cho các thông báo qua e-mail (ví dụ: đặt lại mật khẩu người dùng). Nếu cấu hình e-mail đã được thêm thông qua tệp cấu hình hoặc các biến môi trường trên máy chủ, bạn có thể để trống phần này của biểu mẫu.

Bạn phải nhập mật khẩu hai lần; chỉ có thể gửi biểu mẫu khi cả hai lần nhập khớp nhau.

Nếu phiên bản này đã được thiết lập, việc mở địa chỉ của biểu mẫu sẽ hiển thị thông báo yêu cầu bạn đăng nhập bằng một tài khoản hiện có.

## Thiết lập nhiều cây: tạo tài khoản quản trị viên

Trong thiết lập nhiều cây, biểu mẫu tạo tài khoản quản trị viên tương tự sẽ được hiển thị nếu chưa có người dùng nào tồn tại *trong bất kỳ cây nào*, tức là khi máy chủ vừa được tạo.

## Thiết lập nhiều cây: tạo tài khoản chủ cây phả hệ

Trong thiết lập nhiều cây, mỗi người dùng được liên kết với một cây duy nhất. Ngay cả khi đã có người dùng trong các cây khác, bạn vẫn có thể tạo chủ cây phả hệ trong giao diện web nếu *cây này* chưa có chủ sở hữu.

Tuy nhiên, biểu mẫu tạo chủ sở hữu sẽ không tự động được hiển thị trên trang chủ Gramps Web, vốn giống nhau cho tất cả các cây. Thay vào đó, bạn có thể truy cập biểu mẫu tại `https://my-gramps-instance/firstrun/my-tree-id`, trong đó `https://my-gramps-instance` là địa chỉ cơ sở của bản cài đặt Gramps Web của bạn và `my-tree-id` là ID của cây.

Quy trình khả thi để quản trị viên trang web tạo một cây mới là

- Tạo một cây thông qua REST API, lấy ID cây của cây mới
- Chia sẻ liên kết đến biểu mẫu tạo chủ sở hữu, kèm ID cây phù hợp, với chủ cây phả hệ tương lai

Biểu mẫu tạo chủ cây phả hệ tương tự như biểu mẫu tạo quản trị viên được mô tả ở trên, ngoại trừ việc biểu mẫu này không cho phép thay đổi cấu hình e-mail (chỉ quản trị viên mới được phép thay đổi).
