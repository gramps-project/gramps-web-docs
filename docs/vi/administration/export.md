---
title: Xuất dữ liệu
description: Cách xuất cây gia phả từ Gramps Web dưới dạng Gramps XML, GEDCOM hoặc các định dạng khác, và tải xuống tất cả tệp phương tiện.
---

Trang Xuất cho phép bạn tải xuống dữ liệu cây gia phả ở nhiều định dạng khác nhau, cũng như một kho lưu trữ chứa tất cả tệp phương tiện.

## Xuất cây gia phả dưới dạng Gramps XML

Để lấy một bản sao dữ liệu cây gia phả, hãy mở trang Xuất trong Gramps Web và chọn định dạng Gramps XML. Nhấp vào **Tạo** để tạo tệp, rồi nhấp **Tải xuống** khi tệp đã sẵn sàng. Đối với cây lớn, quá trình tạo tệp có thể mất một khoảng thời gian; trong lúc đó, bạn có thể rời khỏi trang và tải tệp xuống sau từ mục tương ứng trong [thông báo](../../user-guide/notifications/).

Lưu ý rằng nếu người dùng Gramps Web của bạn không có quyền xem các bản ghi riêng tư, bản xuất sẽ không chứa bất kỳ bản ghi riêng tư nào.

## Sao lưu cây gia phả

Để sao lưu đầy đủ cây – bao gồm các cài đặt và người dùng – hãy xem [Sao lưu và khôi phục](../backups/). Bản xuất Gramps XML chỉ có thể dùng làm bản sao lưu dữ liệu cây gia phả và có thể được khôi phục qua [Khôi phục từ bản sao lưu](../backups/#restore-from-backup).

## Chia sẻ cây gia phả với người dùng các chương trình phả hệ khác

Khi không thể chia sẻ dữ liệu phả hệ dưới dạng Gramps XML, bạn cũng có thể xuất tệp GEDCOM. Lưu ý rằng định dạng này không phù hợp để sao lưu cây Gramps Web của bạn.

Chọn **GEDCOM 7** nếu chương trình kia có thể nhập định dạng này, nếu không thì chọn **GEDCOM** (phiên bản 5.5.1) – hầu hết mọi chương trình phả hệ đều có thể sử dụng định dạng này. Sau khi xuất GEDCOM 7, trang sẽ liệt kê những dữ liệu không thể ghi vào tệp.

Tệp GEDCOM tham chiếu đến các tệp phương tiện của bạn nhưng không chứa chúng. Để chuyển các tệp này đi cùng, hãy tạo thêm một [kho lưu trữ phương tiện](#back-up-your-media-files).

## Sao lưu các tệp phương tiện

Để sao lưu các tệp phương tiện, bạn có thể tạo và tải xuống một kho lưu trữ ZIP chứa tất cả tệp phương tiện trên trang Xuất.

Lưu ý rằng, đặc biệt đối với các cây lớn, thao tác này có thể gây tốn tài nguyên cho máy chủ và chỉ nên thực hiện khi thực sự cần thiết. Vì lý do này, số lượng kho lưu trữ phương tiện có thể tạo bị giới hạn (theo mặc định là một kho mỗi giờ). Nếu bạn đạt đến giới hạn, thông báo lỗi sẽ cho biết điều đó.

Một lựa chọn tốt hơn để thường xuyên sao lưu các tệp phương tiện là sử dụng [addon Gramps Web Sync](../sync/) (bản thân addon này không phải là một giải pháp sao lưu) và tạo các bản sao lưu gia tăng trên máy tính cục bộ của bạn.

Trong cả hai trường hợp, nếu người dùng Gramps Web của bạn không có quyền xem các bản ghi riêng tư, bản xuất sẽ không chứa các tệp của những đối tượng phương tiện riêng tư.

## Chuyển sang một phiên bản Gramps Web khác

Gramps Web không ràng buộc bạn với một nhà cung cấp cụ thể và bạn luôn có thể chuyển sang một phiên bản Gramps Web khác mà không mất dữ liệu nào, cũng như không cần có quyền truy cập trực tiếp vào máy chủ nào.

Để thực hiện việc di chuyển đầy đủ, hãy làm theo các bước sau (giả sử bạn có quyền của chủ sở hữu cây):

1. Đi đến trang Xuất và xuất cây của bạn dưới dạng tệp Gramps XML (`.gramps`). Nếu bạn sử dụng [addon Sync](../sync/), bạn cũng có thể tạo bản xuất trong Gramps trên máy tính.
2. Trên trang Xuất, hãy tạo và tải xuống kho lưu trữ phương tiện. Nếu bạn sử dụng [addon Sync](../sync/), bạn cũng có thể chỉ cần nén thư mục phương tiện Gramps cục bộ thành tệp ZIP.
3. Đi đến Cài đặt > Quản trị > Quản lý người dùng và nhấp vào nút "Xuất thông tin chi tiết người dùng". Thao tác này sẽ tải xuống một tệp JSON.
4. Trong phiên bản Gramps Web mới, hãy mở [trang Nhập](../import/). Nhập tệp `.gramps` đã xuất ở bước 1.
5. Trên trang Nhập của phiên bản Gramps Web mới, hãy tải kho lưu trữ phương tiện lên trong mục [Nhập tệp phương tiện](../import-media/).
6. Đi đến Cài đặt > Quản trị > Quản lý người dùng của phiên bản Gramps Web mới. Nhấp vào nút "Nhập tài khoản người dùng" và tải lên tệp JSON đã tải xuống ở bước 3.

Lưu ý rằng mặc dù tài khoản người dùng của bạn sẽ được di chuyển, tất cả người dùng sẽ cần đặt mật khẩu mới bằng cách sử dụng liên kết "quên mật khẩu", vì mật khẩu được lưu trữ ở dạng mã hóa và không thể xuất.
