---
title: 'Gramps Web 26.12.0: lời mời dễ dàng hơn, lịch sử chỉnh sửa rõ ràng hơn'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 đơn giản hóa việc mời người thân, giúp xem xét các chỉnh sửa của cộng tác viên khác dễ dàng hơn và hiển thị nhiều trích dẫn, ghi chú hơn trong cây gia phả của bạn.
---

Gramps Web 26.12.0 giúp bạn dễ dàng mời người thân và cùng nhau làm việc trên một cây gia phả hơn.
Bạn có thể gửi cho người dùng mới một liên kết để đặt mật khẩu, xem xét các chỉnh sửa của một cộng tác viên mà không phải tìm kiếm giữa chỉnh sửa của mọi người khác, đồng thời đọc các trích dẫn và ghi chú trước đây bị ẩn trong Gramps Web.
Bài viết này trình bày các thay đổi trong Gramps Web 26.12.0 và Gramps Web API 3.27.

## Mời người thân

Khi một người thân sẵn sàng xem cây gia phả của bạn, việc phải đăng ký rồi chờ phê duyệt có thể khiến họ nản lòng.
[Yêu cầu lời mời qua email](https://github.com/gramps-project/gramps-web/issues/842) mô tả quá trình trao đổi qua lại nhiều lần chỉ để giúp ai đó đăng nhập.

Giờ đây, bạn có thể tạo tài khoản cho họ, chọn vai trò và gửi [email chào mừng](../../../../../administration/users/#add-a-user-manually) từ cùng một hộp thoại.
Họ chỉ cần theo liên kết, chọn mật khẩu và có thể đăng nhập bất cứ khi nào thuận tiện, với quyền truy cập đã được phê duyệt.
Bạn không cần gửi mật khẩu tạm thời hoặc giải thích cách sử dụng “Quên mật khẩu”.

Chủ sở hữu cây gia phả cũng có thể [liên kết tài khoản với hồ sơ người thân](../../../../../administration/users/#edit-a-user).
Nếu họ chưa chọn một người gốc trên thiết bị của mình, Gramps Web sẽ sử dụng người đó, để các nhãn quan hệ và biểu đồ ngay từ đầu đều được tính tương đối với họ.
Trợ lý AI cũng có thể sử dụng liên kết này: họ có thể hỏi “Ông bà cố của tôi là ai?” mà không cần giải thích trước họ là ai.
Nếu người được liên kết có ảnh, ảnh đó cũng xuất hiện trên nút tài khoản ở thanh trên cùng.

Đối với những người thân có các tài khoản riêng cho quyền truy cập bằng mật khẩu và đăng nhập một lần, quản trị viên trang web giờ đây có thể [hợp nhất các tài khoản](../../../../../administration/users/#merge-two-users), đồng thời giữ lại cả hai cách đăng nhập và lịch sử chỉnh sửa của họ.

## Xem xét các chỉnh sửa của một cộng tác viên khác

![Trang bản sửa đổi của một chỉnh sửa do Anna Miller thực hiện đối với một sự kiện sinh: một trích dẫn được thêm vào, ngày được đổi từ 1852-01-23 thành 1853-01-23, phần mô tả được viết lại và địa điểm được đổi từ Eureka thành Great Falls](/blog/gramps-web-26-12-0/revision.png)

Một [yêu cầu tính năng](https://github.com/gramps-project/gramps-web/issues/1717) đến từ một người đang giúp một thành viên gia đình ít kinh nghiệm hơn chỉnh sửa cây gia phả.
Khi xảy ra lỗi, việc tìm hiểu điều gì đã thay đổi đồng nghĩa với việc phải mở từng bản sửa đổi một, quay lại danh sách sau mỗi lần và giải mã JSON thô.

[Nhật ký bản sửa đổi](../../../../../user-guide/revisions/) hiện có một số cải tiến để hỗ trợ việc này:

- **Lọc theo người dùng** để chỉ xem các chỉnh sửa của người đó.
- **Bắt đầu từ một ngày** để tiếp cận các thay đổi cũ hơn mà không phải phân trang qua tất cả thay đổi gần đây.
- **Các nút Trước và Tiếp theo** cho phép bạn chuyển qua các bản sửa đổi mà không cần quay lại danh sách.
- **Hiển thị trường dễ đọc** cho thấy các thay đổi với nhãn, ngày được định dạng và liên kết đến các hồ sơ được tham chiếu. JSON thô vẫn có sẵn.

Những cải tiến này giúp bạn dễ dàng xem lại một phiên chỉnh sửa và quyết định thay đổi nào cần sửa hoặc hoàn tác.

## Trích dẫn và ghi chú trên tên, địa chỉ cùng các chi tiết khác

Gramps cho phép bạn đính kèm một trích dẫn hoặc ghi chú vào tên, địa chỉ hay thuộc tính của một cá nhân, cũng như vào toàn bộ một người.
Trước đây, phần lớn thông tin đó không hiển thị trong Gramps Web, ngay cả khi đã có sẵn trong cây gia phả của bạn.

Giờ đây, bạn có thể [xem và chỉnh sửa thông tin đó](../../../../../user-guide/data-model/#events) trên tên, thuộc tính, địa chỉ, liên kết con và liên kết phương tiện.
Ví dụ, bạn có thể đọc trích dẫn phía sau một cách viết thay thế của tên, hoặc ghi chú đính kèm liên kết của một bức ảnh với một người cụ thể.
Một số lượng trên hàng hoặc ô thư viện sẽ mở thông tin chi tiết; trong chế độ chỉnh sửa, bạn có thể thêm hoặc thay đổi chúng.

## Quan hệ

Các trang người giờ đây hiển thị các quan hệ thông qua hôn nhân, chẳng hạn như **chị/em dâu** hoặc **bố chồng/bố vợ**, bên cạnh các quan hệ huyết thống.
Nếu ai đó vừa là họ hàng bên hôn nhân vừa là họ hàng huyết thống xa, cả hai quan hệ đều được hiển thị, với quan hệ gần hơn đứng trước.

Việc tính toán quan hệ huyết thống cũng nhanh hơn nhiều và tìm kiếm ngược xa hơn, nhờ đó có thể phát hiện các quan hệ xa trước đây bị bỏ sót.
Điều này đặc biệt hữu ích cho những cây gia phả có tổ tiên xuất hiện trên nhiều nhánh hậu duệ: việc tính toán đối với các cây đó có thể rất chậm, ngay cả với những người thân gần.
Biểu đồ kết nối cho một [người trùng khớp DNA](../../../../../user-guide/dna-matches/) cũng được cải thiện tương tự, khắc phục các trường hợp biểu đồ có thể hết thời gian chờ ngay cả với anh chị em ruột hoặc anh chị em họ đời thứ nhất.

## Trợ giúp từ trợ lý AI

Nếu bạn không biết cách thực hiện một việc nào đó trong Gramps Web, giờ đây bạn có thể hỏi trực tiếp [trợ lý AI](../../../../../user-guide/chat/#questions-about-gramps-web).
Đối với các câu hỏi như “Làm cách nào để hợp nhất hai người?” hoặc “Làm cách nào để đặt một người ở chế độ riêng tư?”, trợ lý sẽ tra cứu tài liệu và liên kết đến phần hướng dẫn mà nó đã sử dụng.
Trợ lý cũng tính đến phiên bản bạn đã cài đặt và vai trò người dùng của bạn, bao gồm cả việc một tính năng có cần được quản trị viên máy chủ bật hay không.

## Chỉnh sửa và khám phá

- **Tải phương tiện lên trong khi tạo hồ sơ.** Nếu tài liệu hoặc ảnh bạn cần chưa có trong cây gia phả, bạn có thể [tải trực tiếp lên](../../../../../user-guide/media/) từ trang người, gia đình, sự kiện, địa điểm, nguồn, trích dẫn hoặc công việc mới. Bạn không còn phải rời khỏi trang để tải lên trước.
- **Chỉnh sửa ghi chú mà không rời khỏi hồ sơ.** Trong chế độ chỉnh sửa, biểu tượng bút chì trên mỗi ghi chú trong thẻ Ghi chú sẽ mở văn bản để chỉnh sửa. Nếu ghi chú cũng được đính kèm với các hồ sơ khác, hộp thoại sẽ cho bạn biết rằng những thay đổi cũng sẽ xuất hiện ở đó.
- **Chỉnh sửa bài đăng blog bằng cùng biểu mẫu đã dùng để viết bài.** Trước đây, để chỉnh sửa một bài đăng, bạn phải làm việc với mã nguồn và ghi chú nền tảng của bài. Giờ đây, bạn có thể chỉnh sửa văn bản, hình ảnh và thông tin chi tiết [ngay trên bài đăng](../../../../../user-guide/blog/). Bài đăng cũng có ngày riêng, vì vậy việc sửa một câu chuyện cũ sẽ không đưa bài lên đầu blog.
- **Lọc bản đồ theo tổ tiên của một người.** Thay vì hiển thị các sự kiện từ toàn bộ cây gia phả, [bản đồ](../../../../../user-guide/map/#following-a-person-across-the-map) có thể hiển thị một người và tổ tiên của họ. Kết hợp tính năng này với các bộ lọc ngày và loại sự kiện để tập trung vào những địa điểm và khoảng thời gian bạn đang nghiên cứu.
- **Sử dụng danh sách lồng nhau trong ghi chú.** Nhấn Enter để tiếp tục danh sách; Tab và Shift+Tab để thụt lề và bỏ thụt lề các mục.
- **Màn hình tổng quan hiển thị được nhiều nội dung hơn trên màn hình rộng**, với tối đa ba cột và cách sắp xếp các thẻ cân đối hơn.
- **Hỗ trợ ban đầu cho bố cục từ phải sang trái** cải thiện giao diện cho tiếng Hebrew và tiếng Ả Rập, bao gồm cả vị trí dấu câu.
- [Tìm kiếm bên ngoài](../../../../../user-guide/external-search/) giờ đây bao gồm Human Lineage và Genealogie Online, các loại địa điểm được dịch trong danh sách địa điểm và văn bản dài không còn khiến các hàng trong danh sách cao không cần thiết.

## Bản xem trước hệ thống plugin dành cho nhà phát triển

Bản phát hành này bao gồm bản xem trước thử nghiệm của một hệ thống plugin cho Gramps Web.
Plugin có thể thêm các trang và thẻ trên màn hình tổng quan mà không cần sửa đổi Gramps Web.
Hỗ trợ plugin bị tắt theo mặc định và API plugin vẫn đang được định hình.

Nếu bạn muốn xây dựng một plugin, hãy bắt đầu với [tài liệu SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) và [mẫu khởi đầu](https://github.com/DavidMStraub/gramps-web-plugin-template).
[Plugin nhập dữ liệu](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), dùng để nhập toàn bộ một gia đình trong một biểu mẫu, cung cấp một ví dụ hoàn chỉnh.
Chúng tôi mời các nhà phát triển thử xây dựng plugin của riêng mình và chia sẻ phản hồi về API trong khi API vẫn đang được phát triển.

## Ghi chú dành cho quản trị viên

**Với thiết lập Docker tiêu chuẩn, bạn không cần thực hiện thêm bước nâng cấp nào.**

Các image phát hành của Gramps Web 26.12.0 bao gồm Gramps Web API 3.27, phiên bản cần thiết cho việc tính toán quan hệ nhanh hơn, email chào mừng và liên kết tài khoản với người.
Nếu bạn chạy ứng dụng và API riêng biệt, hãy nâng cấp cả hai.
Frontend hiện yêu cầu Gramps Web API tối thiểu phiên bản 3.24.
Các bản cài đặt không sử dụng cơ chế di chuyển tự động của Docker cũng cần chạy `python3 -m gramps_webapi --config <config> user migrate`.

Email chào mừng yêu cầu [cấu hình email gửi đi](../../../../../install_setup/configuration/).
Theo mặc định, liên kết mật khẩu có hiệu lực trong bảy ngày; `WELCOME_LINK_EXPIRY_DAYS` sẽ thay đổi khoảng thời gian đó.

Để trả lời các câu hỏi về Gramps Web, trợ lý AI đọc tài liệu từ www.grampsweb.org.
Đặt `LLM_DOCS_URL` thành một chuỗi rỗng nếu máy chủ của bạn không thể hoặc không nên tải tài liệu này.
Nếu một câu hỏi đạt đến [giới hạn yêu cầu hoặc token đã cấu hình](../../../../../install_setup/chat/#limits-per-question), giờ đây trợ lý sẽ cố gắng trả lời lần cuối từ thông tin đã tìm thấy, thay vì chỉ dừng lại.

## Cảm ơn

Xin chân thành cảm ơn tất cả những người đã đóng góp mã cho bản phát hành này, bao gồm **năm cộng tác viên lần đầu**:
[@arjanz](https://github.com/arjanz) (đóng góp lần đầu),
[@Dheirav](https://github.com/Dheirav) (đóng góp lần đầu),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (đóng góp lần đầu),
[@nataliapc](https://github.com/nataliapc) (đóng góp lần đầu),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) và
[@x4sq](https://github.com/x4sq) (đóng góp lần đầu),
cũng như tất cả các dịch giả trên [Weblate](https://hosted.weblate.org/projects/gramps-project/), những người giúp Gramps Web tiếp tục khả dụng bằng rất nhiều ngôn ngữ.

## Tất cả thay đổi

Danh sách đầy đủ các thay đổi, cùng liên kết đến mọi yêu cầu kéo, có trong ghi chú phát hành trên GitHub:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)


Translated document in Vietnamese:
