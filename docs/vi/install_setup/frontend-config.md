---
title: Tùy chỉnh frontend
---

Frontend Gramps Web là một ứng dụng Javascript được triển khai dưới dạng tập hợp các tệp HTML, CSS và Javascript tĩnh. Thông thường, frontend không cần cấu hình đặc biệt. Tuy nhiên, bạn có thể thay đổi một số hành vi bằng cách đặt các tùy chọn thích hợp trong tệp `config.js` tại thư mục gốc của bản phân phối.

Tệp này phải có cấu trúc sau:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Các khóa tùy chọn sau đây tồn tại.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Nếu là true, ẩn liên kết DNA trên thanh điều hướng.
`hideRegisterLink` | boolean | Nếu là true, ẩn liên kết đăng ký trên trang đăng nhập. Bạn nên sử dụng tùy chọn này cho các triển khai nhiều cây. Tùy chọn này chỉ ẩn liên kết; để không cho phép đăng ký, hãy đặt `REGISTRATION_DISABLED` trong [cấu hình máy chủ](../configuration/), tùy chọn này kể từ Gramps Web API 3.26 cũng sẽ ẩn liên kết.
`loginRedirect` | string | URL để chuyển hướng đến khi bạn chưa đăng nhập và điều hướng đến bất kỳ trang nào khác ngoài "login" hoặc "register"
`mapBaseStyleLight` | string | URL kiểu MapLibre cho bản đồ cơ sở trong giao diện sáng (mặc định: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL kiểu MapLibre cho bản đồ cơ sở trong giao diện tối (mặc định: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL kiểu MapLibre cho lớp phủ OpenHistoricalMap (mặc định: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Nếu là false, xóa lớp [các tòa nhà Wikidata](../../user-guide/map/#wikidata-buildings) khỏi bản đồ (mặc định: true)
