---
title: Cập nhật Gramps Web
description: Cách cập nhật cài đặt Gramps Web dựa trên Docker Compose lên phiên bản mới nhất.
---

Nếu bạn đang sử dụng một trong các phương thức cài đặt dựa trên Docker Compose, việc cập nhật Gramps Web lên phiên bản mới nhất rất đơn giản. Trong thư mục chứa `docker-compose.yml`, hãy chạy các lệnh sau

```bash
docker compose pull
docker compose up -d
```

Đối với các lần nâng cấp phiên bản nhỏ của [Gramps Web API](https://github.com/gramps-project/gramps-web-api), chỉ cần thực hiện như trên. Tuy nhiên, hãy theo dõi [ghi chú phát hành của Gramps Web API](https://github.com/gramps-project/gramps-web-api/releases), vì có thể có những thay đổi không tương thích ngược yêu cầu bạn chú ý hoặc thay đổi cấu hình bổ sung.

Lưu ý rằng image Docker `grampsweb:latest` mặc định luôn kết hợp phiên bản API mới nhất với phiên bản frontend mới nhất. Nếu bạn muốn nâng cấp riêng hai thành phần này — điều hoàn toàn có thể — bạn cần một thiết lập phức tạp hơn so với mô tả tại đây.
