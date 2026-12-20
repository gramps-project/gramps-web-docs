---
title: Cây gia phả
description: 'Cách xem và điều hướng các biểu đồ cây gia phả tương tác của Gramps Web: cây tổ tiên, cây hậu duệ, biểu đồ đồng hồ cát, biểu đồ quan hệ, biểu đồ hình quạt và tuổi thọ.'
---

Trang Cây gia phả có thể được truy cập từ thanh bên và hiển thị các biểu đồ tương tác tập trung vào một người được chọn. Có sáu loại biểu đồ thông qua các tab ở đầu trang.

## Chọn người bắt đầu

Tất cả biểu đồ đều bắt đầu từ người hiện được chọn trong cây (được hiển thị trên thanh công cụ). Người hiện đang ở trung tâm được đánh dấu bằng bóng đổ. Sử dụng nút **Người gốc** để quay lại người gốc của bạn, hoặc nút **Quay lại** để trở về người đã xem trước đó. Nhấp vào thẻ của một người trong bất kỳ biểu đồ nào để đặt lại biểu đồ với người đó ở trung tâm.

Nếu chưa đặt người gốc, trang sẽ cung cấp nút **Đặt người gốc** để tìm kiếm và chọn trực tiếp một người. Nếu cây chưa có người nào, người dùng có vai trò Biên tập viên trở lên sẽ thấy nút **Người mới** – người đầu tiên được tạo trong một cây trống sẽ tự động trở thành người gốc của bạn, vì vậy biểu đồ được hiển thị ngay lập tức.

## Các loại biểu đồ

### Cây tổ tiên

Biểu đồ phả hệ hiển thị các tổ tiên của người được chọn. Cha mẹ xuất hiện ở bên trái (hoặc bên phải, tùy thuộc vào bố cục), ông bà ở xa hơn, v.v.

### Cây hậu duệ

Hiển thị các hậu duệ của người được chọn – con cái, cháu và các thế hệ tiếp theo.

### Biểu đồ đồng hồ cát

Kết hợp tổ tiên ở phía trên và hậu duệ ở phía dưới người được chọn trong một chế độ xem duy nhất.

### Biểu đồ quan hệ

Hiển thị người được chọn cùng những người họ hàng theo mọi hướng, tối đa đến **Bậc phân tách tối đa** được đặt trong [tùy chọn](#chart-preferences).

Để xem hai người có quan hệ với nhau như thế nào, hãy chọn người thứ hai bằng nút **Kết nối với người khác** trên thanh công cụ. Khi đó, biểu đồ chỉ hiển thị những người nằm trên các chuỗi liên kết gia đình ngắn nhất giữa hai người, bao gồm cả các liên kết thông qua hôn nhân. **Chỉ người cùng huyết thống** sẽ giới hạn các liên kết theo quan hệ sinh học, vì vậy các quan hệ nhận nuôi, kế và nuôi dưỡng cũng bị loại trừ. Trên trang của một người, quan hệ với Người gốc của bạn là một liên kết đến biểu đồ này. Cả hai tính năng đều cần Gramps Web API 3.27 trở lên.

Mỗi cặp đôi được nối với nhau bằng một nút gia đình nhỏ nằm giữa hai người. Di chuột qua, hoặc nhấp hay chạm vào nút này để xem thông tin chi tiết của gia đình – chẳng hạn như ngày và địa điểm kết hôn cũng như các con – mà không cần rời khỏi biểu đồ. Nút **Mở** trong phần xem trước sẽ dẫn đến trang của gia đình. Nút của một cặp đôi chưa kết hôn có đường viền nét đứt.

:::note
Cùng một người có thể xuất hiện nhiều lần trong biểu đồ – ví dụ khi một người đã kết hôn nhiều lần và xuất hiện trong nhiều đơn vị gia đình. Đây là chủ ý, không phải lỗi.
:::

### Biểu đồ hình quạt

Biểu đồ phả hệ hình tròn. Các tổ tiên tỏa ra ngoài từ người được chọn ở trung tâm.

Để xem cả người bạn đời và các con của người đó, hãy đặt **Loại biểu đồ hình quạt** trong [tùy chọn](#chart-preferences) thành **Biểu đồ hình quạt 2 chiều**. Nếu người đó có nhiều gia đình hoặc có nhiều con hơn số có thể hiển thị, một tab bên cạnh người bạn đời hoặc các con sẽ mở menu để bạn lựa chọn.

Nút **Màu** trên thanh công cụ sẽ tô màu các phân đoạn theo một thuộc tính của mỗi người: số sự kiện hoặc ghi chú, năm sinh, năm mất, tuổi, họ, tôn giáo hoặc tần suất tổ tiên (số lần một người xuất hiện trong biểu đồ). Việc tô màu theo họ sử dụng họ trong tên khai sinh của người đó hoặc tên chính nếu không có tên khai sinh. Để xóa màu, hãy xóa chip hiển thị màu đã chọn.

### Tuổi thọ

Hiển thị cuộc đời của người được chọn, tổ tiên và các con của họ dưới dạng các thanh trên một trục thời gian chung, để bạn có thể thấy ai còn sống cùng thời điểm.

- Một thanh sẽ mờ dần tại nơi ngày tháng không chắc chắn hoặc bị thiếu, và `~` đánh dấu tuổi được tính từ một ngày tháng như vậy.
- Người được sinh cách đây hơn 100 năm được xem là đã qua đời ngay cả khi không ghi nhận ngày mất.
- Con lăn chuột cuộn qua danh sách người. Để thu phóng trục thời gian, hãy giữ Ctrl (hoặc Cmd) trong khi cuộn hoặc sử dụng các nút thu phóng.

## Di chuyển đến người họ hàng và mở rộng nhánh

Trong Cây tổ tiên và Biểu đồ hình quạt, người được chọn có một nút hình dấu ngoặc kép mở menu các con của họ. Trong Cây hậu duệ, nút này mở menu cha mẹ của họ. Chọn một người trong menu sẽ đặt người đó ở trung tâm biểu đồ.

Trong Cây tổ tiên, Cây hậu duệ và Biểu đồ đồng hồ cát, những người ở rìa biểu đồ có cha mẹ hoặc con chưa được hiển thị sẽ có một dấu ngoặc kép ở phía mà nhánh của họ tiếp tục. Nhấp vào đó để thêm một thế hệ vào nhánh, trong khi người được chọn vẫn không thay đổi. Nhờ vậy, bạn có thể xem tất cả ông bà rồi chỉ theo dõi thêm một nhánh theo hướng ngược về trước. Các nhánh đã mở rộng sẽ được đặt lại khi bạn chọn người khác hoặc chuyển sang biểu đồ khác.

## Điều khiển điều hướng

Tất cả các loại biểu đồ đều có chung một thanh công cụ với các nút sau:

- **Người gốc** – quay lại người gốc của bạn
- **Quay lại** – quay lại người trước đó ở trung tâm
- **Chi tiết người** – mở trang hồ sơ đầy đủ của người hiện đang ở trung tâm
- **Tùy chọn** – mở hộp thoại để điều chỉnh các tùy chọn hiển thị dành riêng cho biểu đồ (xem bên dưới)

Tất cả biểu đồ đều hỗ trợ **lia** (nhấp và kéo) và, ngoại trừ [Tuổi thọ](#lifespans), **thu phóng** bằng con lăn chuột hoặc thao tác chụm.

## Tùy chọn biểu đồ

Hộp thoại **Tùy chọn** (biểu tượng bánh răng trên thanh công cụ) cho phép bạn điều chỉnh các tùy chọn sau, tùy thuộc vào loại biểu đồ:

- **Số thế hệ tổ tiên tối đa** – số thế hệ tổ tiên cần hiển thị
- **Số thế hệ hậu duệ tối đa** – số thế hệ hậu duệ cần hiển thị
- **Bậc phân tách tối đa** – đối với Biểu đồ quan hệ, số liên kết gia đình tính từ người được chọn mà những người khác được hiển thị. Các giá trị cao có thể khiến biểu đồ tải chậm trên những cây lớn.
- **Số hình ảnh tối đa được hiển thị** – giới hạn số ảnh hồ sơ được hiển thị trong biểu đồ để cải thiện hiệu suất
- **Định dạng hiển thị tên** – kiểm soát cách tên được hiển thị trên các thẻ người

Nhấp vào **Đặt lại** để khôi phục các giá trị mặc định hoặc **Đóng** để áp dụng thay đổi.

Các tùy chọn biểu đồ được lưu trong bộ nhớ cục bộ của trình duyệt, vì vậy chúng vẫn được duy trì qua các phiên trên cùng một thiết bị.

## Loại biểu đồ mặc định

Bạn có thể cấu hình loại biểu đồ được hiển thị khi lần đầu mở trang Cây gia phả trong [Cài đặt người dùng](../settings/). Tùy chọn mặc định bạn chọn được áp dụng trên tất cả thiết bị của bạn.

## Chỉnh sửa cây

Người dùng có vai trò Biên tập viên trở lên có thể thêm và liên kết người trực tiếp từ Cây tổ tiên. Xem [Chỉnh sửa cây gia đình](../tree-edit/) để biết chi tiết.
