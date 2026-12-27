---
title: Plugin
description: Cách chủ sở hữu cây cài đặt, cập nhật và gỡ plugin Gramps Web, và lý do mỗi người dùng phải bật chúng.
---

Plugin mở rộng Gramps Web với các tính năng bổ sung. [Danh sách plugin](../../plugins/) cho biết những plugin hiện có. Chủ sở hữu cây cài đặt chúng cho cây của mình trong **Cài đặt > Plugin**.

:::note[Plugin cần được bật trên máy chủ]
Plugin bị tắt theo mặc định. Nếu bạn không thấy **Plugin** trong phần cài đặt, người vận hành máy chủ phải đặt [`pluginsEnabled`](../../install_setup/frontend-config/#plugins) trước. Tính năng này yêu cầu Gramps Web 26.12.0 trở lên.
:::

## Trước khi bạn cài đặt plugin

Plugin chạy với các quyền của người sử dụng nó: plugin có thể đọc, thay đổi và xóa mọi thứ mà người đó có thể truy cập, bao gồm cả các hồ sơ riêng tư.

Plugin là phần mềm của bên thứ ba, được phát triển độc lập với Gramps Web. Một maintainer của Gramps Web xem xét plugin trước khi plugin được liệt kê lần đầu, nhưng không xem xét từng phiên bản mới. Chỉ cài đặt các plugin mà bạn tin tưởng; mã nguồn của chúng được liên kết trong danh sách.

## Mỗi người dùng bật plugin

Việc cài đặt plugin khiến plugin khả dụng cho mọi người trong cây, nhưng plugin chỉ chạy với những người dùng đồng ý sử dụng. Bạn đồng ý bằng cách cài đặt plugin; những người khác phải bật **Tải** trong **Cài đặt > Plugin**.

Lựa chọn này áp dụng cho một trình duyệt, vì vậy bạn phải thực hiện lại trên thiết bị khác. Lựa chọn này cũng áp dụng cho một phiên bản: sau khi cập nhật làm thay đổi mã của plugin, người dùng phải bật lại **Tải**.

Để thêm các trang của plugin vào menu chính cho mọi người, hãy bật **Hiển thị trong menu**. Những người dùng không tải plugin sẽ không thấy các trang này.

## Cập nhật

Các phiên bản mới không bao giờ được cài đặt tự động. Khi có phiên bản mới, nút **Cập nhật** và ghi chú phát hành sẽ xuất hiện bên cạnh plugin đã cài đặt.

Nếu một phiên bản được phát hiện là có hại, các maintainer có thể rút phiên bản đó. Khi đó, Gramps Web sẽ không tải phiên bản này nữa và hiển thị lý do thay thế.

## Nếu plugin không tải

- **Gramps Web không được cung cấp qua HTTPS.** Trình duyệt chỉ cung cấp chức năng kiểm tra mã của plugin trên các trang HTTPS và trên `localhost`, vì vậy plugin sẽ không tải tại địa chỉ như `http://192.168.1.10:5055`. Xem [Docker với Let's Encrypt](../../install_setup/lets_encrypt/) để biết một cách thiết lập HTTPS.
- **Bạn đã đăng nhập với tư cách quản trị viên.** Plugin không bao giờ chạy với vai trò Admin, vốn có quyền truy cập vào tất cả các cây trên máy chủ. Quản trị viên có thể cài đặt plugin, nhưng cần một tài khoản có vai trò Owner hoặc thấp hơn để sử dụng chúng.
- **Máy chủ gửi Content Security Policy.** Chính sách này phải [cho phép plugin](../../install_setup/frontend-config/#plugins).
