---
title: Plugin
description: Cách chủ sở hữu cây cài đặt, cập nhật và gỡ bỏ plugin Gramps Web, và lý do mỗi người dùng phải bật chúng.
---

Plugin mở rộng Gramps Web với các tính năng bổ sung. [Danh sách plugin](../../plugins/) cho biết những plugin nào hiện có. Chủ sở hữu cây cài đặt chúng cho cây của mình trong **Cài đặt > Plugin**.

:::note[Nếu bạn không thấy Plugin trong phần cài đặt]
Người vận hành máy chủ của bạn có thể đã [tắt plugin](../../install_setup/frontend-config/#plugins). Cho đến Gramps Web 26.12.1, plugin bị tắt trừ khi `pluginsEnabled` được đặt thành `true`.
:::

## Trước khi bạn cài đặt plugin

Plugin chạy với các quyền của người sử dụng nó: plugin có thể đọc, thay đổi và xóa mọi thứ mà người đó có quyền thực hiện, bao gồm cả các hồ sơ riêng tư.

Plugin là phần mềm bên thứ ba, được phát triển độc lập với Gramps Web. Một người duy trì Gramps Web sẽ xem xét plugin trước khi plugin được liệt kê lần đầu, nhưng không xem xét từng phiên bản mới. Chỉ cài đặt các plugin mà bạn tin cậy; mã nguồn của chúng được liên kết trong danh sách.

## Mỗi người dùng bật plugin

Cài đặt một plugin giúp plugin đó khả dụng với mọi người trong cây, nhưng plugin chỉ chạy đối với những người dùng đồng ý sử dụng. Bạn đồng ý bằng cách cài đặt plugin; những người khác phải bật **Tải** trong **Cài đặt > Plugin**.

Lựa chọn này áp dụng cho một trình duyệt, vì vậy bạn phải thực hiện lại trên thiết bị khác. Lựa chọn này cũng áp dụng cho một phiên bản: sau khi cập nhật làm thay đổi mã của plugin, người dùng phải bật lại **Tải**.

Để thêm các trang của plugin vào menu chính cho mọi người, hãy bật **Hiển thị trong menu**. Những người dùng không tải plugin sẽ không nhìn thấy các trang đó.

## Cập nhật

Các phiên bản mới không bao giờ được cài đặt tự động. Khi có phiên bản mới, nút **Cập nhật** và ghi chú phát hành sẽ xuất hiện bên cạnh plugin đã cài đặt.

Nếu một phiên bản được phát hiện là có hại, những người duy trì có thể rút phiên bản đó. Khi đó, Gramps Web sẽ không tải phiên bản này nữa và hiển thị lý do thay thế.

## Nếu plugin không tải

- **Gramps Web không được cung cấp qua HTTPS.** Trình duyệt chỉ cung cấp chức năng kiểm tra mã của plugin trên các trang HTTPS và trên `localhost`, vì vậy plugin sẽ không tải tại địa chỉ như `http://192.168.1.10:5055`. Xem [Docker với Let's Encrypt](../../install_setup/lets_encrypt/) để biết một cách thiết lập HTTPS.
- **Bạn đang đăng nhập với tư cách quản trị viên.** Plugin không bao giờ chạy với vai trò Admin, vốn có quyền truy cập vào tất cả cây trên máy chủ. Quản trị viên có thể cài đặt plugin, nhưng cần một tài khoản có vai trò Owner hoặc thấp hơn để sử dụng chúng.
- **Máy chủ gửi Chính sách bảo mật nội dung.** Chính sách này phải [cho phép plugin](../../install_setup/frontend-config/#plugins).
