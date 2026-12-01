---
title: Hướng dẫn sử dụng
description: 'Cách sử dụng Gramps Web: điều hướng giao diện, trang chủ và cài đặt Gramps Web dưới dạng ứng dụng.'
---

Phần này mô tả các tính năng dành cho người dùng Gramps Web.

:::note[Không thấy tất cả tính năng?]
Gramps Web sử dụng hệ thống quyền dựa trên vai trò. Một số tính năng – chẳng hạn như chỉnh sửa dữ liệu, quản lý thẻ hoặc xem các bản ghi riêng tư – chỉ dành cho người dùng có đủ quyền. Bạn có thể kiểm tra vai trò hiện tại của mình trong [Cài đặt người dùng](settings/). Nếu cần thêm quyền truy cập, hãy liên hệ với chủ cây gia phả hoặc quản trị viên. Xem [Hệ thống người dùng](../install_setup/users/) để biết mô tả về tất cả các vai trò.
:::

## Điều hướng giao diện

### Điều hướng chính

Thanh bên (hoặc menu hamburger trên thiết bị di động) là cách chính để chuyển đổi giữa các phần:

- **Trang chủ** – bảng điều khiển (xem bên dưới)
- **Blog** – các câu chuyện lịch sử gia đình được viết dưới dạng bài đăng blog
- **Cây gia phả** – biểu đồ cây tương tác
- **Dòng thời gian** – chế độ xem theo thứ tự thời gian của các sự kiện trong cây (yêu cầu phiên bản Gramps Web API đủ mới)
- **Bản đồ** – chế độ xem địa lý của các địa điểm trong cây
- **DNA** – các công cụ phân tích kết quả so khớp DNA
- **Danh sách** – duyệt tất cả đối tượng của từng loại: Người, Gia đình, Sự kiện, Địa điểm, Nguồn, Trích dẫn, Kho lưu trữ, Ghi chú
- **Phương tiện** – duyệt tất cả tệp phương tiện (ảnh, tài liệu, v.v.)
- **Trợ lý** – trợ lý trò chuyện AI (nếu được quản trị viên bật)
- **Lịch sử** – các đối tượng được thay đổi gần đây
- **Dấu trang** – các dấu trang bạn đã lưu
- **Tác vụ** – các tác vụ nghiên cứu
- **Báo cáo** – tạo báo cáo
- **Xuất** – xuất cây gia phả
- **Bản sửa đổi** – toàn bộ lịch sử giao dịch (hiển thị cho thành viên trở lên)

:::note
Thẻ không còn được quản lý từ thanh bên – việc quản lý thẻ đã được chuyển đến [Cài đặt quản trị](../administration/settings/#tags) (chỉ Chủ sở hữu/Quản trị viên). Xem [Thẻ](tags/) để biết cách sử dụng thẻ.
:::

### Thanh ứng dụng trên cùng

Thanh ở đầu mỗi trang chứa:

- **Thêm** (biểu tượng dấu cộng, hiển thị cho cộng tác viên trở lên) – mở menu để tạo đối tượng mới: Người, Gia đình, Sự kiện, Địa điểm, Nguồn, Trích dẫn, Kho lưu trữ, Ghi chú, Đối tượng phương tiện hoặc Tác vụ
- **Tìm kiếm** (kính lúp) – mở trang tìm kiếm
- **Chuông** – mở [thông báo](notifications/), bao gồm các thay đổi do người dùng khác thực hiện và các tác vụ nền đã hoàn tất
- **Biểu tượng người dùng** – mở menu cài đặt: Cài đặt người dùng, Quản trị (chỉ chủ sở hữu), Quản lý người dùng (chỉ chủ sở hữu), Thông tin hệ thống

## Trang chủ (bảng điều khiển)

Bảng điều khiển được hiển thị khi bạn đăng nhập lần đầu. Bảng có hai cột:

**Cột bên trái:**

- **Thẻ người chính** – hiển thị tên, ảnh (nếu có) và các thông tin chính của người chính bạn đã chọn, kèm liên kết đến hồ sơ đầy đủ của họ và điều hướng nhanh đến cây gia phả. Nhấp vào nút **Đặt người chính** trên thẻ để tìm kiếm và chọn một người khác.
- **Ngày kỷ niệm** – các ngày sinh nhật và ngày kỷ niệm sắp tới trong cây, dựa trên ngày hiện tại.
- **Thay đổi gần đây** – danh sách ngắn các đối tượng được sửa đổi gần đây nhất, hữu ích để theo dõi các chỉnh sửa cộng tác.

**Cột bên phải:**

- **Bài đăng blog gần đây** – các bài đăng mới nhất từ [blog](blog/), nếu có.
- **Thống kê** – tóm tắt số lượng đối tượng trong cây (số người, gia đình, sự kiện, v.v.).

Khi cây vẫn còn trống, bảng điều khiển sẽ ẩn các bảng không có nội dung để hiển thị và thay vào đó hiển thị thẻ **Bắt đầu** cho người dùng có quyền chỉnh sửa: trước tiên thẻ đề nghị tạo một người hoặc nhập tệp cây gia phả, sau đó, khi đã có người, đề nghị kết nối họ bằng cách tạo một gia đình. Thẻ sẽ biến mất ngay khi cây có một gia đình.

Nếu quản trị viên cây đã cấu hình **ghi chú trang chủ** và/hoặc **ảnh trang chủ**, chúng sẽ được hiển thị nổi bật phía trên các cột chính. Ảnh sẽ xuất hiện bên cạnh nội dung ghi chú khi cả hai đều được thiết lập. Xem [Cài đặt quản trị](../administration/customization/) để biết cách cấu hình các mục này.

:::tip
Nếu cây trống và bạn có quyền chỉnh sửa, bảng điều khiển sẽ hiển thị lời nhắc "Bắt đầu" với các nút để thêm người đầu tiên hoặc nhập tệp cây gia phả.
:::

## Cài đặt Gramps Web dưới dạng ứng dụng

Gramps Web là một ứng dụng web lũy tiến (PWA), nghĩa là trình duyệt có thể cài đặt ứng dụng này cùng với các ứng dụng khác thay vì giữ ứng dụng trong một tab trình duyệt. Sau đó, ứng dụng sẽ có biểu tượng riêng và mở trong cửa sổ riêng, không có thanh địa chỉ và các thanh công cụ của trình duyệt.

Cách cài đặt phụ thuộc vào trình duyệt bạn sử dụng:

- **Android (Chrome)** – mở menu và chọn "Cài đặt ứng dụng" hoặc "Thêm vào màn hình chính".
- **iOS/iPadOS (Safari)** – nhấn nút chia sẻ và chọn "Thêm vào Màn hình chính".
- **Máy tính (Chrome, Edge)** – nhấp vào biểu tượng cài đặt ở phía bên phải thanh địa chỉ hoặc sử dụng mục "Cài đặt" trong menu trình duyệt.
- **Máy tính (Firefox, Safari)** – không hỗ trợ cài đặt; hãy sử dụng tab hoặc cửa sổ trình duyệt thông thường.

Cách Gramps Web hoạt động không thay đổi và không có dữ liệu nào được lưu trữ theo cách khác – đây vẫn là cùng một ứng dụng, chỉ được hiển thị dưới dạng ứng dụng độc lập.

:::note
Gramps Web vẫn cần kết nối đến máy chủ của bạn để hiển thị dữ liệu, vì vậy ứng dụng đã cài đặt không cho phép bạn duyệt cây gia phả khi ngoại tuyến.
:::
