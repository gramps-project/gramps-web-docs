---
title: Quản lý người dùng
description: Cách chủ sở hữu cây gia phả xem, thêm, chỉnh sửa, xóa và xuất tài khoản người dùng, cũng như thiết lập vai trò và quyền trò chuyện AI trong Gramps Web.
---

Giao diện quản lý người dùng có thể được truy cập tại **Cài đặt > Quản lý người dùng** (biểu tượng người dùng trên thanh ứng dụng phía trên). Giao diện này chỉ khả dụng với người dùng có vai trò Chủ sở hữu hoặc Quản trị viên.

## Vai trò người dùng

Xem [Hệ thống người dùng](../../install_setup/users/) để biết mô tả đầy đủ về các vai trò người dùng hiện có và quyền của chúng. Điểm khác biệt chính giữa khách và thành viên là khách không thể xem [bản ghi riêng tư](../../user-guide/privacy/), vì vậy bạn hãy chọn vai trò phù hợp với những gì bạn đánh dấu là riêng tư.

## Xem và lọc người dùng

Trang quản lý người dùng hiển thị một bảng gồm tất cả tài khoản người dùng đã đăng ký với các cột sau:

- **Tên người dùng** – tên đăng nhập
- **Họ và tên** – tên hiển thị
- **E-mail** – địa chỉ e-mail của người dùng
- **Vai trò** – vai trò được chỉ định (Khách, Thành viên, Cộng tác viên, Biên tập viên, Chủ sở hữu hoặc Quản trị viên)
- **Nguồn tài khoản** – entweder "Mật khẩu" (tài khoản cục bộ) hoặc tên của nhà cung cấp danh tính bên ngoài (ví dụ khi sử dụng OIDC)

Sử dụng trường tìm kiếm và danh sách thả xuống vai trò ở đầu bảng để lọc danh sách. Nhấp vào nút xóa bộ lọc để đặt lại tất cả bộ lọc.

## Chỉnh sửa người dùng

Nhấp vào biểu tượng chỉnh sửa (bút chì) trên bất kỳ hàng nào để mở hộp thoại chỉnh sửa. Bạn có thể thay đổi:

- Họ và tên
- Địa chỉ e-mail
- Vai trò

Đây là cách chính để **kích hoạt người dùng mới tự đăng ký**: thay đổi vai trò của họ từ *bị vô hiệu hóa* sang bất kỳ vai trò đang hoạt động nào (ví dụ: Thành viên hoặc Biên tập viên).

Địa chỉ e-mail không nhất thiết phải là duy nhất (kể từ Gramps Web API 3.22), vì vậy nhiều tài khoản có thể dùng chung một địa chỉ.

Việc vô hiệu hóa người dùng hoặc thay đổi mật khẩu của họ sẽ kết thúc tất cả phiên của họ trong vòng 15 phút.

:::note
Chủ sở hữu không thể chỉnh sửa, thay đổi mật khẩu hoặc xóa người dùng có vai trò cao hơn, chẳng hạn như quản trị viên trang web. Những người dùng có cùng vai trò, chẳng hạn như hai chủ sở hữu của một cây gia phả, có thể quản lý lẫn nhau.
:::

## Thêm người dùng thủ công

Nhấp vào biểu tượng **thêm người dùng** (person-add) phía trên bảng để tạo trực tiếp một tài khoản người dùng mới mà không yêu cầu tự đăng ký. Điền tên người dùng, họ và tên, địa chỉ e-mail, mật khẩu và vai trò vào hộp thoại, rồi nhấp vào **Lưu**.

## Xóa người dùng

Nhấp vào biểu tượng xóa (thùng rác) trên bất kỳ hàng nào và xác nhận trong hộp thoại. Không thể hoàn tác thao tác này.

:::note
Để tránh việc một cây gia phả không còn ai có thể quản trị, bạn không thể hạ vai trò của chính mình xuống dưới Chủ sở hữu hoặc xóa tài khoản của chính mình nếu bạn là Chủ sở hữu hoặc Quản trị viên duy nhất của cây gia phả. Trước tiên, hãy cấp vai trò Chủ sở hữu cho một người dùng khác. Quản trị viên vẫn có thể thay đổi hoặc xóa chủ sở hữu cuối cùng của cây gia phả thuộc người dùng khác, vì họ có thể chỉ định một chủ sở hữu mới.
:::

## Xuất và nhập tài khoản người dùng

Các nút này hữu ích khi [di chuyển sang một phiên bản Gramps Web khác](../export/).

- **Xuất thông tin chi tiết người dùng** (biểu tượng tải xuống) – tải xuống một tệp JSON chứa tất cả tài khoản người dùng (không có mật khẩu, vì mật khẩu được lưu trữ dưới dạng mã hóa).
- **Nhập tài khoản người dùng** (biểu tượng group-add) – tải lên một tệp JSON đã xuất trước đó để tạo hàng loạt tài khoản người dùng. Tất cả người dùng được nhập sẽ cần đặt mật khẩu mới thông qua liên kết "Quên mật khẩu", vì không thể chuyển mật khẩu.

## Liên kết đăng ký (chỉ thiết lập nhiều cây gia phả)

Trong thiết lập nhiều cây gia phả, liên kết đăng ký dành cho người dùng mới được hiển thị ở đầu trang quản lý người dùng. Bạn có thể sao chép liên kết này và chia sẻ với những người bạn muốn mời đăng ký tài khoản trên cây gia phả của mình.

:::note
Trong thiết lập một cây gia phả, có một liên kết "Đăng ký" chung trên trang đăng nhập; liên kết đăng ký riêng cho từng cây gia phả chỉ cần thiết trong các cài đặt nhiều cây gia phả.
:::

## Quyền trò chuyện AI

Nếu trò chuyện AI đã được bật trên máy chủ, danh sách thả xuống ở đầu trang cho phép bạn kiểm soát những vai trò người dùng nào được phép sử dụng tính năng trò chuyện:

- Mọi người (bao gồm cả khách)
- Thành viên trở lên
- Cộng tác viên trở lên
- Biên tập viên trở lên
- Chỉ chủ sở hữu và quản trị viên
- Không ai (tắt trò chuyện cho tất cả người dùng)
