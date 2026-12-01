---
title: Kiểm tra và xác minh dữ liệu
description: Cách tìm và khắc phục các lỗi cơ sở dữ liệu cũng như dữ liệu không hợp lý trong cây gia phả bằng các công cụ Kiểm tra và Sửa chữa và Xác minh dữ liệu.
---

Phần **Xử lý cây gia phả** trong [Cài đặt quản trị](../settings/) chứa hai công cụ kiểm tra cây gia phả: một công cụ tìm các vấn đề kỹ thuật trong cơ sở dữ liệu và một công cụ tìm dữ liệu không hợp lý.

## Kiểm tra và sửa chữa cơ sở dữ liệu

Công cụ này kiểm tra cơ sở dữ liệu Gramps để tìm các điểm không nhất quán bên trong và khắc phục những điểm có thể – tương tự như [công cụ Kiểm tra và Sửa chữa cơ sở dữ liệu](https://www.gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) trong Gramps Desktop.

Nhấp vào **Kiểm tra và sửa chữa** rồi đợi chỉ báo tiến trình hoàn tất. Kết quả được hiển thị bên dưới nút:

- Nếu không tìm thấy lỗi nào, một thông báo xác nhận sẽ được hiển thị.
- Nếu tìm thấy lỗi, bản tóm tắt các sửa chữa đã áp dụng sẽ được hiển thị.

Hãy chạy công cụ này nếu bạn gặp lỗi hoặc hành vi bất thường có thể do sự không nhất quán trong cơ sở dữ liệu gây ra, chẳng hạn như thiếu mối quan hệ giữa các đối tượng.

## Xác minh dữ liệu

Trong khi [Kiểm tra và sửa chữa cơ sở dữ liệu](#check-and-repair-database) tìm kiếm các điểm không nhất quán *kỹ thuật*, công cụ này tìm kiếm dữ liệu *không hợp lý* – tương tự như [công cụ Xác minh dữ liệu](https://gramps-project.org/wiki/index.php/Gramps_5.0_Wiki_Manual_-_Tools#Verify_the_Data) trong Gramps Desktop. Công cụ báo cáo những điều không phải là không thể xảy ra nhưng đủ khó xảy ra để đáng được xem xét lại, chẳng hạn như một người mẹ 12 tuổi hoặc một người sống đến 130 tuổi.

Trong **Tùy chọn**, bạn có thể điều chỉnh các ngưỡng mà các bài kiểm tra sử dụng – tuổi tối đa, độ tuổi tối thiểu và tối đa để kết hôn hoặc có con, số con tối đa, v.v. – cũng như việc có ước tính các ngày tháng bị thiếu hoặc không chính xác hay không và có báo cáo các ngày tháng không hợp lệ như ngày 31 tháng 2 hay không. Các tùy chọn bạn thay đổi sẽ được ghi nhớ trong trình duyệt của bạn cho lần chạy tiếp theo; **Đặt lại** khôi phục các giá trị mặc định.

Nhấp vào **Xác minh dữ liệu** để bắt đầu. Quá trình kiểm tra chạy dưới dạng tác vụ nền, sau đó các phát hiện được liệt kê trong **Kết quả xác minh dữ liệu**. Công cụ này không thay đổi bất kỳ điều gì: nó chỉ báo cáo những gì tìm thấy.

:::note
Một phát hiện không phải là bằng chứng về lỗi. Người sống thọ và khoảng cách tuổi lớn vẫn có thể xảy ra, vì vậy hãy xem kết quả như một danh sách những điều cần kiểm tra thay vì một danh sách những điều cần sửa.
:::
