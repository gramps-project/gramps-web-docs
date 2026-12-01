---
title: 'Tháng 11 năm 2026: giao diện mới, trợ lý AI chỉnh sửa cây phả hệ và nhiều hơn nữa'
date: 2026-11-18
author: David Straub
description: Giao diện mới, trợ lý AI có thể chỉnh sửa cây phả hệ, thao tác chỉnh sửa dễ dàng hơn và máy chủ chỉ cần một phần ba dung lượng bộ nhớ.
---

Tháng 11 mang đến một trong những bản cập nhật lớn nhất trong lịch sử Gramps Web.
Ứng dụng có **giao diện mới** với menu và trường tìm kiếm mới, **trợ lý AI có thể đề xuất thay đổi** cho cây phả hệ của bạn, và nhiều tác vụ hằng ngày – chỉnh sửa sự kiện, gắn thẻ, lọc, sắp xếp lại – trở nên dễ dàng hơn.
Ở phía máy chủ, image Docker **nhỏ hơn một nửa so với trước đây** và máy chủ khi không hoạt động chỉ cần khoảng một phần ba dung lượng bộ nhớ.

Bài viết này trình bày bốn bản phát hành tính năng của Gramps Web, từ 26.11.0 đến 26.11.3, cùng Gramps Web API 3.25 và 3.26.

## Giao diện mới

![Trang cá nhân với menu chính được mở rộng, hiển thị tên cây phả hệ, và tìm kiếm trên thanh ứng dụng đang liệt kê kết quả cho "Windsor" khi nhập](/blog/gramps-web-november-2026/app-bar.png)

Menu chính và thanh ứng dụng phía trên đã được xây dựng lại, đồng thời kiểu dáng của toàn bộ ứng dụng cũng được làm mới.

- **Menu** có thể thu gọn thành một thanh biểu tượng và hiển thị tên cây phả hệ ở phía trên.
- **Thanh ứng dụng** hiển thị tiêu đề của trang hiện tại.
- **Trường tìm kiếm** trên thanh ứng dụng hiển thị kết quả khi bạn nhập và có thể giới hạn theo một số loại đối tượng nhất định. Nhấn `s` để chuyển nhanh đến đó.
- **Chuông** mở một menu chứa các tác vụ đang chạy và thông báo mới nhất – bao gồm thông báo khi **người dùng khác thay đổi cây phả hệ**.
- Bảng điều khiển có phần đầu trang với tên cây phả hệ và hình ảnh chào mừng.

Nếu bạn có phản hồi về giao diện mới, vui lòng chia sẻ trong [chủ đề diễn đàn này](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177).

## Trợ lý AI có thể chỉnh sửa cây phả hệ của bạn

![Thẻ thay đổi được trợ lý đề xuất, liệt kê các bản ghi mới với các trường được đánh dấu và nút Apply](/blog/gramps-web-november-2026/ai-proposal.png)

Cho đến nay, [trợ lý AI](../../../../../user-guide/chat/) chỉ có thể trả lời câu hỏi.
Giờ đây, trợ lý cũng có thể đề xuất thay đổi.
Giả sử bạn bắt gặp một người trong một nguồn: hãy dán **ảnh chụp màn hình** của người đó vào cuộc trò chuyện và yêu cầu trợ lý thêm người đó cùng một trích dẫn.
Trợ lý đọc hình ảnh, kiểm tra những gì đã có trong cây phả hệ của bạn và hiển thị các thay đổi được đề xuất dưới dạng một thẻ bên dưới câu trả lời, liệt kê mọi bản ghi mà trợ lý sẽ thêm, chỉnh sửa hoặc xóa.
Không có gì được lưu cho đến khi bạn nhấp vào **Apply**, và bạn có thể hoàn tác các thay đổi giống như mọi thao tác chỉnh sửa khác.

Trợ lý cũng đã trở nên tốt hơn trong việc trả lời những câu hỏi cần lọc, chẳng hạn như "những cặp vợ chồng nào có từ năm người con trở lên?".

Cả đề xuất và hình ảnh đều phải được quản trị viên máy chủ bật, xem phần [Lưu ý dành cho quản trị viên](#notes-for-administrators) bên dưới.

## Tìm kiếm nhanh hơn, gọn nhẹ hơn và tốt hơn

Thành phần máy chủ của Gramps Web đã được tinh gọn đáng kể:

- Image Docker hiện có dung lượng tải xuống khoảng **750 MB** thay vì 1,95 GB.
- Máy chủ khi không hoạt động với các thiết lập mặc định sử dụng khoảng **0,6 GB bộ nhớ** thay vì 1,8 GB.
- **Danh sách** người và sự kiện nhanh hơn khoảng 4–7 lần trên các cây phả hệ lớn, còn thao tác lọc chỉ mất vài giây thay vì vài phút.
- **Tìm kiếm** đã được xây dựng lại từ đầu. Tìm kiếm nhanh hơn và chính xác hơn – "birth" không còn khớp với mọi người – đồng thời tìm các loại tiêu chuẩn theo tên của chúng trong ngôn ngữ của bạn, vì vậy "Taufe" sẽ tìm thấy các lễ rửa tội bằng tiếng Đức.

Điều này có được nhờ loại bỏ tìm kiếm ngữ nghĩa, một tính năng hỗ trợ phiên bản đầu tiên của trợ lý AI nhưng cần rất nhiều tài nguyên máy chủ.
Trợ lý không còn cần tính năng này nữa.

## Chỉnh sửa dễ dàng hơn

- **Kéo và thả** để sắp xếp lại các hàng và tệp phương tiện trong thư viện khi ở chế độ chỉnh sửa, với thao tác nhấn giữ trên màn hình cảm ứng.
- **Trình chỉnh sửa ngày tháng** được thiết kế lại, giải thích từng loại ngày tháng và phát hiện ngày, tháng không hợp lệ.
- Nhấp vào **tiêu đề** của một tác vụ, nguồn, kho lưu trữ hoặc đối tượng phương tiện để chỉnh sửa ngay trong phần tiêu đề.
- Khi **chỉnh sửa sự kiện** từ trang cá nhân hoặc gia đình, giờ đây chính sự kiện đó sẽ được chỉnh sửa, bao gồm loại, ngày tháng, mô tả và địa điểm. Bạn sẽ được yêu cầu xác nhận nếu có người khác cùng tham gia sự kiện.
- Trên trang của một sự kiện, có thể thêm, xóa **người tham gia** và gán cho họ một vai trò khác; liên kết của họ với sự kiện cũng có thể có các trích dẫn, ghi chú và thuộc tính riêng.

## Làm việc với nhiều đối tượng

- Các đối tượng được chọn trong chế độ xem danh sách có thể được **gắn thẻ** và **đặt thành riêng tư hoặc công khai** cùng một lúc, còn **chọn tất cả** sẽ chọn mọi đối tượng khớp với các bộ lọc hiện tại.
- [Thẻ](../../../../../user-guide/tags/) được hiển thị trong tất cả các bảng và kết quả tìm kiếm.
- Danh sách có **nhiều bộ lọc hơn**, chẳng hạn như lọc người theo tên hoặc nguồn theo tác giả; các bộ lọc nâng cao có thể được lưu trên thiết bị của bạn.
- [Danh sách tác vụ](../../../../../user-guide/tasks/) có thể được lọc và sắp xếp, đồng thời mỗi hàng có một menu trạng thái.
- Các liên kết có thể được mở trong tab mới.

## Quyền riêng tư

Sự kiện, tên, thuộc tính, địa chỉ và các phần khác của bản ghi giờ đây hiển thị **biểu tượng khóa** khi chúng ở trạng thái [riêng tư](../../../../../user-guide/privacy/), và hộp thoại chỉnh sửa của chúng có công tắc quyền riêng tư.
Biểu tượng khóa đặc cho biết bản thân đối tượng là riêng tư; biểu tượng khóa viền cho biết chỉ liên kết đến đối tượng là riêng tư.
Các kết quả trùng khớp DNA và dữ liệu Y-DNA cũng có thể được đặt thành riêng tư.

## DNA

- [Các kết quả trùng khớp DNA](../../../../../user-guide/dna-matches/) hiển thị **mối quan hệ ước tính** dựa trên các đoạn DNA chung, kèm cảnh báo khi mối quan hệ này không phù hợp với mối quan hệ được ghi trong cây phả hệ.
- [Trình duyệt nhiễm sắc thể](../../../../../user-guide/chromosome-browser/) có thể tô màu các kết quả trùng khớp theo tổ tiên chung, không còn ẩn các đoạn chồng lấn và có thể được tải xuống dưới dạng SVG.
- Dòng [Y-DNA](../../../../../user-guide/y-dna/) bao gồm dòng phụ hệ được ghi chép từ cây phả hệ của bạn, và mỗi nhánh đều liên kết đến cây YFull.

## Nhập và xuất

[Tính năng nhập](../../../../../administration/import/) có trang riêng, và một cây phả hệ trống sẽ hiển thị khối **Bắt đầu** dẫn đến trang đó.
Quá trình nhập hiển thị tiến độ, cảnh báo khi cây phả hệ đã có người và báo cáo những nội dung không thể nhập – báo cáo có thể được sao chép hoặc tải xuống để chia sẻ trên diễn đàn.
Việc nhập GEDCOM 7 đầy đủ hơn, hiện bao gồm nhân chứng, quan hệ nhận nuôi và nuôi dưỡng, nơi cư trú và nghề nghiệp.
Các tệp phương tiện từ chương trình khác được đối chiếu theo tên tệp, vì vậy đường dẫn như `C:\Users\…\grandpa.jpg` sẽ tìm thấy `grandpa.jpg` trong kho lưu trữ ZIP.

[Tính năng xuất](../../../../../administration/export/) cung cấp nút **Tải xuống** ngay khi tệp sẵn sàng.

## Trợ giúp trong ứng dụng

Các màn hình cần kiến thức mà giao diện không thể cung cấp giờ đây có **nút trợ giúp** bên cạnh tiêu đề, mở trang tương ứng trong tài liệu này bằng ngôn ngữ của bạn.
Tài liệu có các trang mới về [chỉ mục tìm kiếm](../../../../../administration/search-index/), [Kiểm tra và sửa chữa](../../../../../administration/check-repair/) và [bản sao lưu](../../../../../administration/backups/).

## Các cải tiến khác

- Chế độ xem phương tiện mở phương tiện trong **hộp đèn**, video có hình thu nhỏ, còn âm thanh và video được phát trong hộp đèn, bài viết blog và ghi chú.
- **Bản đồ lịch sử** theo dõi thanh trượt năm theo thời gian thực, độ mờ có thể được thay đổi và bản đồ có thể được căn chỉnh chính xác hơn.
- **Dòng thời gian** và **bản đồ** bao gồm các sự kiện gia đình như hôn nhân.
- **Biểu đồ quan hệ** mở bản xem trước gia đình, và mức độ phân cách không còn bị giới hạn ở 6.
- Sự kiện hiển thị **tên lịch sử** của địa điểm tại ngày diễn ra sự kiện.
- **Biểu đồ hình quạt** tô màu theo họ của tên khai sinh và không còn hết bộ nhớ khi có nhiều thế hệ.
- Việc thay đổi mật khẩu **giữ cho bạn luôn đăng nhập** và đăng xuất bạn ở mọi nơi khác.
- Khi đăng nhập lại, các phương thức đăng nhập được liên kết với tài khoản của bạn sẽ được cung cấp.

## Lưu ý dành cho quản trị viên

**Với thiết lập Docker tiêu chuẩn, bạn không cần thực hiện thao tác nào.**
Chỉ mục tìm kiếm của mỗi cây phả hệ sẽ được xây dựng lại ở chế độ nền vào lần đầu tiên cây được mở, vì vậy kết quả tìm kiếm có thể chưa đầy đủ trong một thời gian ngắn sau khi nâng cấp.

Bạn chỉ cần thực hiện thao tác trong các trường hợp sau:

- **PostgreSQL cũ hơn 12:** hãy nâng cấp vì chỉ mục tìm kiếm mới cần PostgreSQL 12 trở lên.
- **Mô hình Cohere, Hugging Face hoặc xAI cho trợ lý AI:** chuyển sang nhà cung cấp khác. Các mô hình Hugging Face vẫn có thể sử dụng thông qua endpoint tương thích với OpenAI.
- **Entrypoint tùy chỉnh:** chạy `python3 -m gramps_webapi --config <config> user migrate`.
- **Cài đặt bằng pip:** yêu cầu `gramps-gedcom7` 0.6.0 trở lên.

Các tùy chọn mới cho [trợ lý AI](../../../../../install_setup/chat/):

- `LLM_ALLOW_WRITE_PROPOSALS` cho phép trợ lý đề xuất thay đổi cho người dùng có quyền chỉnh sửa. Tùy chọn này thêm khoảng 3.300 token cho mỗi yêu cầu của họ.
- `LLM_VISION` nên được đặt nếu mô hình của bạn chấp nhận hình ảnh. Mỗi hình ảnh được tính là một đơn vị sử dụng AI.

Các tùy chọn `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` và `VECTOR_EMBEDDING_API_KEY` sẽ bị bỏ qua và có thể được xóa.
Trên SQLite, bạn có thể xóa `search_index.db` trước khi nâng cấp để giải phóng dung lượng đĩa, vì tệp này sẽ được xây dựng lại.

Bản đồ hiện yêu cầu trình duyệt có hỗ trợ WebGL2.

Các image phát hành của Gramps Web 26.11.3 chứa Gramps Web API 3.26, phiên bản mà một số tính năng mới yêu cầu. Nếu bạn chạy ứng dụng và API riêng biệt, hãy nâng cấp cả hai.

## Cảm ơn

Các bản phát hành này bao gồm hơn 100 pull request.
Xin chân thành cảm ơn tất cả những người đã đóng góp mã nguồn, đặc biệt là những người đóng góp lần đầu:
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (đóng góp lần đầu),
[@igordutra](https://github.com/igordutra) (đóng góp lần đầu),
[@jayhemnani9910](https://github.com/jayhemnani9910) (đóng góp lần đầu),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (đóng góp lần đầu),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (đóng góp lần đầu),
[@pcc0x](https://github.com/pcc0x) (đóng góp lần đầu),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) và
[@thobgg](https://github.com/thobgg) (đóng góp lần đầu),
cùng tất cả các dịch giả trên [Weblate](https://hosted.weblate.org/projects/gramps-project/), những người giúp Gramps Web khả dụng bằng rất nhiều ngôn ngữ.

## Tất cả thay đổi

Danh sách đầy đủ các thay đổi, cùng liên kết đến mọi pull request, có trong ghi chú phát hành trên GitHub:

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)
