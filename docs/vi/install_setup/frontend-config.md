---
title: Tùy chỉnh frontend
description: Cách thay đổi hành vi của frontend Gramps Web bằng các tùy chọn trong tệp config.js.
---

Frontend Gramps Web là một ứng dụng Javascript được triển khai dưới dạng một tập hợp các tệp HTML, CSS và Javascript tĩnh. Thông thường, frontend không cần cấu hình đặc biệt. Tuy nhiên, bạn có thể thay đổi một số hành vi bằng cách thiết lập các tùy chọn phù hợp trong tệp `config.js` ở thư mục gốc của bản phân phối.

Tệp này phải có cấu trúc sau:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Với [thiết lập dựa trên Docker Compose](../deployment/), hãy tạo tệp `config.js` bên cạnh `docker-compose.yml`. Sau đó, mount tệp này bằng cách thêm dòng cuối bên dưới vào `volumes:` của khối `grampsweb:`:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Chạy `docker compose up -d` để áp dụng thay đổi. Hãy tạo tệp trước khi thực hiện việc này: nếu tệp không tồn tại, Docker sẽ tạo một thư mục có tên đó. Nếu bạn chỉnh sửa tệp sau đó, hãy chạy `docker compose restart grampsweb`.

Các khóa tùy chọn sau đây hiện có.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Nếu là true, ẩn liên kết DNA trên thanh điều hướng.
`hideRegisterLink` | boolean | Nếu là true, ẩn liên kết đăng ký trên trang đăng nhập. Bạn nên sử dụng tùy chọn này cho các triển khai có nhiều cây. Tùy chọn này chỉ ẩn liên kết; để không cho phép đăng ký, hãy đặt `REGISTRATION_DISABLED` trong [cấu hình máy chủ](../configuration/), tùy chọn này kể từ Gramps Web API 3.26 cũng sẽ ẩn liên kết.
`loginRedirect` | string | URL để chuyển hướng đến khi bạn chưa đăng nhập và điều hướng đến bất kỳ trang nào khác ngoài "login" hoặc "register"
`mapBaseStyleLight` | string | URL kiểu MapLibre cho bản đồ cơ sở trong giao diện sáng (mặc định: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL kiểu MapLibre cho bản đồ cơ sở trong giao diện tối (mặc định: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL kiểu MapLibre cho lớp phủ OpenHistoricalMap (mặc định: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Nếu là false, xóa lớp [các tòa nhà Wikidata](../../user-guide/map/#wikidata-buildings) khỏi bản đồ (mặc định: true)
`pluginDevUrl` | string | Địa chỉ của plugin cần tải trong quá trình [phát triển plugin](../../development/plugins/). Chỉ chấp nhận các địa chỉ cục bộ.
`pluginMirrors` | array | Các trang web mà bạn có thể cài đặt plugin từ đó (mặc định: `https://plugins.grampsweb.org`), xem [bên dưới](#plugins)
`pluginsEnabled` | boolean | Nếu là false, bạn không thể cài đặt hoặc tải [plugin](../../administration/plugins/) nào (mặc định: true)

## Plugin

Chủ sở hữu cây có thể cài đặt [plugin](../../administration/plugins/), và mỗi người dùng quyết định có tải chúng hay không. Để tắt plugin trên toàn bộ máy chủ, hãy đặt `pluginsEnabled` thành `false`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Plugin được cài đặt từ `https://plugins.grampsweb.org`. Để sử dụng [mirror khác](../../development/plugins/#host-your-own-plugins), hãy đặt `pluginMirrors`. Tùy chọn này thay thế mirror mặc định, vì vậy hãy liệt kê cả hai nếu bạn muốn giữ lại mirror đó:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Plugin chỉ được tải khi Gramps Web được cung cấp qua HTTPS hoặc trên `localhost`. Nếu máy chủ web của bạn gửi Content Security Policy, chính sách đó phải cho phép `blob:` trong `script-src` và các địa chỉ của mirror trong `connect-src`.
