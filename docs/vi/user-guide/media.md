---
title: Thêm tệp media
description: Cách thêm ảnh, tài liệu và các tệp media khác vào Gramps Web và liên kết chúng với người và các đối tượng khác, bao gồm nhận dạng văn bản (OCR).
---

Có hai cách để thêm một tệp media mới (ảnh, tệp âm thanh, video hoặc bất kỳ tệp nào khác), đồng thời các tệp media hiện có có thể được liên kết với các đối tượng mới khi bạn tạo chúng:

## Thêm tệp media độc lập mới

Để thêm một tệp media độc lập, hãy nhấp vào biểu tượng + trên thanh ứng dụng phía trên và chọn "Đối tượng media".

Nhấp vào "chọn một tệp" để chọn một tệp từ máy tính của bạn. Trên thiết bị di động, khi nhấp vào nút này, bạn sẽ có tùy chọn chụp ảnh trực tiếp bằng camera của thiết bị.

Tùy chọn,

- nhập mô tả cho tệp media bên dưới "tiêu đề"
- nhập ngày
- đặt tệp media ở chế độ riêng tư (khi đó tệp chỉ hiển thị với những người dùng có đủ quyền)

Nhấp vào "thêm" để tải tệp lên và tạo đối tượng media.

## Thêm tệp media mới và liên kết tệp với một đối tượng khác

Các loại đối tượng sau trong Gramps có thể đính kèm đối tượng media: người, gia đình, sự kiện, địa điểm, nguồn và trích dẫn.

Trong chế độ xem chi tiết của bất kỳ đối tượng nào, hãy nhấp vào nút chỉnh sửa màu xanh ở góc dưới bên phải (nếu bạn không thấy nút này, người dùng của bạn không có quyền chỉnh sửa). Nhấp vào thẻ "thư viện" và nhấp vào nút + màu xanh.

Một hộp thoại sẽ mở ra, cung cấp các trường giống như phần trước. Nhấp vào "lưu" để tải tệp lên, thêm một đối tượng media mới và liên kết tệp với đối tượng đang xem.

## Ảnh hồ sơ

Ảnh đầu tiên trong thư viện của một người được sử dụng làm ảnh hồ sơ của họ. Trong chế độ chỉnh sửa, ảnh này được đánh dấu bằng huy hiệu "Ảnh hồ sơ". Để sử dụng ảnh khác, hãy di chuyển ảnh đó đến vị trí đầu tiên bằng các nút mũi tên trên hình thu nhỏ của thư viện, hoặc kéo ảnh đến đó: bằng chuột, nhấn vào hình thu nhỏ rồi di chuyển; trên màn hình cảm ứng, nhấn và giữ cho đến khi ảnh được nhấc lên.
Nếu một người chưa có media nào, chế độ chỉnh sửa sẽ hiển thị một phần giữ chỗ **Thêm ảnh hồ sơ**. Nhấp vào đó để tải lên một tệp media mới hoặc chọn một tệp hiện có.

## Liên kết các tệp media hiện có khi tạo đối tượng

Khi bạn tạo một người, gia đình, sự kiện, địa điểm, nguồn hoặc trích dẫn mới, biểu mẫu sẽ có phần "Media". Tại đó, bạn có thể chọn một hoặc nhiều đối tượng media hiện có; chúng sẽ được liên kết với đối tượng mới khi bạn lưu.

Khi bạn tạo một người cùng với các sự kiện sinh và mất, các đối tượng media đã chọn chỉ được liên kết với người đó, không được liên kết với các sự kiện.

## Duyệt media

Chế độ xem media hiển thị các đối tượng media dưới dạng thư viện hình thu nhỏ hoặc danh sách; lựa chọn này được ghi nhớ trong trình duyệt của bạn. Giống như các [chế độ xem danh sách](../lists/) khác, chế độ này có thể được sắp xếp (bao gồm theo ngày), lọc và sử dụng để chọn cũng như xóa hàng loạt các tệp media.

Nhấp vào một ô trong thư viện để mở media trong hộp đèn. Sử dụng các phím mũi tên, thao tác vuốt hoặc nhấp vào các nút mũi tên để duyệt qua các kết quả đã lọc và sắp xếp, kể cả giữa các trang. Nút **Chi tiết** trong hộp đèn sẽ mở trang của đối tượng media. Nhấp vào một hàng trong bố cục danh sách sẽ mở trực tiếp trang của đối tượng media.

Video được hiển thị với hình thu nhỏ và nút phát. Có thể phát các tệp âm thanh và video trên trang của đối tượng media, trong hộp đèn, trong [bài viết blog](../blog/) và khi được nhúng vào ghi chú.

## Nhận dạng văn bản (OCR)

Nếu quản trị viên máy chủ đã bật hỗ trợ OCR, nút "Nhận dạng văn bản" sẽ xuất hiện bên dưới ảnh trong chế độ xem chi tiết của đối tượng media.

Nhấp vào "Nhận dạng văn bản", chọn ngôn ngữ của văn bản hiển thị trong ảnh, rồi nhấp vào "Chạy". Ảnh sẽ được xử lý bằng [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) và văn bản được nhận dạng sẽ hiển thị bên dưới.

Nếu người dùng của bạn có quyền chỉnh sửa, hãy nhấp vào "Lưu dưới dạng ghi chú" để tạo một ghi chú mới (loại "Bản chép") chứa văn bản được nhận dạng và liên kết ghi chú đó với đối tượng media.

:::tip
Độ chính xác của OCR phụ thuộc rất nhiều vào chất lượng ảnh và ngôn ngữ được chọn. Nếu kết quả có vẻ không đúng, hãy thử một ngôn ngữ khác – ví dụ, các tài liệu tiếng Đức cổ thường cần biến thể Fraktur thay vì tiếng Đức thông thường.
:::
