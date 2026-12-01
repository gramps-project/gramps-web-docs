---
title: Thiết lập để lưu trữ nhiều cây
description: Cách lưu trữ nhiều cây gia phả riêng biệt trên một máy chủ Gramps Web và cách thêm cây cùng người dùng vào các cây đó.
---

Theo mặc định, Gramps Web chỉ cho phép truy cập một cơ sở dữ liệu cây gia phả duy nhất (&ldquo;cây&rdquo;), được chỉ định trong tệp cấu hình.

Tuy nhiên, bắt đầu từ phiên bản 0.7.0 của phần phụ trợ Gramps Web API, bạn cũng có thể cung cấp nhiều cây từ một bản cài đặt duy nhất. Tuy nhiên, mỗi người dùng (hiện tại) chỉ được liên kết với một cây duy nhất, vì vậy thiết lập này không phù hợp để chia sẻ cây giữa những người dùng, mà phù hợp để lưu trữ nhiều phiên bản Gramps Web tách biệt.

## Bật hỗ trợ nhiều cây

Để bật hỗ trợ nhiều cây, tùy chọn cấu hình `TREE` phải được đặt thành một dấu hoa thị `*`, chẳng hạn trong tệp cấu hình:

```python
TREE = "*"
```

Thao tác này sẽ làm cho tất cả cây trong thư mục cơ sở dữ liệu Gramps của máy chủ có thể truy cập được (nếu người dùng có đủ quyền). ID của cây là tên của thư mục con. Bạn có thể liệt kê các cây hiện có (tên và ID) bằng lệnh

```bash
python -m gramps_webapi --config /app/config/config.cfg tree list
```

Ngoài ra, bạn nên đặt tùy chọn cấu hình `MEDIA_PREFIX_TREE` thành `True` để đảm bảo các tệp phương tiện được lưu trữ trong các thư mục con riêng biệt. Nếu không, người dùng có thể truy cập các tệp phương tiện thuộc về một cây mà họ không có quyền truy cập!

## Thêm tài khoản người dùng vào một cây cụ thể

Để thêm một người dùng vào một cây cụ thể, chỉ cần thêm tùy chọn dòng lệnh `--tree TREEID` vào lệnh thêm người dùng. Bạn cũng có thể gửi POST đến endpoint `/users/` với thuộc tính `tree` được đặt trong payload JSON.

Tên người dùng phải là duy nhất trên *tất cả* các cây. Địa chỉ email không cần phải là duy nhất (kể từ Gramps Web API 3.22), vì vậy cùng một người có thể có tài khoản trong nhiều cây, sử dụng một địa chỉ email duy nhất.

## Tạo cây mới

Để tạo một cây mới, bạn nên gửi POST đến endpoint `/trees/` thay vì sử dụng Gramps CLI. Thao tác này sẽ sử dụng UUIDv4 làm ID cây, giúp tăng cường bảo mật vì không thể đoán được tên. Các cây mới được tạo sẽ sử dụng phần phụ trợ cơ sở dữ liệu được đặt trong tùy chọn cấu hình `NEW_DB_BACKEND`: SQLite (mặc định) hoặc SharedPostgreSQL. Xem [Sử dụng cơ sở dữ liệu PostgreSQL](../postgres/) để biết chi tiết.


## Ủy quyền

Để ủy quyền (lấy mã thông báo), chỉ cần tên người dùng và mật khẩu, giống như trong chế độ một cây, vì ID cây đã được biết đối với mỗi người dùng, nên bạn không cần cung cấp ID đó.


## Di chuyển các tệp phương tiện hiện có

Nếu bạn muốn di chuyển một phiên bản Gramps Web hiện có sang hỗ trợ nhiều cây và đang sử dụng các tệp phương tiện cục bộ, bạn chỉ cần chuyển chúng vào một thư mục con của vị trí ban đầu, với tên là ID cây.

Nếu bạn đang sử dụng các tệp phương tiện được lưu trữ trên S3, bạn có thể sử dụng tập lệnh được cung cấp trong thư mục `scripts` của kho lưu trữ `gramps-web-api`:

```bash
python scripts/s3_rename.py BUCKET_NAME TREE_ID
```

Điều này giả định rằng các khóa truy cập liên quan đã được đặt làm biến môi trường.

## Di chuyển cơ sở dữ liệu người dùng hiện có

Nếu bạn muốn bật hỗ trợ nhiều cây và sử dụng lại những người dùng hiện có, bạn cần chỉ định cho họ một cây cụ thể. Bạn có thể sử dụng lệnh sau được cung cấp cho mục đích này,

```bash
python -m gramps_webapi --config /app/config/config.cfg user fill-tree TREE_ID
```


## Tùy chỉnh frontend

Trang đăng ký có thể truy cập từ trang đăng nhập không hoạt động trong thiết lập nhiều cây, vì cần chỉ định một cây khi đăng ký. Do đó, bạn nên đặt `hideRegisterLink` thành `true` trong [cấu hình frontend](../frontend-config/).
