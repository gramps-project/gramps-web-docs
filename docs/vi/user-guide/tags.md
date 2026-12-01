---
title: Thẻ
---

Thẻ là nhãn có thể được áp dụng cho bất kỳ đối tượng nào trong cơ sở dữ liệu Gramps – người, gia đình, sự kiện, địa điểm, nguồn, trích dẫn, kho lưu trữ, ghi chú và phương tiện. Chúng hữu ích cho việc nhóm và lọc các đối tượng. Thẻ được lưu trữ trong cơ sở dữ liệu cây gia đình Gramps và được chia sẻ giữa tất cả người dùng; chúng cũng hoàn toàn tương thích với các thẻ được tạo trong Gramps Desktop.


## Quản lý thẻ

Thẻ được quản lý từ phần **Thẻ** trong [Cài đặt Quản trị](../../administration/settings/#tags), chỉ có sẵn cho người dùng có vai trò Chủ sở hữu hoặc Quản trị viên. Nó hiển thị tất cả các thẻ hiện có và cho phép bạn:

- **Tạo** một thẻ mới bằng cách sử dụng nút **Thẻ Mới**
- **Đổi tên** một thẻ bằng cách sử dụng biểu tượng chỉnh sửa (bút chì)
- **Thay đổi màu sắc** của một thẻ bằng cách sử dụng bộ chọn màu
- **Xóa** một thẻ bằng cách sử dụng biểu tượng xóa

:::note
Việc xóa một thẻ sẽ loại bỏ nó khỏi tất cả các đối tượng mà nó đã được áp dụng.
:::

## Áp dụng thẻ cho đối tượng

Thẻ có thể được áp dụng hoặc gỡ bỏ khỏi một đối tượng trên trang chi tiết của nó khi ở chế độ chỉnh sửa. Để gán thẻ cho nhiều đối tượng cùng một lúc, hãy chọn chúng trong danh sách và sử dụng hành động **Thêm Thẻ** hoặc **Gỡ Thẻ**, xem [Danh sách](../lists/#tags-and-privacy).

Các thẻ được hiển thị trong cột **Thẻ** của các danh sách, và trong kết quả tìm kiếm, đánh dấu và lịch sử. Nếu một danh sách không hiển thị cột này, hãy bật nó trong bộ chọn cột.

## Lọc theo thẻ

Tất cả các [trang danh sách đối tượng](../lists/) (Người, Gia đình, Sự kiện, Địa điểm, Nguồn, Trích dẫn, Kho lưu trữ, Ghi chú, Phương tiện) đều bao gồm một bộ lọc thẻ. Sử dụng nó để chỉ hiển thị các đối tượng có thẻ cụ thể được áp dụng.

## Thẻ đặc biệt

Hai thẻ có ý nghĩa đặc biệt trong Gramps Web:

- **`Blog`** – bất kỳ nguồn nào được gán thẻ `Blog` sẽ được coi là một bài viết blog và xuất hiện trong chế độ xem [Blog](../blog/)
- **`ToDo`** – bất kỳ ghi chú nào được gán thẻ `ToDo` sẽ được coi là một nhiệm vụ nghiên cứu và xuất hiện trong chế độ xem [Nhiệm vụ](../tasks/)

Các thẻ này được tạo tự động khi bạn lần đầu tiên sử dụng các tính năng Blog hoặc Nhiệm vụ. Việc đổi tên hoặc xóa chúng sẽ làm hỏng tính năng tương ứng.
