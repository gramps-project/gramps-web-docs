---
title: Thêm tệp phương tiện
---

Có hai cách để thêm một tệp phương tiện mới (một hình ảnh, tệp âm thanh, tệp video hoặc bất kỳ tệp nào khác), và các tệp phương tiện hiện có có thể được liên kết với các đối tượng mới khi chúng được tạo ra:

## Thêm một tệp phương tiện độc lập mới

Để thêm một tệp phương tiện độc lập, hãy nhấp vào biểu tượng + ở thanh công cụ trên cùng và chọn "Đối tượng phương tiện".

Nhấp vào "chọn một tệp" để chọn một tệp từ máy tính của bạn. Trên thiết bị di động, nhấp vào nút này sẽ cho bạn tùy chọn chụp ảnh trực tiếp bằng camera của thiết bị.

Tùy chọn,

- nhập mô tả cho tệp phương tiện dưới "tiêu đề"
- nhập ngày
- đặt tệp phương tiện thành riêng tư (điều này sẽ làm cho nó chỉ hiển thị cho những người dùng có quyền truy cập đủ)

Nhấp vào "thêm" để tải lên tệp và tạo đối tượng phương tiện.

## Thêm một tệp phương tiện mới và liên kết nó với một đối tượng khác

Các loại đối tượng sau trong Gramps có thể có các đối tượng phương tiện được đính kèm: người, gia đình, sự kiện, địa điểm, nguồn và trích dẫn.

Trong chế độ xem chi tiết của bất kỳ đối tượng nào, nhấp vào nút chỉnh sửa màu xanh ở góc dưới bên phải (nếu bạn không thấy nó, người dùng của bạn không có quyền chỉnh sửa). Nhấp vào tab "thư viện" và nhấp vào nút + màu xanh.

Một hộp thoại sẽ mở ra cung cấp các trường giống như đã mô tả trong phần trước. Nhấp vào "lưu" để tải lên tệp, thêm một đối tượng phương tiện mới và liên kết nó với đối tượng đang xem.

## Ảnh đại diện

Hình ảnh đầu tiên trong thư viện của một người được sử dụng làm ảnh đại diện của họ. Trong chế độ chỉnh sửa, nó được đánh dấu bằng một huy hiệu "Ảnh đại diện". Để sử dụng một hình ảnh khác, hãy di chuyển nó đến vị trí đầu tiên bằng các nút mũi tên trên các hình thu nhỏ của thư viện, hoặc kéo nó đến đó: với chuột, nhấn vào hình thu nhỏ và di chuyển nó; trên màn hình cảm ứng, nhấn và giữ cho đến khi nó được nhấc lên.
Nếu một người chưa có phương tiện nào, chế độ chỉnh sửa sẽ hiển thị một **Thêm ảnh đại diện** làm chỗ giữ chỗ. Nhấp vào đó để tải lên một tệp phương tiện mới hoặc chọn một tệp hiện có.

## Liên kết các tệp phương tiện hiện có khi tạo một đối tượng

Khi bạn tạo một người mới, gia đình, sự kiện, địa điểm, nguồn hoặc trích dẫn, mẫu có một phần "Phương tiện". Tại đó, bạn có thể chọn một hoặc nhiều đối tượng phương tiện hiện có, được liên kết với đối tượng mới khi bạn lưu lại.

Khi bạn tạo một người cùng với các sự kiện sinh và chết của họ, các đối tượng phương tiện đã chọn chỉ được liên kết với người đó, không phải với các sự kiện.

## Duyệt phương tiện

Chế độ xem phương tiện hiển thị các đối tượng phương tiện dưới dạng một thư viện hình thu nhỏ hoặc dưới dạng danh sách; sự lựa chọn sẽ được ghi nhớ trong trình duyệt của bạn. Giống như các [chế độ xem danh sách](../lists/) khác, nó có thể được sắp xếp (bao gồm theo ngày), lọc và được sử dụng để chọn và xóa phương tiện hàng loạt.

Nhấp vào một ô trong thư viện sẽ mở phương tiện trong lightbox. Sử dụng các phím mũi tên, vuốt, hoặc nhấp vào các nút mũi tên để bước qua các kết quả đã lọc và sắp xếp, qua các trang. Nút **Chi tiết** trong lightbox mở trang của đối tượng phương tiện. Nhấp vào một hàng trong bố cục danh sách sẽ mở trang của đối tượng phương tiện trực tiếp.

Video được hiển thị với một hình thu nhỏ và một nút phát. Tệp âm thanh và video có thể được phát trên trang của đối tượng phương tiện, trong lightbox, trong [bài viết blog](../blog/) và khi được nhúng trong ghi chú.

## Nhận diện văn bản (OCR)

Nếu quản trị viên máy chủ đã bật hỗ trợ OCR, một nút "Nhận diện Văn bản" sẽ xuất hiện dưới hình ảnh trong chế độ xem chi tiết của một đối tượng phương tiện.

Nhấp vào "Nhận diện Văn bản", chọn ngôn ngữ của văn bản hiển thị trong hình ảnh, sau đó nhấp vào "Chạy". Hình ảnh sẽ được xử lý bằng [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) và văn bản đã nhận diện sẽ được hiển thị bên dưới.

Nếu người dùng của bạn có quyền chỉnh sửa, nhấp vào "Lưu dưới dạng Ghi chú" để tạo một ghi chú mới (loại "Biên bản") chứa văn bản đã nhận diện và liên kết nó với đối tượng phương tiện.

:::note
Độ chính xác của OCR phụ thuộc rất nhiều vào chất lượng hình ảnh và ngôn ngữ đã chọn. Nếu kết quả trông sai, hãy thử một ngôn ngữ khác – ví dụ, các tài liệu lịch sử tiếng Đức thường cần biến thể Fraktur thay vì tiếng Đức thông thường.
:::
