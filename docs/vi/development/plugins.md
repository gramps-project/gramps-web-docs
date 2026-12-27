---
title: Phát triển plugin
description: Cách viết, kiểm thử và phát hành plugin mở rộng Gramps Web với các tính năng bổ sung.
---

Plugin mở rộng Gramps Web, chẳng hạn bằng các trang và thẻ dashboard, mà không thay đổi chính Gramps Web. Đây là một mô-đun JavaScript chạy trong trình duyệt và làm việc với cây thông qua [Gramps Web API](../backend/api/), với các quyền của người dùng đã đăng nhập. Plugin không thể thêm bất kỳ thứ gì vào backend.

:::caution
API plugin đang ở trạng thái thử nghiệm và vẫn có thể thay đổi.
:::

## Tìm thông tin cần thiết ở đâu

- [Mẫu plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) – repository để bắt đầu, có sẵn quá trình build, các bước kiểm tra cùng một trang và thẻ mẫu
- [Plugin SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – tài liệu tham khảo về mọi thứ mà plugin có thể sử dụng
- [Plugin nhập dữ liệu](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – một ví dụ hoàn chỉnh
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – nơi các plugin được phát hành

## Viết và kiểm thử plugin

1. Tạo một repository từ [mẫu plugin](https://github.com/DavidMStraub/gramps-web-plugin-template) và chọn `key` cùng tên như mô tả trong README. Không thể thay đổi key sau bản phát hành đầu tiên.
2. Chạy `npm install` và `npm run dev`. Lệnh này cung cấp plugin tại `http://localhost:8002` và build lại plugin mỗi khi có thay đổi.
3. Trong [`config.js`](../../install_setup/frontend-config/) của một [Gramps Web cục bộ](../frontend/setup/), đặt địa chỉ của plugin rồi tải lại trang:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Sau đó, Gramps Web sẽ tải plugin ở mỗi lần tải trang mà không cần cài đặt plugin. Chỉ chấp nhận các địa chỉ trên chính máy tính của bạn.

## Phát hành plugin

1. Đảm bảo repository ở chế độ công khai, có giấy phép nguồn mở được GitHub công nhận và chứa `package-lock.json`.
2. Phát hành một bản GitHub release có thẻ là `version` trong `manifest.json`, chẳng hạn `1.0.0` hoặc `v1.0.0`.
3. Mở một pull request để thêm repository của bạn vào `plugins.yaml` trong [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins).

Sau khi người duy trì xem xét và hợp nhất, chủ sở hữu cây có thể cài đặt plugin và plugin sẽ xuất hiện trong [danh sách plugin](../../plugins/) sau khoảng một ngày. Danh sách lấy tên và mô tả từ `manifest.json` rồi liên kết đến repository của bạn, vì vậy hãy mô tả trong README plugin làm gì và cách sử dụng plugin.

### Phiên bản mới

Mỗi bản phát hành GitHub tiếp theo sẽ được phát hành trong khoảng một giờ mà không cần pull request khác. Ghi chú phát hành của bản đó sẽ được hiển thị cho chủ sở hữu cây khi họ cập nhật. Các bản phát hành trước khi chính thức sẽ không được phát hành.

Bản phát hành không build được hoặc không vượt qua các bước kiểm tra sẽ bị bỏ qua và không được thử lại, vì vậy hãy khắc phục bằng một bản phát hành mới. `npm run check` chạy các bước kiểm tra tương tự trên máy tính của bạn.

## Lưu trữ plugin của riêng bạn

Để chỉ cung cấp plugin trên máy chủ của riêng bạn, chẳng hạn, bạn có thể chạy một mirror: một website như `plugins.grampsweb.org` với các plugin do bạn lựa chọn. Repository của các plugin vẫn phải ở chế độ công khai. Xem [README của gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror) để biết cách tạo mirror và [`pluginMirrors`](../../install_setup/frontend-config/#plugins) để biết cách sử dụng mirror đó.
