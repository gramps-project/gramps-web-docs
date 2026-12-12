---
title: Quản lý người dùng
description: Cách chủ sở hữu cây phả hệ xem, thêm, chỉnh sửa, xóa và xuất tài khoản người dùng, cũng như thiết lập vai trò và quyền trò chuyện AI trong Gramps Web.
---

Giao diện quản lý người dùng có thể được truy cập qua **Cài đặt > Quản lý người dùng** (biểu tượng người dùng trên thanh ứng dụng phía trên). Giao diện này chỉ khả dụng với người dùng có vai trò Chủ sở hữu hoặc Quản trị viên.

## Vai trò người dùng

Xem [Hệ thống người dùng](../../install_setup/users/) để biết mô tả đầy đủ về các vai trò người dùng hiện có và quyền của chúng. Điểm khác biệt chính giữa khách và thành viên là khách không thể xem [bản ghi riêng tư](../../user-guide/privacy/), vì vậy hãy lựa chọn vai trò phù hợp với những gì bạn đánh dấu là riêng tư.

## Xem và lọc người dùng

Trang quản lý người dùng hiển thị một bảng gồm tất cả tài khoản người dùng đã đăng ký với các cột sau:

- **Tên người dùng** – tên đăng nhập
- **Họ tên** – tên hiển thị
- **Email** – địa chỉ email của người dùng
- **Vai trò** – vai trò được gán (Khách, Thành viên, Cộng tác viên, Biên tập viên, Chủ sở hữu hoặc Quản trị viên)
- **Nguồn tài khoản** – "Mật khẩu" (tài khoản cục bộ) hoặc tên của nhà cung cấp danh tính bên ngoài (ví dụ: khi sử dụng OIDC)

Sử dụng trường tìm kiếm và danh sách thả xuống vai trò ở đầu bảng để lọc danh sách. Nhấp vào nút xóa bộ lọc để đặt lại tất cả bộ lọc.

## Chỉnh sửa người dùng

Nhấp vào biểu tượng chỉnh sửa (bút chì) trên bất kỳ hàng nào để mở hộp thoại chỉnh sửa. Bạn có thể thay đổi:

- Họ tên
- Địa chỉ email
- Vai trò

Đây là cách chính để **kích hoạt người dùng mới tự đăng ký**: thay đổi vai trò của họ từ *bị vô hiệu hóa* sang bất kỳ vai trò đang hoạt động nào (ví dụ: Thành viên hoặc Biên tập viên).

Hộp thoại chỉnh sửa cũng có thể liên kết tài khoản với người trong cây phả hệ sử dụng tài khoản đó (Gramps Web API 3.27 trở lên). Nếu người dùng chưa chọn [Người chính](../../user-guide/first-login/) trên một thiết bị, người được liên kết sẽ được sử dụng. Người dùng có thể xem liên kết trong phần cài đặt của họ nhưng không thể thay đổi liên kết. Trong thiết lập nhiều cây phả hệ, chỉ người dùng thuộc cây phả hệ của bạn mới có thể được liên kết.

Nếu liên kết trong email chào mừng (xem [bên dưới](#add-a-user-manually)) đã hết hạn, **Gửi email chào mừng** trong hộp thoại chỉnh sửa sẽ gửi một liên kết mới.

Địa chỉ email không bắt buộc phải là duy nhất (kể từ Gramps Web API 3.22), vì vậy nhiều tài khoản có thể dùng chung một địa chỉ.

Việc vô hiệu hóa người dùng hoặc thay đổi mật khẩu của họ sẽ kết thúc tất cả phiên của họ trong vòng 15 phút.

:::note
Chủ sở hữu không thể chỉnh sửa, thay đổi mật khẩu hoặc xóa người dùng có vai trò cao hơn, chẳng hạn như quản trị viên trang web. Những người dùng có cùng vai trò, chẳng hạn như hai chủ sở hữu của một cây phả hệ, có thể quản lý lẫn nhau.
:::

## Thêm người dùng theo cách thủ công

Nhấp vào biểu tượng **thêm người dùng** (thêm người) phía trên bảng để tạo trực tiếp một tài khoản người dùng mới mà không yêu cầu tự đăng ký. Điền tên người dùng, họ tên, địa chỉ email, mật khẩu và vai trò vào hộp thoại, sau đó nhấp vào **Lưu**.

Nếu máy chủ có thể [gửi email](../../install_setup/configuration/) và chạy Gramps Web API 3.27 trở lên, bạn có thể để người dùng tự đặt mật khẩu: khi chọn **Gửi email chào mừng**, người dùng sẽ nhận được email có liên kết để chọn mật khẩu.

## Hợp nhất hai người dùng

Nếu một người có hai tài khoản – ví dụ: một tài khoản do tự đăng ký và một tài khoản từ đăng nhập một lần – quản trị viên trang web có thể hợp nhất chúng bằng **Hợp nhất vào…** trong hộp thoại chỉnh sửa của tài khoản cần xóa (Gramps Web API 3.26 trở lên). Tài khoản đó sẽ bị xóa, còn các phương thức đăng nhập và lịch sử chỉnh sửa của tài khoản sẽ được chuyển sang tài khoản bạn giữ lại.

## Xóa người dùng

Nhấp vào biểu tượng xóa (thùng rác) trên bất kỳ hàng nào và xác nhận trong hộp thoại. Không thể hoàn tác thao tác này.

:::note
Để ngăn cây phả hệ rơi vào tình trạng không còn ai có thể quản trị, bạn không thể hạ vai trò của chính mình xuống dưới Chủ sở hữu hoặc xóa tài khoản của chính mình nếu bạn là Chủ sở hữu hoặc Quản trị viên duy nhất của cây phả hệ. Trước tiên, hãy thăng cấp một người dùng khác lên Chủ sở hữu. Quản trị viên vẫn có thể thay đổi hoặc xóa chủ sở hữu cuối cùng của cây phả hệ thuộc người dùng khác, vì họ có thể chỉ định một chủ sở hữu mới.
:::

## Xuất và nhập tài khoản người dùng

Các nút này hữu ích khi [di chuyển sang một phiên bản Gramps Web khác](../export/).

- **Xuất thông tin người dùng** (biểu tượng tải xuống) – tải xuống một tệp JSON chứa tất cả tài khoản người dùng (không bao gồm mật khẩu, vì mật khẩu được lưu trữ dưới dạng mã hóa).
- **Nhập tài khoản người dùng** (biểu tượng thêm nhóm) – tải lên một tệp JSON đã xuất trước đó để tạo hàng loạt tài khoản người dùng. Tất cả người dùng được nhập sẽ cần đặt mật khẩu mới thông qua liên kết "Quên mật khẩu", vì không thể chuyển mật khẩu.

## Liên kết đăng ký (chỉ thiết lập nhiều cây phả hệ)

Trong thiết lập nhiều cây phả hệ, liên kết đăng ký dành cho người dùng mới được hiển thị ở đầu trang quản lý người dùng. Bạn có thể sao chép liên kết này và chia sẻ với những người bạn muốn mời đăng ký tài khoản trên cây phả hệ của mình.

:::note
Trong thiết lập một cây phả hệ, có một liên kết "Đăng ký" chung trên trang đăng nhập; liên kết đăng ký riêng cho từng cây phả hệ chỉ cần thiết trong các cài đặt nhiều cây phả hệ.
:::

## Quyền trò chuyện AI

Nếu trò chuyện AI đã được bật trên máy chủ, danh sách thả xuống ở đầu trang cho phép bạn kiểm soát những vai trò người dùng nào được phép sử dụng tính năng trò chuyện:

- Mọi người (bao gồm cả khách)
- Thành viên trở lên
- Cộng tác viên trở lên
- Biên tập viên trở lên
- Chỉ chủ sở hữu và quản trị viên
- Không ai (tắt trò chuyện cho tất cả người dùng)
