---
title: 'Phát triển Gramps Web: tổng quan'
description: Tổng quan về hai thành phần của Gramps Web – backend Python Gramps Web API và frontend JavaScript – cùng cách chúng được tạo phiên bản.
---

Gramps Web là một ứng dụng web bao gồm hai thành phần được phát triển riêng biệt:

- **Gramps Web API** là một API RESTful được viết bằng Python và xây dựng trên Flask. Mã nguồn được lưu trữ tại [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). API này quản lý quyền truy cập cơ sở dữ liệu và các chức năng phả hệ bằng cách sử dụng trực tiếp thư viện Python Gramps. Đây là backend của Gramps Web. Để xem tài liệu phát triển, hãy xem [Backend](../backend/).
- **Gramps Web Frontend** là một ứng dụng web JavaScript đóng vai trò frontend của Gramps Web. Mã nguồn được lưu trữ tại [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). Để xem tài liệu phát triển, hãy xem [Frontend](../frontend/).

Lưu ý về việc tạo phiên bản: Gramps Web API và frontend Gramps Web được tạo phiên bản độc lập. Hiện tại, "Gramps Web" &ndash; ứng dụng hợp nhất &ndash; không có số phiên bản riêng. Cả hai dự án đều tuân thủ [SemVer](https://semver.org/).

Nếu bạn không phải là nhà phát triển Python hoặc JavaScript nhưng vẫn muốn đóng góp cho Gramps Web, hãy xem [Đóng góp](../../contribute/contribute/).
