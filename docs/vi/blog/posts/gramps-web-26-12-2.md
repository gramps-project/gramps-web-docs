---
title: 'Gramps Web 26.12.2: plugin cho mọi người và nhìn lại năm 2026'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2 bật plugin theo mặc định và bổ sung lựa chọn định dạng ngày. Chúng ta cũng nhìn lại năm 2026 và hướng tới Gramps 6.1.
---

Bản phát hành cuối cùng của năm (tôi hứa đấy!) bật **plugin** cho mọi người và cho phép bạn chọn **cách hiển thị ngày**.
Đây cũng là thời điểm thích hợp để nhìn lại năm 2026.

## Nhìn lại năm 2026

Cộng đồng Gramps Web đã phát triển mạnh trong năm 2026.
**58 người đã đóng góp mã**, gấp ba lần năm trước, và **khoảng 70 người đã thực hiện bản dịch**, với hơn 35 ngôn ngữ và biến thể khu vực.
**Hơn 900 pull request** đã được hợp nhất vào ứng dụng và máy chủ, so với chưa đến 200 trong năm 2025.

Có hai lý do chính cho sự phát triển này.
Một là ngày càng có nhiều người sử dụng Gramps Web, và một số người trong đó bắt đầu cải thiện nó.
Lý do còn lại là **AI**.
Các trợ lý lập trình đã thay đổi cách nhiều người trong chúng ta làm việc với Gramps Web, đồng thời giúp việc bắt đầu trở nên dễ dàng hơn nhiều, kể cả với những người chưa từng làm việc với mã nguồn trước đây.

Những gì chúng ta cùng xây dựng trong năm nay có thể được nhìn thấy ở khắp ứng dụng.
Giờ đây bạn có thể [hoàn tác thay đổi](../../../../../user-guide/revisions/#undoing-a-revision) đối với cây của mình, [biểu đồ cây gia đình](../../../../../user-guide/tree/) và [bản đồ](../../../../../user-guide/map/) đã được cải thiện theo nhiều cách, [Gramps Web Sync](../../../../../administration/sync/) có giao diện mới, và một máy chủ ở trạng thái không hoạt động chỉ cần khoảng một phần ba lượng bộ nhớ so với trước đây.
[Trợ lý AI](../../../../../user-guide/chat/) trong ứng dụng cũng đã học được rất nhiều: giờ đây trợ lý có thể đề xuất thay đổi cho cây của bạn, đọc bản quét và ảnh chụp màn hình, đồng thời giải thích cách sử dụng Gramps Web.

Và hôm nay, vào Đêm Giao thừa, Gramps Web đã đạt **2.000 lượt đánh dấu sao trên GitHub**.
Đây là một cột mốc dành cho tất cả chúng ta: những người viết mã, dịch thuật, báo lỗi, trả lời câu hỏi trên diễn đàn hoặc giới thiệu Gramps Web cho người khác.
Chúng ta có thể tự hào về những gì đã cùng nhau đạt được!

## Plugin

Plugin **bổ sung tính năng cho Gramps Web** mà không thay đổi bản thân Gramps Web.
Plugin được giới thiệu dưới dạng bản xem trước dành cho nhà phát triển trong phiên bản 26.12.0.
Kể từ bản phát hành này, **chủ sở hữu cây có thể cài đặt plugin** mà không cần quản trị viên máy chủ bật chúng trước.
Nếu bạn không cài đặt plugin nào thì không có gì thay đổi.

### Tại sao có plugin?

Một cộng đồng đang phát triển sẽ tạo ra nhiều ý tưởng hơn khả năng chứa đựng của một ứng dụng.
Nhiều ý tưởng trong số đó rất hữu ích với một số người dùng, nhưng mọi tính năng trong bản thân Gramps Web cũng phải được duy trì, dịch và mọi người dùng khác hiểu được.

Plugin tạo không gian cho những ý tưởng này.
Nhà phát triển quyết định plugin làm gì và khi nào phát hành phiên bản mới, đồng thời tự chịu trách nhiệm duy trì plugin.
Còn bạn có quyền lựa chọn: một plugin có loại biểu đồ khác hoặc cách nhập dữ liệu khác chỉ xuất hiện với những người muốn sử dụng.

### Sử dụng plugin

Plugin có thể bổ sung **trang**, **thẻ bảng điều khiển**, **biểu đồ cây gia đình** hoặc **phần** trên các trang về người, địa điểm và những đối tượng khác.
[Danh sách plugin](../../../../../plugins/) cho biết những plugin hiện đã có, và chúng tôi dự kiến danh sách này sẽ phát triển trong những tháng tới.

Chủ sở hữu cây có thể cài đặt plugin trong **Cài đặt > Plugin**, sau đó mỗi người dùng sẽ quyết định có tải chúng hay không.
Plugin có thể đọc và thay đổi mọi thứ mà bạn có thể đọc và thay đổi, vì vậy hãy [đọc nội dung này trước khi cài đặt plugin](../../../../../administration/plugins/#before-you-install-a-plugin).

### Dành cho nhà phát triển

Biểu đồ và các phần trên trang đối tượng là những tính năng mới trong bản phát hành này.
Giờ đây plugin cũng có thể lưu cài đặt, hiển thị hình ảnh từ cây và cho phép người dùng chọn một người hoặc đối tượng khác trong cùng hộp thoại với phần còn lại của ứng dụng.
Để viết plugin của riêng bạn, hãy bắt đầu với [hướng dẫn dành cho nhà phát triển](../../../../../development/plugins/).
Giao diện plugin vẫn có thể thay đổi, vì vậy bạn có thể phải điều chỉnh plugin của mình để tương thích với phiên bản Gramps Web mới.

### Điều gì sẽ đến tiếp theo

Chúng tôi sẽ mở rộng khả năng của plugin dựa trên nhu cầu của các nhà phát triển plugin.
Chúng tôi cũng sẽ thường xuyên xem xét liệu một plugin có nên trở thành một phần của chính Gramps Web hay không.
Trên hết, chúng tôi rất mong chờ những ý tưởng của bạn!
Nếu bạn có ý tưởng hoặc đang phát triển plugin, hãy chia sẻ trong [diễn đàn](https://gramps.discourse.group/c/gramps-web/28).

## Tính năng mới và cải tiến

### Điểm đánh dấu lớn hơn cho những địa điểm có nhiều sự kiện hơn

![Bản đồ miền đông và miền trung Hoa Kỳ với các điểm đánh dấu nhỏ và lớn, điểm lớn nhất nằm ở phía tây nam Chicago](/blog/gramps-web-26-12-2/map-markers.png)

Trên bản đồ, kích thước của [điểm đánh dấu](../../../../../user-guide/map/#place-markers) giờ đây cho biết có bao nhiêu sự kiện diễn ra tại đó, nhờ vậy những địa điểm quan trọng nhất đối với gia đình bạn sẽ nổi bật.
Giống như bản đồ nhiệt, chỉ những sự kiện phù hợp với các bộ lọc và thanh trượt thời gian mới được tính.
Tính năng này do [@ehochwald](https://github.com/ehochwald) đóng góp.

### Các thay đổi khác

- **Định dạng ngày.** Giờ đây bạn có thể chọn [cách hiển thị ngày](../../../../../user-guide/settings/#date-format), chẳng hạn như hiển thị tên tháng hoặc sử dụng thứ tự phổ biến ở quốc gia của bạn. Do [@Nazivon](https://github.com/Nazivon) đóng góp.
- **Liên kết đến một trang hoạt động khi bạn đã đăng xuất.** Nếu một người thân gửi cho bạn liên kết đến một người hoặc một ảnh, giờ đây sau khi đăng nhập bạn sẽ được đưa đến trang đó thay vì trang chủ. Do [@kjiwa](https://github.com/kjiwa) đóng góp.
- **Trích dẫn và ghi chú cho mối liên kết.** Các mối liên kết giữa người với người giờ đây có thể có trích dẫn và ghi chú riêng, đồng thời liên kết giữa một nguồn và một kho lưu trữ cũng có thể có ghi chú riêng. Các thẻ **Trích dẫn** và **Ghi chú** giờ đây cũng liệt kê những nội dung được đính kèm với tên, thuộc tính và các phần khác của một bản ghi. Nếu bạn xóa một phần như vậy, bạn sẽ được cho biết những gì sẽ bị xóa cùng phần đó. Do [@petermgrund](https://github.com/petermgrund) đóng góp.
- **Mời người thân.** Khi bạn [tạo tài khoản](../../../../../administration/users/#invite-users) cho ai đó, bạn có thể trực tiếp chọn họ trong cây. Người đó sẽ trở thành người gốc của họ ngay từ lần đăng nhập đầu tiên.
- **Tên địa điểm đầy đủ trong danh sách.** Danh sách người, gia đình và sự kiện hiển thị tên địa điểm đầy đủ, giúp bạn phân biệt các địa điểm trùng tên. Do [@Goldloli](https://github.com/Goldloli) đóng góp.
- **Kết quả tìm kiếm nhanh hơn**, đặc biệt đối với những người có nhiều sự kiện và người thân.
- **Xóa cha hoặc con** trên trang của một người giờ đây cũng cập nhật gia đình. Trước đây, gia đình vẫn giữ phần liên kết của mình. Do [@akysil](https://github.com/akysil) đóng góp.

## Hướng tới tương lai: Gramps 6.1

Bản phát hành ứng viên đầu tiên của [Gramps 6.1](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1) đã ra mắt, và một trong những phiên bản Gramps Web tiếp theo sẽ dựa trên phiên bản này.
Việc nâng cấp lên phiên bản đó sẽ **yêu cầu di chuyển cơ sở dữ liệu**. Chúng tôi sẽ chia sẻ thông tin chi tiết trước.

## Ghi chú dành cho quản trị viên

**Chúng tôi khuyến nghị nâng cấp**, vì thành phần máy chủ, Gramps Web API, đã bao gồm bản sửa lỗi bảo mật kể từ phiên bản 3.27.3.
Với thiết lập Docker tiêu chuẩn, bạn không cần thực hiện thêm bước nâng cấp nào.
Nếu bạn chạy ứng dụng và API riêng biệt, hãy nâng cấp cả hai.

**Plugin giờ đây được bật theo mặc định**, nhưng chưa có plugin nào được cài đặt cho đến khi chủ sở hữu cây cài đặt plugin.
Để tắt plugin trên toàn bộ máy chủ, hãy đặt [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins) thành `false`.
Nếu máy chủ web của bạn gửi Content Security Policy, chính sách này phải cho phép plugin, như được mô tả ở đó.

## Lời cảm ơn

Xin chân thành cảm ơn tất cả những người đã đóng góp mã cho bản phát hành này:
[@akysil](https://github.com/akysil) (đóng góp lần đầu),
[@andrew-blake](https://github.com/andrew-blake) (đóng góp lần đầu),
[@ehochwald](https://github.com/ehochwald) (đóng góp lần đầu),
[@Goldloli](https://github.com/Goldloli) (đóng góp lần đầu),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (đóng góp lần đầu),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (đóng góp lần đầu),
[@Nazivon](https://github.com/Nazivon) và
[@petermgrund](https://github.com/petermgrund),
cũng như tất cả những người dịch trên [Weblate](https://hosted.weblate.org/projects/gramps-project/).

Chúc mừng năm mới!

## Tất cả thay đổi

Danh sách đầy đủ các thay đổi, kèm liên kết đến mọi pull request, có trong [ghi chú phát hành trên GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2).
