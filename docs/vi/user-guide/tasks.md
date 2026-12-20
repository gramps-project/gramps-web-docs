---
title: Sử dụng tính năng quản lý tác vụ tích hợp sẵn
description: Cách lập kế hoạch, ưu tiên và ghi chép nghiên cứu gia phả của bạn bằng tính năng quản lý tác vụ tích hợp sẵn của Gramps Web.
---

Gramps Web có một công cụ quản lý tác vụ gia phả tích hợp sẵn. Công cụ này giúp bạn lập kế hoạch và xác định thứ tự ưu tiên, đồng thời ghi chép các tác vụ của mình. Vì vậy, các tác vụ được biểu diễn dưới dạng nguồn trong cơ sở dữ liệu Gramps. Sau khi hoàn thành một tác vụ, nội dung liên quan có thể được dùng làm nguồn ghi chép quá trình nghiên cứu.

## Khái niệm cơ bản về tác vụ

Tác vụ có các thuộc tính sau:

- Trạng thái. Có thể là "Mở", "Đang thực hiện", "Bị chặn" hoặc "Hoàn tất"
- Mức độ ưu tiên. Có thể là "Thấp", "Trung bình" hoặc "Cao"
- Thẻ. Các nhãn này là những thẻ Gramps thông thường của nguồn bên dưới. (Lưu ý rằng tất cả tác vụ đều có thêm nhãn `ToDo` để xác định chúng là tác vụ, nhưng nhãn này bị ẩn trong danh sách tác vụ để tránh lộn xộn.)
- Tiêu đề. Hiển thị trong danh sách tác vụ
- Mô tả. Trường văn bản đa dạng thức có thể được dùng để mô tả vấn đề, đồng thời ghi chép mọi tiến triển đã đạt được
- Phương tiện. Bất kỳ tệp phương tiện nào được đính kèm vào tác vụ

## Tạo tác vụ

Vì tác vụ là các đối tượng Gramps thông thường, chúng có thể được chỉnh sửa hoặc tạo bởi cùng nhóm người dùng có quyền chỉnh sửa hoặc tạo các đối tượng khác (như người hoặc sự kiện).

Để tạo tác vụ, hãy nhấp vào nút + trên trang danh sách tác vụ. Nhập ít nhất một tiêu đề, và tùy chọn thêm mức độ ưu tiên, mô tả, tệp đính kèm và thẻ. Trạng thái sẽ luôn là "Mở" khi tạo.

## Danh sách tác vụ

Theo mặc định, danh sách tác vụ được sắp xếp theo trạng thái – các tác vụ đã hoàn tất ở cuối – và trong mỗi trạng thái được sắp xếp theo mức độ ưu tiên, cao nhất trước. Menu sắp xếp trong thanh bộ lọc cũng cho phép sắp xếp theo mức độ ưu tiên, tiêu đề hoặc lần thay đổi gần nhất (mới nhất trước).

Nhấp vào một tác vụ để mở tác vụ đó. Người dùng có quyền chỉnh sửa cũng có thể nhấp vào biểu tượng trạng thái của một tác vụ để thay đổi trực tiếp trạng thái trong danh sách, chẳng hạn như đánh dấu tác vụ là đã hoàn tất.

Nút **bộ lọc** phía trên danh sách lọc các tác vụ theo tiêu đề, trạng thái, mức độ ưu tiên hoặc thẻ, bằng một biểu thức [GOQL](../goql/) hoặc bằng [bộ lọc nâng cao](../lists/#advanced-filter). Chọn nhiều trạng thái hoặc mức độ ưu tiên sẽ hiển thị các tác vụ có bất kỳ trạng thái hoặc mức độ ưu tiên nào trong số đó, chẳng hạn như tất cả tác vụ đang mở và bị chặn.

### Chế độ xem bảng

Các nút ở cuối thanh bộ lọc chuyển đổi giữa chế độ xem danh sách và bảng, trong đó mỗi cột tương ứng với một trạng thái. Người dùng có quyền chỉnh sửa có thể kéo một tác vụ sang cột khác để thay đổi trạng thái của tác vụ. Trong một cột, các tác vụ luôn được sắp xếp theo mức độ ưu tiên, sau đó theo lần thay đổi gần nhất. Để thay đổi nhiều tác vụ cùng lúc, hãy sử dụng danh sách.

### Tác vụ đã hoàn tất bị ẩn

Các tác vụ đã hoàn tất sẽ bị ẩn sau 14 ngày kể từ lần thay đổi gần nhất, cả trong danh sách lẫn trên bảng. Nút **Hiển thị … tác vụ đã hoàn tất cũ hơn** sẽ tạm thời hiển thị lại chúng. Nút **Ẩn tác vụ đã hoàn tất** trong thanh bộ lọc cho phép đặt một số ngày khác hoặc hiển thị vĩnh viễn tất cả các tác vụ đó.

Cài đặt này và lựa chọn giữa chế độ xem danh sách và bảng được lưu trong trình duyệt của bạn, riêng biệt cho từng cây gia phả và không ảnh hưởng đến những người dùng khác.

## Chỉnh sửa tác vụ

Trang tác vụ không có "chế độ chỉnh sửa" riêng như các đối tượng Gramps khác:

- Nhấp vào tiêu đề để chỉnh sửa. Nhấn Enter, nhấp vào ✓ hoặc nhấp vào nơi khác để lưu; nhấn Escape hoặc nhấp vào ✕ để hủy.
- Các thay đổi về trạng thái và mức độ ưu tiên được áp dụng ngay lập tức.
- Để chỉnh sửa mô tả hoặc tệp đính kèm, hãy nhấp vào nút chỉnh sửa bên cạnh tiêu đề của phần tương ứng. Mô tả được lưu bằng nút "lưu" bên dưới; việc chỉnh sửa tệp đính kèm kết thúc bằng nút **Hoàn tất**.
- Nút khóa xác định tác vụ có ở chế độ riêng tư hay không. Mô tả của tác vụ cũng có cùng mức độ riêng tư.

Người dùng không có quyền chỉnh sửa sẽ thấy trạng thái và mức độ ưu tiên dưới dạng văn bản, đồng thời các phần không có nội dung sẽ bị ẩn.

Bên dưới tiêu đề, người chỉnh sửa sẽ thấy thêm hai nút: **Chỉnh sửa nguồn** mở nguồn đại diện cho tác vụ, nơi bạn có thể chỉnh sửa các ghi chú, trích dẫn và thuộc tính khác của nguồn. **Xóa** sẽ xóa tác vụ sau khi xác nhận và quay lại danh sách tác vụ; thông báo xuất hiện có một nút hoàn tác để khôi phục tác vụ.

## Thay đổi hàng loạt thuộc tính tác vụ

Người dùng có quyền chỉnh sửa sẽ thấy một hộp kiểm trên mỗi hàng của danh sách tác vụ. Chọn các tác vụ và sử dụng **Đặt mức độ ưu tiên** hoặc **Đặt trạng thái** phía trên danh sách để thay đổi tất cả các tác vụ đã chọn cùng lúc.

## Tác vụ trong Gramps Desktop

Khi thêm tác vụ thông qua Gramps Web, cả nguồn và ghi chú đều được gắn thẻ `ToDo`, vì vậy các tác vụ sẽ xuất hiện trong [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) trên máy tính cũng như trong [To Do Report](https://gramps-project.org/wiki/index.php/Addon:ToDoReport).

Để thêm hoặc chỉnh sửa một tác vụ trong Gramps Desktop, hãy làm theo các hướng dẫn sau

- Thêm một nguồn có thẻ `ToDo` và dùng tiêu đề tác vụ làm tiêu đề
- Tùy chọn thêm một ghi chú vào nguồn với thẻ `ToDo`, loại "To Do" và phần mô tả làm văn bản
- Thêm thuộc tính "Status" và đặt thành "Open", "In Progress", "Blocked" hoặc "Done"
- Thêm thuộc tính "Priority" và đặt thành 9 cho mức thấp, 5 cho mức trung bình hoặc 1 cho mức cao (các giá trị ngược trực giác này được lấy từ đặc tả iCalendar)
