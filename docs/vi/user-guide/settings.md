---
title: Cài đặt người dùng
description: Cách thay đổi tài khoản, mật khẩu, phương thức đăng nhập, ngôn ngữ, giao diện và tùy chọn cây gia phả của bạn trong Gramps Web, cũng như lấy mã thông báo API.
---

Bạn có thể truy cập Cài đặt người dùng thông qua biểu tượng người dùng trên thanh ứng dụng phía trên, sau đó chọn **Cài đặt người dùng**. Trang được sắp xếp thành các phần có thể thu gọn. Các thay đổi có hiệu lực ngay lập tức, trừ khi có ghi chú khác.

:::note
Các thay đổi trong Cài đặt người dùng chỉ ảnh hưởng đến tài khoản của bạn. Các cài đặt ảnh hưởng đến tất cả người dùng của cây được quản lý trong [Cài đặt quản trị](../../administration/settings/).
:::

## Tài khoản

Bao gồm thông tin hồ sơ, thông tin xác thực và bảo mật tài khoản của bạn.

### Thông tin người dùng

Hiển thị **tên người dùng** và **vai trò người dùng** hiện tại của bạn (ví dụ: Khách, Thành viên, Biên tập viên). Đây là các thông tin chỉ đọc.

### Thay đổi e-mail

Nhập địa chỉ e-mail mới và nhấp vào **Gửi** để cập nhật địa chỉ liên kết với tài khoản của bạn. Địa chỉ e-mail được sử dụng để đặt lại mật khẩu và (nếu được cấu hình) gửi thông báo.

### Thay đổi mật khẩu

Nhập mật khẩu hiện tại và mật khẩu mới, sau đó nhấp vào **Gửi**. Bạn vẫn đăng nhập trên thiết bị hiện tại, trong khi các phiên trên những thiết bị và trình duyệt khác sẽ kết thúc trong vòng 15 phút. Nếu bạn quên mật khẩu hiện tại, hãy sử dụng liên kết **Quên mật khẩu** trên trang đăng nhập.

Phần này bị ẩn nếu máy chủ chỉ cho phép đăng nhập thông qua một nhà cung cấp bên ngoài (xem [xác thực OIDC](../../install_setup/oidc/)).

### Phương thức đăng nhập được liên kết

Nếu máy chủ của bạn cung cấp tính năng đăng nhập một lần (xem [xác thực OIDC](../../install_setup/oidc/)), bạn có thể liên kết một tài khoản từ một nhà cung cấp, chẳng hạn như Google hoặc hệ thống đăng nhập của tổ chức bạn, với tài khoản Gramps Web của bạn. Sau đó, bạn có thể đăng nhập bằng nhà cung cấp đó và truy cập tài khoản hiện có, cùng với vai trò và các chỉnh sửa của bạn. Phần này chỉ xuất hiện khi tính năng đăng nhập một lần được bật và máy chủ hỗ trợ liên kết (Gramps Web API 3.24 trở lên).

Để liên kết tài khoản, hãy nhấp vào **Liên kết với** và tên của nhà cung cấp, đăng nhập tại nhà cung cấp, rồi bạn sẽ được đưa trở lại phần cài đặt. Nếu bạn chưa đăng nhập gần đây, trước tiên bạn sẽ được yêu cầu đăng nhập lại.

Một tài khoản nhà cung cấp chỉ có thể được liên kết với một tài khoản Gramps Web. Nếu bạn thấy thông báo "Đăng nhập này đã được liên kết với một tài khoản khác", tài khoản đó đã được liên kết ở nơi khác, chẳng hạn như với tài khoản được tạo khi bạn đăng nhập lần đầu bằng nhà cung cấp đó. Quản trị viên có thể xóa tài khoản kia, sau đó bạn có thể liên kết tài khoản đó với tài khoản của mình.

Để hủy liên kết tài khoản, hãy nhấp vào **Hủy liên kết**. Nếu đó là phương thức đăng nhập được liên kết cuối cùng của bạn, bạn cũng cần nhập mật khẩu để vẫn có thể đăng nhập sau đó. Nếu tài khoản của bạn được tạo thông qua tính năng đăng nhập một lần và bạn chưa từng đặt mật khẩu, hãy sử dụng **Quên mật khẩu** trên trang đăng nhập để đặt mật khẩu trước (việc này yêu cầu máy chủ gửi e-mail). Nếu máy chủ chỉ cho phép đăng nhập thông qua một nhà cung cấp, tài khoản được liên kết cuối cùng không thể bị hủy liên kết.

## Giao diện

Điều khiển các tùy chọn hiển thị được lưu trên thiết bị của bạn.

### Ngôn ngữ

Chọn ngôn ngữ cho giao diện Gramps Web. Cài đặt ngôn ngữ được lưu trong bộ nhớ cục bộ của trình duyệt và chỉ áp dụng cho thiết bị hiện tại.

### Giao diện

Chọn một trong các tùy chọn:

- **Hệ thống** – theo tùy chọn giao diện sáng/tối của hệ điều hành (mặc định)
- **Sáng** – luôn sử dụng giao diện sáng
- **Tối** – luôn sử dụng giao diện tối

Cài đặt giao diện được lưu trong bộ nhớ cục bộ của trình duyệt.

### Tùy chọn cây gia phả

#### Chế độ xem cây gia phả mặc định

Thiết lập loại biểu đồ mở theo mặc định khi bạn truy cập trang [Cây gia phả](../tree/). Các tùy chọn gồm Cây tổ tiên, Cây hậu duệ, Biểu đồ đồng hồ cát, Biểu đồ quan hệ, Biểu đồ hình quạt và Tuổi thọ.

Tùy chọn này được lưu trong bộ nhớ cục bộ của trình duyệt.

## Plugin

Nếu chủ sở hữu cây của bạn đã cài đặt [plugin](../../administration/plugins/), chúng sẽ được liệt kê trong **Cài đặt > Plugin**. Plugin chỉ chạy cho bạn sau khi bạn bật **Tải**, riêng trong từng trình duyệt. Sau đó, plugin có thể xem và thay đổi mọi thứ mà bạn có thể xem và thay đổi.

## Công cụ dành cho nhà phát triển

### Mã thông báo API

Sao chép mã thông báo phiên hiện tại của bạn vào bảng tạm. Mã thông báo này có thể được sử dụng để xác thực trực tiếp với REST API, chẳng hạn như trong giao diện người dùng Swagger tương tác được cung cấp bởi phiên bản Gramps Web của bạn tại `/api/swagger-ui`.

Nhấp vào **Khởi chạy Swagger** để mở giao diện người dùng Swagger trong một tab mới với phiên của bạn đã sẵn sàng.

:::note
Mã thông báo phiên chỉ có hiệu lực trong thời gian ngắn. Hãy sao chép mã ngay trước khi sử dụng trong Swagger vì mã có thể hết hạn.
:::
