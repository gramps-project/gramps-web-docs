---
title: Giới hạn mức sử dụng CPU và bộ nhớ
description: Cách giảm mức sử dụng CPU và bộ nhớ của máy chủ Gramps Web bằng cách giới hạn số lượng worker Gunicorn và Celery.
---

Trong thiết lập dựa trên Docker được khuyến nghị, Gramps Web sử dụng [Gunicorn](https://gunicorn.org/) để
phục vụ backend và [Celery](https://docs.celeryq.dev) cho các tác vụ chạy nền. Trong cả hai trường hợp, có thể
chạy song song nhiều tiến trình worker, giúp ứng dụng phản hồi nhanh hơn từ góc nhìn của người dùng.
Tuy nhiên, việc tăng số lượng worker cũng làm tăng lượng RAM được sử dụng (ngay cả khi ứng dụng ở trạng thái không hoạt động)
và cho phép xử lý các yêu cầu song song có thể dẫn đến mức sử dụng CPU cao (đặc biệt khi nhiều người dùng
đang sử dụng ứng dụng cùng lúc). Cả Gunicorn và Celery đều cho phép giới hạn số lượng worker chạy song song.

## Xem thông tin về hệ thống của bạn

Trên Linux, bạn có thể kiểm tra số lượng lõi khả dụng trên hệ thống bằng lệnh sau:

```bash
lscpu | grep CPU
```

Để xem dung lượng bộ nhớ và không gian swap khả dụng, hãy sử dụng

```bash
free -h
```


## Giới hạn số lượng worker Gunicorn

Cách dễ nhất để thiết lập số lượng worker Gunicorn khi sử dụng image Docker Gramps Web mặc định là đặt
biến môi trường `GUNICORN_NUM_WORKERS`, chẳng hạn bằng cách khai báo biến này
trong tệp `docker-compose.yml`,
bên dưới mục "environment".

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

Xem [tài liệu Gunicorn](https://docs.gunicorn.org/en/stable/design.html#how-many-workers) để quyết định
số lượng worker lý tưởng.

:::note
Image Docker khởi chạy Gunicorn với tùy chọn `--preload`, vì vậy các worker chia sẻ bộ nhớ của ứng dụng đã được tải và mỗi worker bổ sung cần ít bộ nhớ hơn. Nếu bạn ghi đè lệnh Gunicorn, hãy giữ lại `--preload` để tận dụng điều này.
:::

## Giới hạn số lượng worker Celery

Để thiết lập số lượng worker Celery, hãy điều chỉnh thiết lập `concurrency` trong tệp Docker compose:

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

Xem [tài liệu Celery](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency) để quyết định
số lượng worker lý tưởng.

:::note
Nếu bỏ qua cờ `concurrency` (như trong tài liệu Gramps Web cho đến v2.5.0), giá trị mặc định sẽ là số lõi CPU khả dụng trên hệ thống, điều này có thể tiêu tốn một lượng bộ nhớ đáng kể.
:::
