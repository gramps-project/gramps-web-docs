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

Các khóa tùy chọn sau đây hiện có.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Nếu là true, ẩn liên kết DNA trên thanh điều hướng.
`hideRegisterLink` | boolean | Nếu là true, ẩn liên kết đăng ký trên trang đăng nhập. Bạn nên sử dụng tùy chọn này cho các triển khai nhiều cây. Tùy chọn này chỉ ẩn liên kết; để không cho phép đăng ký, hãy đặt `REGISTRATION_DISABLED` trong [cấu hình máy chủ](../configuration/), tùy chọn này kể từ Gramps Web API 3.26 cũng sẽ ẩn liên kết.
`loginRedirect` | string | URL để chuyển hướng đến khi bạn chưa đăng nhập và điều hướng đến bất kỳ trang nào khác ngoài "login" hoặc "register"
`mapBaseStyleLight` | string | URL kiểu MapLibre cho bản đồ cơ sở trong giao diện sáng (mặc định: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL kiểu MapLibre cho bản đồ cơ sở trong giao diện tối (mặc định: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL kiểu MapLibre cho lớp phủ OpenHistoricalMap (mặc định: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Nếu là false, xóa lớp [các tòa nhà Wikidata](../../user-guide/map/#wikidata-buildings) khỏi bản đồ (mặc định: true)
