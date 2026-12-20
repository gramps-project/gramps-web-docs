---
title: Quản lý người dùng
description: Cách chủ sở hữu cây phả hệ xem, thêm, chỉnh sửa, xóa và xuất tài khoản người dùng, cũng như thiết lập vai trò và quyền trò chuyện AI trong Gramps Web.
---

Giao diện quản lý người dùng có thể được truy cập qua **Cài đặt > Quản lý người dùng** (biểu tượng người dùng trên thanh ứng dụng phía trên). Giao diện này chỉ khả dụng với người dùng có vai trò Chủ sở hữu hoặc Quản trị viên.

## Vai trò người dùng

Xem [Hệ thống người dùng](../../install_setup/users/) để biết mô tả đầy đủ về các vai trò người dùng hiện có và quyền của chúng. Điểm khác biệt chính giữa khách và thành viên là khách không thể xem [bản ghi riêng tư](../../user-guide/privacy/), vì vậy hãy chọn vai trò phù hợp với những gì bạn đánh dấu là riêng tư.

## Xem và lọc người dùng

Các tài khoản chưa thể đăng nhập được liệt kê riêng trong **Tài khoản đang chờ xử lý**: người dùng *chưa xác nhận* chưa xác nhận địa chỉ email của họ, còn người dùng *bị vô hiệu hóa* đang chờ bạn [cấp vai trò cho họ](#edit-a-user). Phần này chỉ được hiển thị khi có các tài khoản như vậy và các bộ lọc bên dưới không áp dụng cho phần này.

**Phương thức đăng nhập được liên kết** liệt kê các nhà cung cấp bên ngoài (xem [xác thực OIDC](../../install_setup/oidc/)) mà người dùng đã liên kết. Mục này không cho biết người dùng có thể đăng nhập bằng mật khẩu hay không.

## Chỉnh sửa người dùng

Nhấp vào biểu tượng chỉnh sửa (bút chì) trên bất kỳ hàng nào để mở hộp thoại chỉnh sửa. Bạn có thể thay đổi:

- Họ tên
- Địa chỉ email
- Vai trò

Đây là cách chính để **kích hoạt người dùng mới tự đăng ký**: thay đổi vai trò của họ từ *bị vô hiệu hóa* thành bất kỳ vai trò đang hoạt động nào (ví dụ: Thành viên hoặc Biên tập viên).

Hộp thoại chỉnh sửa cũng có thể liên kết tài khoản với người trong cây phả hệ sử dụng tài khoản đó (Gramps Web API 3.27 trở lên). Nếu người dùng chưa chọn [Người gốc](../../user-guide/first-login/) trên một thiết bị, người được liên kết sẽ được sử dụng. Người dùng có thể xem liên kết này trong phần cài đặt của họ nhưng không thể thay đổi. Trong thiết lập nhiều cây, chỉ có thể liên kết người dùng thuộc cây của bạn.

Nếu liên kết trong email chào mừng (xem [bên dưới](#add-a-user-manually)) đã hết hạn, **Gửi email chào mừng** trong hộp thoại chỉnh sửa sẽ gửi một liên kết mới.

Địa chỉ email không bắt buộc phải là duy nhất (kể từ Gramps Web API 3.22), vì vậy nhiều tài khoản có thể dùng chung một địa chỉ.

Việc vô hiệu hóa người dùng hoặc thay đổi mật khẩu của họ sẽ kết thúc tất cả các phiên của họ trong vòng 15 phút.

:::note
Chủ sở hữu không thể chỉnh sửa, thay đổi mật khẩu hoặc xóa người dùng có vai trò cao hơn, chẳng hạn như quản trị viên trang web. Những người dùng có cùng vai trò, chẳng hạn như hai chủ sở hữu của một cây, có thể quản lý lẫn nhau.
:::

## Thêm người dùng thủ công

Nhấp vào **Thêm người dùng mới** để tạo tài khoản mà không yêu cầu tự đăng ký.

Nếu máy chủ có thể [gửi email](../../install_setup/configuration/) và chạy Gramps Web API 3.27 trở lên, bạn có thể để người dùng tự đặt mật khẩu: khi chọn **Gửi email chào mừng**, người dùng sẽ nhận được email kèm liên kết để chọn mật khẩu.

## Hợp nhất hai người dùng

Nếu một người có hai tài khoản – chẳng hạn một tài khoản do tự đăng ký và một tài khoản do đăng nhập một lần – quản trị viên trang web có thể hợp nhất chúng bằng **Hợp nhất vào…** trong hộp thoại chỉnh sửa của tài khoản cần xóa (Gramps Web API 3.26 trở lên). Tài khoản đó sẽ bị xóa, còn các phương thức đăng nhập và lịch sử chỉnh sửa của tài khoản đó sẽ được chuyển sang tài khoản bạn giữ lại.

## Xóa người dùng

Nhấp vào biểu tượng xóa (thùng rác) trên bất kỳ hàng nào và xác nhận trong hộp thoại. Không thể hoàn tác thao tác này.

:::note
Để ngăn cây phả hệ rơi vào tình trạng không còn ai có thể quản trị, bạn không thể hạ vai trò của chính mình xuống dưới Chủ sở hữu hoặc xóa tài khoản của chính mình nếu bạn là Chủ sở hữu hoặc Quản trị viên duy nhất của cây. Trước tiên, hãy thăng cấp một người dùng khác lên Chủ sở hữu. Quản trị viên vẫn có thể thay đổi hoặc xóa chủ sở hữu cuối cùng của cây thuộc người dùng khác, vì họ có thể chỉ định chủ sở hữu mới.
:::

## Xuất và nhập tài khoản người dùng

Các nút này hữu ích khi [di chuyển sang một phiên bản Gramps Web khác](../export/).

- **Xuất** – tải xuống tệp JSON chứa tất cả tài khoản người dùng (không bao gồm mật khẩu, vì mật khẩu được lưu trữ dưới dạng mã hóa).
- **Nhập** – tải lên tệp JSON đã xuất trước đó để tạo hàng loạt tài khoản người dùng. Tất cả người dùng được nhập sẽ cần đặt mật khẩu mới thông qua liên kết "Quên mật khẩu", vì không thể chuyển mật khẩu.

## Liên kết đăng ký (chỉ thiết lập nhiều cây)

Trong thiết lập nhiều cây, liên kết đăng ký dành cho người dùng mới nằm trong phần **Đăng ký** ở đầu trang quản lý người dùng. Bạn có thể sao chép liên kết này và chia sẻ với những người bạn muốn mời đăng ký tài khoản trên cây của mình. Phần này bị ẩn khi tính năng đăng ký bị vô hiệu hóa cho cây.

:::note
Trong thiết lập một cây, có một liên kết "Đăng ký" chung trên trang đăng nhập; liên kết đăng ký riêng theo cây chỉ cần thiết trong các cài đặt nhiều cây.
:::

## Quyền trò chuyện AI

Nếu tính năng trò chuyện AI đã được bật trên máy chủ, phần **Trợ lý** ở đầu trang cho phép bạn kiểm soát những vai trò người dùng nào được phép sử dụng tính năng trò chuyện:

- Mọi người (bao gồm cả khách)
- Thành viên trở lên
- Cộng tác viên trở lên
- Biên tập viên trở lên
- Chỉ chủ sở hữu và quản trị viên
- Không ai (tắt trò chuyện cho tất cả người dùng)
