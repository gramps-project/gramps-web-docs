---
title: Sử dụng cơ sở dữ liệu PostgreSQL
description: Cách lưu cây gia phả Gramps Web, cơ sở dữ liệu người dùng và chỉ mục tìm kiếm trong PostgreSQL thay vì SQLite.
---

Theo mặc định, Gramps Web lưu mỗi cây gia phả trong một tệp cơ sở dữ liệu SQLite riêng. Cách này không cần dịch vụ bổ sung, việc sao lưu đơn giản như sao chép tệp và hoạt động tốt với hầu hết các cài đặt, bao gồm cả những cài đặt [lưu trữ nhiều cây](../multi-tree/).

Ngoài ra, cây gia phả có thể được lưu trữ trên máy chủ PostgreSQL bằng addon SharedPostgreSQL, trong đó giữ tất cả các cây trong một cơ sở dữ liệu duy nhất. Điều này có thể phù hợp nếu bạn đã chạy một máy chủ PostgreSQL và muốn quản lý việc sao lưu cũng như giám sát ở đó, hoặc nếu bạn dự kiến có nhiều người dùng chỉnh sửa cùng lúc. PostgreSQL cũng có thể lưu trữ [cơ sở dữ liệu người dùng](#using-a-postgresql-database-for-the-user-database) và [chỉ mục tìm kiếm](#using-a-postgresql-database-for-the-search-index), độc lập với nơi lưu trữ các cây gia phả.

:::caution[Addon PostgreSQL không còn được khuyến nghị]
Addon PostgreSQL cũ, lưu một cây gia phả duy nhất cho mỗi cơ sở dữ liệu, không còn được khuyến nghị kể từ Gramps Web API 3.24 và sẽ không còn được hỗ trợ trong Gramps Web API 4.0, vì không tương thích với việc lưu trữ nhiều cây, vốn sẽ trở thành mặc định trong phiên bản đó. Nếu bạn đang sử dụng addon này, hãy xem [Di chuyển một cây từ addon PostgreSQL sang SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## Thiết lập máy chủ PostgreSQL

Tùy chọn đơn giản nhất là chạy máy chủ PostgreSQL trong một container trên cùng máy chủ Docker với Gramps Web, bằng Docker Compose.

Gramps cần các locale được cài đặt trên máy chủ PostgreSQL để sắp xếp các đối tượng chính xác theo nhiều ngôn ngữ khác nhau, nhưng các image PostgreSQL mặc định không bao gồm locale nào. Image [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) bổ sung các locale này. Để sử dụng image này, hãy thêm phần sau vào `docker-compose.yml`:
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
và cũng thêm `postgres_data:` dưới dạng khóa trong phần `volumes:` của tệp YAML này. Image chứa hai cơ sở dữ liệu, mỗi cơ sở dữ liệu có người dùng và mật khẩu riêng: `gramps` dành cho dữ liệu phả hệ và `grampswebuser` dành cho cơ sở dữ liệu người dùng Gramps Web.

Nếu bạn sử dụng máy chủ PostgreSQL của riêng mình, hãy tạo một cơ sở dữ liệu có tên `gramps` mà người dùng được cấu hình có thể tạo bảng trong đó, đồng thời đảm bảo các locale mà người dùng của bạn cần đã được cài đặt.

## Cấu hình Gramps Web

Các cây gia phả mới được tạo trong cơ sở dữ liệu SharedPostgreSQL khi Gramps Web chạy ở [chế độ nhiều cây](../multi-tree/) và tùy chọn cấu hình `NEW_DB_BACKEND` được đặt thành `sharedpostgresql`. Với thiết lập Docker Compose ở trên, hãy thêm phần sau dưới khóa `environment:` của dịch vụ `grampsweb` trong `docker-compose.yml`:

```yaml
      # enable multi-tree mode
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # create new trees in the SharedPostgreSQL database
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # The host and port of the PostgreSQL server. The
      # host is the name of the PostgreSQL service above
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # The credentials must agree with the ones used for
      # the PostgreSQL container
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

Xem [Cấu hình](../configuration/) để biết mô tả về tất cả các tùy chọn này. Lưu ý rằng máy chủ và cổng được lưu cùng mỗi cây khi cây được tạo, vì vậy việc thay đổi chúng sau đó chỉ ảnh hưởng đến các cây mới.

## Tạo cây và nhập dữ liệu

Để tạo một cây mới, hãy gửi yêu cầu POST đến endpoint `/trees/` như mô tả trong [Thiết lập để lưu trữ nhiều cây](../multi-tree/#create-a-new-tree). Phản hồi chứa ID của cây mới, mà bạn cần dùng để [tạo tài khoản chủ sở hữu cây](../../administration/owner/#multi-tree-setup-create-tree-owner-account).

Sau khi chủ sở hữu cây đăng nhập, họ có thể [nhập](../../administration/import/) một cây gia phả hiện có, chẳng hạn như tệp XML Gramps được xuất từ Gramps Desktop, thông qua giao diện web.

## Sử dụng cơ sở dữ liệu PostgreSQL cho cơ sở dữ liệu người dùng

Cơ sở dữ liệu người dùng thường là một tệp SQLite, bất kể các cây gia phả được lưu trữ ở đâu. Để sử dụng PostgreSQL thay thế, hãy đặt tùy chọn cấu hình `USER_DB_URI` thành URL cơ sở dữ liệu PostgreSQL. Với image `gramps-postgres` ở trên, hãy sử dụng cơ sở dữ liệu `grampswebuser`:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Sử dụng cơ sở dữ liệu PostgreSQL cho chỉ mục tìm kiếm

Theo mặc định, chỉ mục tìm kiếm cũng được lưu trữ trong SQLite. Để sử dụng PostgreSQL thay thế, hãy đặt tùy chọn cấu hình `SEARCH_INDEX_DB_URI` thành URL cơ sở dữ liệu PostgreSQL. Với image `gramps-postgres` ở trên, bạn có thể sử dụng cơ sở dữ liệu `gramps`, dù các cây gia phả của bạn có được lưu trữ ở đó hay không:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

Chỉ mục tìm kiếm cần PostgreSQL 12 trở lên.

## Di chuyển một cây từ addon PostgreSQL sang SharedPostgreSQL

Các cài đặt cũ có thể lưu trữ cây gia phả bằng addon PostgreSQL, vốn lưu một cây duy nhất cho mỗi cơ sở dữ liệu và không còn được khuyến nghị. Để biết một cây đang sử dụng addon nào, hãy xem tệp `database.txt` trong thư mục con của cây thuộc thư mục cơ sở dữ liệu Gramps: tệp này chứa `postgresql` đối với addon PostgreSQL không còn được khuyến nghị và `sharedpostgresql` đối với SharedPostgreSQL.

Để di chuyển một cây từ addon PostgreSQL sang SharedPostgreSQL trong cùng một cài đặt mà vẫn giữ nguyên tài khoản người dùng và tệp phương tiện của bạn:

1. [Xuất cây gia phả của bạn](../../administration/export/#export-the-family-tree-as-gramps-xml) dưới dạng tệp XML Gramps (`.gramps`), bằng tài khoản có thể xem các bản ghi riêng tư.
2. Thay đổi cấu hình như mô tả trong [Cấu hình Gramps Web](#configuring-gramps-web). Bạn có thể tiếp tục sử dụng container `gramps-postgres` hiện có.
3. [Tạo một cây mới](../multi-tree/#create-a-new-tree) và ghi lại ID của cây.
4. Gán các tài khoản người dùng hiện có của bạn cho cây mới, như mô tả trong [Di chuyển cơ sở dữ liệu người dùng hiện có](../multi-tree/#migrate-existing-user-database).
5. Di chuyển các tệp phương tiện của bạn đến vị trí được mong đợi cho cây mới, như mô tả trong [Di chuyển các tệp phương tiện hiện có](../multi-tree/#migrate-existing-media-files).
6. Đăng nhập và [nhập](../../administration/import/) tệp XML Gramps vào cây mới.

Hãy giữ lại tệp XML Gramps cho đến khi bạn kiểm tra rằng cây mới đã hoàn chỉnh.

Nếu bạn đang di chuyển sang một cài đặt Gramps Web riêng biệt, hãy làm theo các bước trong [Chuyển sang một phiên bản Gramps Web khác](../../administration/export/#move-to-a-different-gramps-web-instance).

## Sự cố

Trong trường hợp có sự cố, hãy theo dõi đầu ra nhật ký của Gramps Web và máy chủ PostgreSQL. Trong trường hợp sử dụng docker, bạn có thể thực hiện việc này bằng

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Nếu bạn nghi ngờ Gramps Web (hoặc tài liệu) có sự cố, vui lòng gửi issue [trên Github](https://github.com/gramps-project/gramps-web-api/issues).
