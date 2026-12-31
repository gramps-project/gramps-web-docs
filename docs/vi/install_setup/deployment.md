---
title: Triển khai Gramps Web với Docker
description: Hướng dẫn từng bước để tự lưu trữ Gramps Web trên máy chủ của bạn bằng Docker Compose.
---

Tùy chọn thuận tiện nhất để lưu trữ Gramps Web trên máy chủ của bạn (hoặc máy chủ ảo) là sử dụng Docker Compose.

Chúng tôi giả định rằng Docker và Docker Compose đã được cài đặt trên hệ thống của bạn. Bạn có thể sử dụng Windows, Mac OS hoặc Linux làm hệ thống máy chủ. Các kiến trúc được hỗ trợ không chỉ bao gồm x86-64 (các hệ thống máy tính để bàn), mà còn cả các hệ thống ARM như Raspberry Pi, có thể hoạt động như một máy chủ web chi phí thấp nhưng đủ mạnh.

:::note
Bạn không cần cài đặt Gramps trên máy chủ vì Gramps đã được chứa trong image Docker.
:::

## Bước 1: Cấu hình Docker

Tạo một tệp mới trên máy chủ có tên `docker-compose.yml` và chèn nội dung sau: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Thao tác này sẽ tạo sáu volume được đặt tên để đảm bảo tất cả dữ liệu liên quan vẫn được lưu giữ khi khởi động lại container.

:::note
Nếu bạn điều chỉnh tệp này hoặc sử dụng một nền tảng container khác, hãy giữ lại cả ba dịch vụ: máy chủ web, worker Celery và Redis (hoặc Valkey).
Worker chạy các tác vụ dài như nhập dữ liệu, lập chỉ mục tìm kiếm và tạo báo cáo, đồng thời cần cùng cấu hình và volume như máy chủ web.
Chỉ chạy container máy chủ web không được hỗ trợ trong môi trường production, và việc thiết lập `CELERY_CONFIG` mà không có worker đang chạy sẽ khiến các tác vụ bị kẹt trong hàng đợi.
:::

Đặt `GRAMPSWEB_BASE_URL` thành địa chỉ mà Gramps Web sẽ được truy cập, ví dụ: `https://gramps.mydomain.com`. Giá trị này được dùng để tạo các liên kết trong email, chẳng hạn như liên kết đặt lại mật khẩu. Để gửi email, hãy thêm cả các cài đặt email được mô tả trong phần [cấu hình](../configuration/).

:::caution
Thao tác trên sẽ cung cấp API tại cổng 80 của máy chủ **mà không có bảo vệ SSL/TLS**. Bạn có thể sử dụng cách này để kiểm thử cục bộ, nhưng không được đưa trực tiếp lên internet vì hoàn toàn không an toàn!
:::

## Bước 2: Bảo mật truy cập bằng SSL/TLS

API web **phải** được cung cấp cho internet công cộng qua HTTPS. Có một số tùy chọn, ví dụ:

- Sử dụng dịch vụ lưu trữ Docker có tích hợp SSL/TLS tự động
- Sử dụng Reverse Proxy Nginx với chứng chỉ Let's Encrypt

Xem [Docker với Let's Encrypt](../lets_encrypt/) để biết cách thiết lập tùy chọn sau.

Nếu bạn dự định chỉ sử dụng Gramps Web trên mạng cục bộ, bạn có thể bỏ qua bước này.

## Bước 3: Khởi động máy chủ

Chạy

```
docker compose up -d
```

Trong lần chạy đầu tiên, ứng dụng sẽ hiển thị trình hướng dẫn thiết lập lần đầu, cho phép bạn

- Tạo tài khoản cho người dùng chủ sở hữu (quản trị viên)
- Nhập cây gia phả ở định dạng Gramps XML (`.gramps`)

## Bước 4: Tải tệp phương tiện lên

Có một số tùy chọn để tải tệp phương tiện lên.

- Khi sử dụng các tệp được lưu trữ trên cùng máy chủ với Gramps Web, bạn có thể gắn một thư mục vào container Docker thay vì sử dụng volume được đặt tên, tức là `/home/server_user/gramps_media/:/app/media`thay vì `gramps_media:/app/media`, rồi tải các tệp phương tiện của bạn vào đó.
- Khi sử dụng các tệp phương tiện [được lưu trữ trên S3](../s3/), bạn có thể sử dụng Addon S3 Media Uploader
- Tùy chọn được cho là thuận tiện nhất là sử dụng [Gramps Web Sync](../../administration/sync/).
