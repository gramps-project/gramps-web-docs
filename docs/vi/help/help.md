---
title: Nhận trợ giúp
description: Nơi đặt câu hỏi về Gramps Web, cách báo cáo sự cố và cách đề xuất tính năng mới.
---

Nếu bạn gặp sự cố hoặc cần trợ giúp về Gramps Web, hãy chọn một trong các tùy chọn sau.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Diễn đàn</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Sự cố backend</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Sự cố frontend</a>

Xem hướng dẫn bên dưới để biết bạn nên bắt đầu từ đâu.

## Đặt câu hỏi

Diễn đàn Discourse chính thức của Gramps có [một danh mục riêng dành cho Gramps Web](https://gramps.discourse.group/c/gramps-web/). Vui lòng sử dụng danh mục này để đặt bất kỳ câu hỏi nào bạn có về Gramps Web, chẳng hạn như

- Câu hỏi về cách sử dụng Gramps Web
- Câu hỏi về cấu hình Gramps Web
- Khắc phục sự cố khi triển khai Gramps Web
- Ý tưởng cải tiến Gramps Web
- ...

## Báo cáo sự cố

Nếu bạn gặp phải vấn đề mà bạn cho rằng là lỗi trong Gramps Web, vui lòng báo cáo qua GitHub.

Có hai kho GitHub riêng biệt dành cho mã được sử dụng trong Gramps Web: một kho dành cho giao diện người dùng (&ldquo;frontend&rdquo;) và một kho dành cho mã máy chủ (&ldquo;backend&rdquo;):

- [Sự cố frontend](https://github.com/gramps-project/gramps-web/issues)
- [Sự cố backend](https://github.com/gramps-project/gramps-web-api/issues)


Nếu bạn không chắc nên gửi sự cố ở đâu, đừng lo lắng và chỉ cần chọn một trong hai &ndash; các nhà duy trì sẽ có thể chuyển sự cố nếu cần.

Trong mọi trường hợp, vui lòng luôn bao gồm các thông tin sau trong báo cáo:

- Thông tin chi tiết về thiết lập của bạn (ví dụ: tệp docker-compose đã loại bỏ các giá trị nhạy cảm, hoặc cho biết bạn đang sử dụng phiên bản được lưu trữ, chẳng hạn như Grampshub, hay một image được cấu hình sẵn, chẳng hạn như DigitalOcean)
- Thông tin phiên bản. Để lấy thông tin này, hãy chuyển đến thẻ "Thông tin hệ thống" trên trang Cài đặt trong Gramps Web và sao chép/dán các giá trị trong hộp, có dạng tương tự như sau:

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

Đối với các cải tiến cụ thể có phạm vi giới hạn, bạn có thể trực tiếp mở một sự cố kèm yêu cầu tính năng trong kho Github frontend hoặc backend phù hợp.
