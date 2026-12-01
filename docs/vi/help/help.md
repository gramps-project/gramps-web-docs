---
title: Nhận trợ giúp
description: Nơi đặt câu hỏi về Gramps Web, cách nhận câu trả lời tốt hơn từ trợ lý AI, cách báo cáo sự cố và cách đề xuất tính năng mới.
---

Nếu bạn gặp sự cố hoặc cần trợ giúp về Gramps Web, vui lòng chọn một trong các tùy chọn sau.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Diễn đàn</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Sự cố backend</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Sự cố frontend</a>

Xem hướng dẫn bên dưới để biết trước tiên bạn nên tìm đến đâu.

## Đặt câu hỏi

Diễn đàn Gramps Discourse chính thức có [một danh mục riêng cho Gramps Web](https://gramps.discourse.group/c/gramps-web/). Vui lòng sử dụng danh mục này để đặt bất kỳ câu hỏi nào bạn có về Gramps Web, chẳng hạn như

- Câu hỏi về cách sử dụng Gramps Web
- Câu hỏi về cấu hình Gramps Web
- Khắc phục sự cố khi triển khai Gramps Web
- Ý tưởng cải tiến Gramps Web
- ...

## Hỏi trợ lý AI

Các trợ lý AI phổ biến như ChatGPT hoặc Claude thường biết rất ít về Gramps Web.
Để nhận được câu trả lời tốt hơn, hãy cung cấp cho trợ lý liên kết [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) cùng với câu hỏi của bạn: liên kết này liệt kê tất cả các trang trong tài liệu, để trợ lý có thể đọc những trang cần thiết.
Câu trả lời vẫn có thể không chính xác, vì vậy hãy đối chiếu chúng với tài liệu.

## Báo cáo sự cố

Nếu bạn gặp một vấn đề mà bạn cho rằng là lỗi trong Gramps Web, vui lòng báo cáo vấn đề đó qua GitHub.

Có hai kho lưu trữ GitHub riêng biệt cho mã được sử dụng trong Gramps Web: một kho dành cho giao diện người dùng (“frontend”) và một kho dành cho mã máy chủ (“backend”):

- [Sự cố frontend](https://github.com/gramps-project/gramps-web/issues)
- [Sự cố backend](https://github.com/gramps-project/gramps-web-api/issues)


Nếu bạn không chắc nên gửi sự cố ở đâu, đừng lo lắng và chỉ cần chọn một trong hai – những người bảo trì có thể chuyển sự cố nếu cần.

Trong mọi trường hợp, vui lòng luôn bao gồm các thông tin sau trong báo cáo:

- Thông tin chi tiết về thiết lập của bạn (ví dụ: tệp docker-compose đã xóa các giá trị nhạy cảm, hoặc bạn đang sử dụng phiên bản được lưu trữ, chẳng hạn như Grampshub, hay một image được cấu hình sẵn, chẳng hạn như DigitalOcean)
- Thông tin phiên bản. Để lấy thông tin này, hãy chuyển đến tab "System information" trên trang Settings trong Gramps Web và sao chép/dán các giá trị trong hộp, trông sẽ giống như sau:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Đề xuất cải tiến

Đối với các ý tưởng chung và thảo luận về những cải tiến trong tương lai, bạn có thể mở một cuộc thảo luận trong [diễn đàn](https://gramps.discourse.group/c/gramps-web/). Bạn cũng có thể kiểm tra các trang sự cố (xem các liên kết ở trên) để biết một tính năng cụ thể đã được lên kế hoạch hoặc đang được phát triển hay chưa.

Đối với các cải tiến cụ thể có phạm vi hạn chế, bạn có thể trực tiếp mở một sự cố kèm yêu cầu tính năng trong kho lưu trữ Github frontend hoặc backend phù hợp.
