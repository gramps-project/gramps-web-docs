---
title: Thiết lập HTTPS với Let's Encrypt và Docker Compose
description: Cách cung cấp Gramps Web qua HTTPS bằng proxy ngược Nginx và chứng chỉ Let's Encrypt tự động trong Docker Compose.
---

Khi được cung cấp trên Internet công cộng, Gramps Web **bắt buộc** phải sử dụng mã hóa HTTPS.

Một lựa chọn đặc biệt thuận tiện là sử dụng proxy ngược Nginx được chạy trong Docker với tính năng tự động tạo chứng chỉ Let's Encrypt. Điều này được thực hiện bằng [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/docker-compose.yml) này.
([nginx_proxy.conf](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-letsencrypt/nginx_proxy.conf) cần được lưu trữ trong cùng một thư mục để cho phép tải các tệp phương tiện lớn lên Gramps Web.)

Vui lòng xem tài liệu [acme-companion](https://github.com/nginx-proxy/acme-companion) để biết cách thiết lập miền của bạn.
