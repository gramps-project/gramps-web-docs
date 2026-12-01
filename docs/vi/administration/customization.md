---
title: Tùy chỉnh cây gia phả
description: Cách chủ sở hữu cây gia phả thay đổi tên, màu sắc, tiêu đề ứng dụng và trang chủ của một cây Gramps Web cho tất cả người dùng.
---

Chủ sở hữu và quản trị viên cây gia phả có thể điều chỉnh tên và giao diện của cây, cũng như trang chủ của cây, cho tất cả người dùng. Bạn có thể tìm thấy các cài đặt này trong phần **Cài đặt cây** và **Tùy chỉnh** của [Cài đặt quản trị](../settings/).

## Tên cây gia phả

:::note
Việc đổi tên cây chỉ hoạt động trong [thiết lập nhiều cây](../../install_setup/multi-tree/) hoặc khi `TREE_ID` được đặt rõ ràng trong [cấu hình máy chủ](../../install_setup/configuration/). Trong cài đặt mặc định một cây duy nhất không đặt `TREE_ID`, thao tác này sẽ gây ra lỗi.
:::

Tùy chọn này cho phép bạn thay đổi tên của cơ sở dữ liệu cây gia phả Gramps bên dưới. Nhập tên mới và nhấp vào **Đổi tên** để áp dụng.

:::tip
Nếu bạn chỉ muốn thay đổi tên hiển thị trên thanh ứng dụng mà không đổi tên cơ sở dữ liệu, hãy sử dụng cài đặt [Tiêu đề ứng dụng](#app-title) thay thế.
:::

## Thông tin nhà nghiên cứu

Đặt tên, địa chỉ và thông tin liên hệ của nhà nghiên cứu chính. Thông tin này được nhúng vào các tệp xuất (ví dụ: tệp GEDCOM).

## Màu chủ đề

Đặt **màu chính** và **màu nhấn** tùy chỉnh cho giao diện Gramps Web. Các màu này được áp dụng cho tất cả người dùng của cây và có hiệu lực ngay sau khi lưu.

Sử dụng bộ chọn màu để chọn màu, sau đó nhấp vào **Lưu**. Nhấp vào **Đặt lại** để khôi phục các giá trị mặc định.

## Tiêu đề ứng dụng

Đặt tiêu đề tùy chỉnh cho ứng dụng. Nếu được đặt, tiêu đề này sẽ ghi đè tên cây gia phả trong thanh tiêu đề của trình duyệt và thanh ứng dụng phía trên.

Nhập tiêu đề và nhấp vào **Lưu**. Để trống để sử dụng giá trị mặc định (tên cây gia phả).

## Ghi chú trang chủ

Chọn một đối tượng **Ghi chú** của Gramps để hiển thị trên trang chủ bảng điều khiển. Nội dung ghi chú được hiển thị bên dưới các cột chính của bảng điều khiển và hiển thị với tất cả người dùng có quyền truy cập vào cây.

Sử dụng bộ chọn đối tượng để tìm kiếm và chọn một ghi chú, sau đó lưu. Nhấp vào **Xóa** để xóa ghi chú trang chủ hiện tại.

## Hình ảnh trang chủ

Chọn một đối tượng **Phương tiện** của Gramps để hiển thị dưới dạng hình ảnh trên trang chủ bảng điều khiển. Khi kết hợp với ghi chú trang chủ, hình ảnh sẽ xuất hiện bên cạnh văn bản ghi chú. Nếu không có ghi chú, chỉ hình ảnh được hiển thị.

Sử dụng bộ chọn đối tượng để tìm kiếm và chọn một đối tượng phương tiện, sau đó lưu. Nhấp vào **Xóa** để xóa hình ảnh trang chủ hiện tại.

## Cài đặt xuất/nhập

Các cài đặt cấp cây (tiêu đề ứng dụng, màu chủ đề, ghi chú/hình ảnh trang chủ, v.v.) có thể được xuất dưới dạng tệp JSON để sao lưu hoặc sao chép sang một phiên bản Gramps Web khác.

- Nhấp vào **Xuất cài đặt** để tải các cài đặt hiện tại xuống dưới dạng tệp JSON.
- Nhấp vào **Nhập cài đặt cây** để tải lên một tệp JSON đã xuất trước đó và áp dụng các cài đặt.
