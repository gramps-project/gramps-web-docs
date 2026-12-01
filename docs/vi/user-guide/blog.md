---
title: Sử dụng blog tích hợp sẵn
description: Cách viết và xuất bản các câu chuyện về lịch sử gia đình bằng blog tích hợp sẵn của Gramps Web.
---

Blog được dùng để trình bày các câu chuyện về quá trình nghiên cứu lịch sử gia đình của bạn.

Trong cơ sở dữ liệu Gramps, các bài đăng blog được biểu diễn dưới dạng các nguồn có đính kèm một ghi chú chứa nội dung blog và, tùy chọn, các tệp phương tiện cho hình ảnh của bài đăng blog. Gramps Web coi mọi nguồn có thẻ `Blog` là bài viết blog.

## Thêm bài đăng blog

Cách nhanh nhất để viết bài đăng là sử dụng biểu mẫu **Bài đăng Blog mới** chuyên dụng trong Gramps Web. Bạn có thể mở biểu mẫu này từ nút **+** màu xanh trên trang Blog hoặc từ menu **Thêm** (biểu tượng dấu cộng) trên thanh ứng dụng phía trên bằng cách chọn **Bài đăng Blog**.

Biểu mẫu có các trường:

- **Tiêu đề** – tiêu đề của bài đăng (bắt buộc)
- **Tác giả** – người viết bài
- **Nội dung** – trình soạn thảo văn bản đa dạng thức cho chính bài đăng
- **Phương tiện** – một hoặc nhiều đối tượng phương tiện. Đối tượng đầu tiên trở thành ảnh xem trước được hiển thị phía trên văn bản; tất cả các đối tượng xuất hiện dưới dạng thư viện bên dưới.
- Công tắc **Thẻ** và **riêng tư**, như đối với mọi đối tượng khác

Việc lưu biểu mẫu sẽ tạo nguồn, ghi chú và thẻ `Blog` tương ứng cho bạn, như được mô tả [bên dưới](#relation-between-blog-and-sources).

### Thêm bài đăng theo cách thủ công

Bạn cũng có thể tạo bài đăng bằng cách tự xây dựng các đối tượng tương ứng. Đây là cách duy nhất để thực hiện việc này trong Gramps Desktop ([được đồng bộ hóa](../../administration/sync/) với Gramps Web), và các bước thực hiện giống nhau trong cả hai ứng dụng:

- Thêm một nguồn mới. Tiêu đề của nguồn sẽ là tiêu đề bài đăng blog của bạn, còn tác giả của nguồn sẽ là tác giả của bài đăng.
- Tùy chọn, liên kết nguồn với một kho lưu trữ tương ứng với blog Gramps Web của bạn
- Thêm một ghi chú mới vào nguồn. Viết bài đăng blog của bạn và sao chép nội dung vào ghi chú.
- Tùy chọn, thêm một hoặc nhiều tệp phương tiện vào nguồn. Tệp phương tiện đầu tiên sẽ được dùng làm ảnh xem trước bài đăng, hiển thị phía trên văn bản. Tất cả tệp phương tiện sẽ được hiển thị bên dưới văn bản dưới dạng thư viện.
- Thêm nhãn `Blog` vào nguồn (tạo nhãn nếu nhãn đó chưa tồn tại)

## Mối quan hệ giữa blog và các nguồn

Vì các bài đăng blog thực chất chỉ là các nguồn, tất cả bài viết blog cũng xuất hiện trong danh sách nguồn và được hiển thị dưới dạng nguồn trong các kết quả tìm kiếm. Trong chế độ xem nguồn, có một nút "hiển thị trong blog" đưa bạn đến chế độ xem blog của bài đăng blog đó. URL của bài đăng blog cũng chứa Gramps ID của nguồn tương ứng, vì vậy một bài viết tại `yourdomain.com/blog/S0123` tương ứng với nguồn tại `yourdomain.com/source/S0123`.

Ở cuối mỗi bài đăng blog có một nút "chi tiết" đưa bạn đến chế độ xem nguồn.
