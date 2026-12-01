---
title: Thiết lập TrueNAS
description: Cách cài đặt Gramps Web dưới dạng ứng dụng Docker Compose trên TrueNAS Community Edition 25.04 trở lên.
---

Hướng dẫn này giải thích cách thiết lập Gramps Web trên TrueNAS Community Edition 25.04.

:::caution
Hướng dẫn này dành cho TrueNAS Community Edition 25.04 trở lên, phiên bản đã giới thiệu hệ thống ứng dụng mới dựa trên Docker Compose. Hướng dẫn này không áp dụng cho các phiên bản TrueNAS cũ hơn.
:::

## Điều kiện tiên quyết

- TrueNAS Community Edition 25.04 trở lên
- Có kiến thức cơ bản về giao diện web TrueNAS
- Một dataset để lưu trữ dữ liệu Gramps Web

## Tổng quan

TrueNAS Community Edition 25.04 đã giới thiệu hệ thống ứng dụng mới dựa trên Docker Compose, thay thế phương pháp trước đây dựa trên biểu đồ Helm. Hướng dẫn này sẽ hướng dẫn bạn tạo một ứng dụng tùy chỉnh cho Gramps Web bằng Docker Compose.

## Bước 1: Chuẩn bị bộ nhớ lưu trữ

1. Điều hướng đến **Datasets** trong giao diện web TrueNAS
2. Tạo một dataset mới cho Gramps Web (ví dụ: `grampsweb`). Ghi lại đường dẫn đầy đủ đến dataset này, ví dụ: `/mnt/storage/grampsweb`, vì bạn sẽ cần đến nó sau này.

Tạo các thư mục con cho những thành phần khác nhau:
- `users` - Cơ sở dữ liệu người dùng
- `database` - (Các) tệp cơ sở dữ liệu Gramps
- `media` - Tệp phương tiện



## Bước 2: Tạo ứng dụng Docker Compose

1. Điều hướng đến **Apps** trong giao diện web TrueNAS
2. Nhấp vào **Discover Apps**
3. Tìm kiếm "Gramps Web" và nhấp vào ứng dụng đó
4. Nhấp vào "Install"

Thao tác này sẽ đưa bạn đến trang cấu hình ứng dụng.

## Bước 3: Cấu hình ứng dụng

### Cấu hình Gramps Web

- **Múi giờ:** Đặt theo múi giờ địa phương của bạn (ví dụ: `Europe/Berlin`)
- **Mật khẩu Redis:** Đặt mật khẩu cho Redis. Mật khẩu này chỉ được ứng dụng sử dụng nội bộ.
- **Tắt telemetry:** vui lòng để trống ô này – xem [chi tiết tại đây](../telemetry/).
- **Khóa bí mật:** điều quan trọng là bạn phải đặt giá trị mạnh và duy nhất cho mục này. Xem [cấu hình máy chủ](../configuration/#existing-configuration-settings) để biết hướng dẫn tạo khóa ngẫu nhiên.
- **Additional Environment Variables:** Bạn cần đặt tất cả [tùy chọn cấu hình](../configuration/) bổ sung dưới dạng các biến môi trường có tiền tố `GRAMPSWEB_`. Vui lòng xem kỹ [tài liệu cấu hình](../configuration/) – chẳng hạn như việc các giá trị boolean phải được đặt là `true` hoặc `false` (viết thường toàn bộ) khi sử dụng dưới dạng biến môi trường, đây là một lỗi thường gặp.

Bạn **ít nhất** cần đặt `GRAMPSWEB_BASE_URL` thành URL mà tại đó phiên bản Gramps Web của bạn sẽ có thể được truy cập – điều này cần thiết để ứng dụng hoạt động đúng cách.

Bạn cũng có thể muốn thiết lập cấu hình email ở giai đoạn này, cấu hình này cần thiết, chẳng hạn, cho việc đặt lại mật khẩu. Các biến môi trường liên quan là:

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

Bạn có thể thay đổi tất cả cài đặt cấu hình sau này bằng cách nhấp vào "Edit" trong giao diện TrueNAS Apps.


### Cấu hình bộ nhớ lưu trữ

- **Users Storage**: Chọn đường dẫn đến thư mục `users` bạn đã tạo trước đó.
- **Index Storage**: Bạn có thể giữ nguyên cài đặt mặc định "ixVolume (Dataset created automatically by the system)"
- **Thumbnail Cache Storage**: Bạn có thể giữ nguyên cài đặt mặc định "ixVolume (Dataset created automatically by the system)"
- **Cache Storage**: Bạn có thể giữ nguyên cài đặt mặc định "ixVolume (Dataset created automatically by the system)"
- **Media Storage**: Chọn đường dẫn đến thư mục `media` bạn đã tạo trước đó.
- **Gramps Database Storage**: Chọn đường dẫn đến thư mục `database` bạn đã tạo trước đó.

### Cấu hình tài nguyên

Chúng tôi khuyến nghị bạn cấp phát ít nhất 2 CPU và 4096 MB RAM để đảm bảo ứng dụng hoạt động ổn định.


## Bước 4: Truy cập Gramps Web

Sau khi ứng dụng được triển khai, bạn có thể truy cập Gramps Web bằng cách nhấp vào nút "Web UI" trong giao diện TrueNAS Apps. Bạn sẽ thấy trình hướng dẫn thiết lập ban đầu "Welcome to Gramps Web".

Nếu bạn muốn cho phép người dùng truy cập giao diện Gramps Web của mình, **không** được công khai trực tiếp ứng dụng lên Internet mà hãy chuyển sang bước tiếp theo.


## Bước 5: Thiết lập proxy ngược

Để cung cấp Gramps Web một cách an toàn cho người dùng, bạn nên thiết lập proxy ngược. Việc này cho phép bạn quản lý chứng chỉ SSL/TLS và kiểm soát quyền truy cập.

Lựa chọn dễ nhất là sử dụng ứng dụng Nginx Proxy Manager chính thức của TrueNAS. Tìm ứng dụng này trong giao diện TrueNAS Apps và cài đặt. Bạn có thể giữ nguyên tất cả cài đặt mặc định, nhưng chúng tôi khuyến nghị bạn đặt thêm một biến môi trường: `DISABLE_IPV6` với giá trị `true` để tránh các sự cố tiềm ẩn liên quan đến IPv6.

Sau khi triển khai, hãy mở giao diện web Nginx Proxy Manager và tạo một proxy host mới với các cài đặt sau:

- Scheme: `http`
- Forward Hostname / IP: tên máy chủ TrueNAS của bạn (ví dụ: `truenas`)
- Forward Port: cổng được gán cho ứng dụng Gramps Web của bạn (kiểm tra giao diện TrueNAS Apps để biết cổng chính xác)
- Trong thẻ "SSL", chọn "Force SSL"
- Trong mục "SSL Certificates", chọn "Add SSL Certificate" > "Let's Encrypt" để tạo chứng chỉ Let's Encrypt mới cho miền của bạn.

Vui lòng xem [tài liệu Nginx Proxy Manager](https://nginxproxymanager.com/guide/) để biết thêm chi tiết về cách cấu hình bộ định tuyến và lấy chứng chỉ SSL.
