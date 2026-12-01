---
title: Thẻ
description: Cách tạo thẻ trong Gramps Web, áp dụng thẻ cho người và các đối tượng khác, cũng như lọc theo thẻ.
---

Thẻ là các nhãn có thể được áp dụng cho bất kỳ đối tượng nào trong cơ sở dữ liệu Gramps – người, gia đình, sự kiện, địa điểm, nguồn, trích dẫn, kho lưu trữ, ghi chú và phương tiện. Chúng hữu ích để nhóm và lọc các đối tượng. Thẻ được lưu trữ trong cơ sở dữ liệu cây gia đình Gramps và được chia sẻ cho tất cả người dùng; chúng cũng hoàn toàn tương thích với các thẻ được tạo trong Gramps Desktop.


## Quản lý thẻ

Thẻ được quản lý từ phần **Thẻ** của [Cài đặt quản trị](../../administration/settings/#tags), phần này chỉ dành cho người dùng có vai trò Chủ sở hữu hoặc Quản trị viên. Phần này hiển thị tất cả các thẻ hiện có và cho phép bạn:

- **Tạo** thẻ mới bằng nút **Thẻ mới**
- **Đổi tên** thẻ bằng biểu tượng chỉnh sửa (bút chì)
- **Thay đổi màu** của thẻ bằng bộ chọn màu
- **Xóa** thẻ bằng biểu tượng xóa

:::note
Việc xóa một thẻ sẽ xóa thẻ đó khỏi tất cả các đối tượng đã được áp dụng.
:::

## Áp dụng thẻ cho các đối tượng

Bạn có thể áp dụng hoặc xóa thẻ khỏi một đối tượng trên trang chi tiết của đối tượng đó khi ở chế độ chỉnh sửa. Để gắn thẻ cho nhiều đối tượng cùng lúc, hãy chọn chúng trong một danh sách và sử dụng thao tác **Thêm thẻ** hoặc **Xóa thẻ**, xem [Danh sách](../lists/#tags-and-privacy).

Thẻ được hiển thị trong cột **Thẻ** của các danh sách, cũng như trong kết quả tìm kiếm, dấu trang và lịch sử. Nếu một danh sách không hiển thị cột này, hãy bật cột đó trong bộ chọn cột.

## Lọc theo thẻ

Tất cả [trang danh sách đối tượng](../lists/) (Người, Gia đình, Sự kiện, Địa điểm, Nguồn, Trích dẫn, Kho lưu trữ, Ghi chú, Phương tiện) đều có bộ lọc thẻ. Sử dụng bộ lọc này để chỉ hiển thị các đối tượng đã được áp dụng một thẻ cụ thể.

## Thẻ đặc biệt

Hai thẻ có ý nghĩa đặc biệt trong Gramps Web:

- **`Blog`** – mọi nguồn được gắn thẻ `Blog` sẽ được coi là một bài đăng blog và xuất hiện trong chế độ xem [Blog](../blog/)
- **`ToDo`** – mọi ghi chú được gắn thẻ `ToDo` sẽ được coi là một nhiệm vụ nghiên cứu và xuất hiện trong chế độ xem [Nhiệm vụ](../tasks/)

Các thẻ này được tự động tạo khi bạn lần đầu sử dụng các tính năng Blog hoặc Nhiệm vụ. Việc đổi tên hoặc xóa chúng sẽ làm hỏng tính năng tương ứng.
