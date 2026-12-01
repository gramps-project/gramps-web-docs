---
title: Thông báo
description: Cách theo dõi các thay đổi do người dùng khác thực hiện và tiến trình của các tác vụ nền, chẳng hạn như nhập và báo cáo, trong phần thông báo của Gramps Web.
---

Biểu tượng chuông trên thanh ứng dụng phía trên mở phần thông báo. Huy hiệu trên chuông hiển thị số lượng thông báo chưa đọc. Menu liệt kê các tác vụ đang chạy và các thông báo mới nhất; **Hiển thị tất cả** mở toàn bộ nhật ký thông báo. Trên màn hình nhỏ, biểu tượng chuông mở trực tiếp nhật ký.

Thông báo bao gồm:

- **Các thay đổi do người dùng khác thực hiện.** Khi người dùng khác thay đổi cây trong lúc bạn đang sử dụng Gramps Web, một thông báo cho biết ai đã thay đổi nội dung gì, ví dụ: "Chỉnh sửa người" hoặc "12 thay đổi". Nhấp vào đó để mở thay đổi trong [lịch sử sửa đổi](../revisions/). Các thay đổi không có người dùng Gramps Web, chẳng hạn như các thay đổi được thực hiện trực tiếp đối với cơ sở dữ liệu dùng chung bằng Gramps Desktop, sẽ được hiển thị mà không có tên. Tính năng này chỉ dành cho người dùng có thể xem lịch sử sửa đổi (thành viên trở lên).
- **Các tác vụ nền** – chẳng hạn như nhập và xuất, tạo báo cáo, nhận dạng văn bản OCR, nâng cấp cơ sở dữ liệu, xóa hoặc chỉnh sửa nhiều đối tượng và xây dựng lại chỉ mục tìm kiếm – hiển thị trạng thái của chúng (ví dụ: đang chờ, đã bắt đầu, đang tiến hành) và thông báo cho bạn khi chúng hoàn tất hoặc thất bại.
- **Các lỗi** xảy ra trong phiên của bạn – yêu cầu API không thành công, lỗi tác vụ nền, lỗi lưu hoặc lỗi ở cấp trình duyệt.

Bạn có thể tải xuống các tệp xuất và kho lưu trữ phương tiện đã hoàn tất từ thông báo tương ứng, kể cả sau khi bạn đã rời khỏi [trang Xuất](../../administration/export/).

Một số thông báo bao gồm thông tin chi tiết có cấu trúc, chẳng hạn như thông báo lỗi của một tác vụ không thành công. Nhấp vào một mục như vậy trong nhật ký thông báo sẽ mở một hộp thoại phân tích dữ liệu lỗi và nút **Sao chép JSON**. Điều này hữu ích khi báo cáo lỗi, vì JSON chứa thông tin lỗi chính xác từ máy chủ.

Sử dụng **Xóa tất cả** trong nhật ký thông báo để loại bỏ tất cả thông báo.

Các tác vụ làm thay đổi toàn bộ cây, chẳng hạn như nhập, khôi phục, xóa tất cả đối tượng hoặc xây dựng lại chỉ mục tìm kiếm, không thể chạy đồng thời. Nếu bạn bắt đầu một tác vụ trong khi một tác vụ khác đang chạy, một thông báo cho biết đã có một tác vụ khác đang chạy trên cây này, và tác vụ đang chạy sẽ được hiển thị cùng với tiến trình của nó.

:::note
Thông báo chỉ được lưu trong bộ nhớ và sẽ bị xóa khi bạn tải lại trang. Gramps Web chỉ kiểm tra các thay đổi do người dùng khác thực hiện trong khi đang mở, vì vậy các thay đổi được thực hiện khi bạn vắng mặt sẽ không được báo cáo; hãy xem [Lịch sử sửa đổi](../revisions/) để biết các thay đổi đó.
:::
