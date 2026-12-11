---
title: Nhận trợ giúp
description: Nơi đặt câu hỏi về Gramps Web, cách nhận được câu trả lời tốt hơn từ các trợ lý AI, cách báo cáo vấn đề và cách đề xuất tính năng mới.
---

Nếu bạn gặp vấn đề hoặc cần trợ giúp về Gramps Web, hãy chọn một trong các tùy chọn sau.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Diễn đàn</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Vấn đề backend</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Vấn đề frontend</a>

Xem hướng dẫn bên dưới để biết trước tiên bạn nên truy cập đâu.

## Đặt câu hỏi

Diễn đàn Gramps Discourse chính thức có [một danh mục riêng dành cho Gramps Web](https://gramps.discourse.group/c/gramps-web/). Vui lòng sử dụng danh mục này để đặt mọi câu hỏi bạn có thể có về Gramps Web, chẳng hạn như

- Câu hỏi về cách sử dụng Gramps Web
- Câu hỏi về cấu hình Gramps Web
- Khắc phục sự cố khi triển khai Gramps Web
- Ý tưởng cải tiến Gramps Web
- ...

## Hỏi trợ lý AI

Nếu [trợ lý AI](../../user-guide/chat/) được bật trong Gramps Web của bạn, bạn có thể hỏi trực tiếp trợ lý cách thực hiện một việc gì đó trong Gramps Web: trợ lý đọc tài liệu này để trả lời những câu hỏi như vậy (Gramps Web API 3.27+).

Các trợ lý AI phổ biến như ChatGPT hoặc Claude thường biết rất ít về Gramps Web.
Để nhận được câu trả lời tốt hơn, hãy cung cấp cho trợ lý liên kết [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) cùng với câu hỏi của bạn: liên kết này liệt kê tất cả các trang trong tài liệu, vì vậy trợ lý có thể đọc những trang cần thiết.
Câu trả lời vẫn có thể không chính xác, vì vậy hãy kiểm tra chúng dựa trên tài liệu.

## Báo cáo vấn đề

Nếu bạn gặp một vấn đề mà bạn cho rằng là lỗi trong Gramps Web, vui lòng báo cáo vấn đề đó qua GitHub.

Có hai kho lưu trữ GitHub riêng biệt dành cho mã được sử dụng trong Gramps Web, một kho dành cho giao diện người dùng (&ldquo;frontend&rdquo;) và một kho dành cho mã máy chủ (&ldquo;backend&rdquo;):

- [Vấn đề frontend](https://github.com/gramps-project/gramps-web/issues)
- [Vấn đề backend](https://github.com/gramps-project/gramps-web-api/issues)


Nếu bạn không chắc nên gửi vấn đề ở đâu, đừng lo lắng mà hãy chọn một trong hai &ndash; những người bảo trì có thể chuyển vấn đề nếu cần.

Trong mọi trường hợp, vui lòng luôn bao gồm các thông tin sau trong báo cáo:

- Thông tin chi tiết về thiết lập của bạn (ví dụ: tệp docker-compose đã che các giá trị nhạy cảm, hoặc cho biết bạn đang sử dụng phiên bản được lưu trữ, chẳng hạn như Grampshub, hay một image được cấu hình sẵn, chẳng hạn như DigitalOcean)
- Thông tin phiên bản. Để lấy thông tin này, hãy chuyển đến tab "Thông tin hệ thống" trên trang Cài đặt trong Gramps Web và sao chép/dán các giá trị trong hộp, có dạng tương tự như sau:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Đề xuất cải tiến

Đối với các ý tưởng chung và thảo luận về những cải tiến trong tương lai, bạn có thể mở một cuộc thảo luận trong [diễn đàn](https://gramps.discourse.group/c/gramps-web/). Bạn cũng có thể kiểm tra các trang vấn đề (xem các liên kết ở trên) để biết một tính năng cụ thể đã được lên kế hoạch hoặc đang được phát triển hay chưa.

Đối với các cải tiến cụ thể có phạm vi giới hạn, bạn có thể trực tiếp mở một vấn đề kèm yêu cầu tính năng trong kho Github frontend hoặc backend thích hợp.
