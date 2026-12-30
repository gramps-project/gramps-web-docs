---
title: Dùng thử cục bộ
description: Cách dùng thử Gramps Web trên máy tính của bạn bằng một lệnh Docker duy nhất.
---

Để dùng thử Gramps Web trên máy tính cục bộ của bạn (Linux, Mac hoặc Windows) mà không ảnh hưởng đến bản cài đặt Gramps Desktop, bạn có thể sử dụng Docker với lệnh sau:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Lệnh này sẽ tạo một phiên bản Gramps Web mới, trống, có thể truy cập tại [http://localhost:5055](http://localhost:5055), nơi bạn có thể tạo người dùng quản trị và nhập tệp Gramps XML.

:::note
Thiết lập đơn giản này chỉ nhằm mục đích dùng thử Gramps Web và không được hỗ trợ để sử dụng trong môi trường production.
Vì không cho phép chạy các tác vụ dài trong một tiến trình riêng, việc nhập tệp Gramps XML lớn có thể thất bại do hết thời gian chờ trong trình hướng dẫn chạy lần đầu.
:::

Để sử dụng các tệp phương tiện từ máy tính của bạn, bạn có thể gắn thư mục phương tiện Gramps vào container bằng

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Lưu ý rằng thao tác này sẽ không duy trì các thay đổi bạn thực hiện đối với cơ sở dữ liệu khi bạn khởi động lại container. Để thiết lập Gramps Web đúng cách, hãy tiếp tục đọc về [Triển khai](../deployment/).
