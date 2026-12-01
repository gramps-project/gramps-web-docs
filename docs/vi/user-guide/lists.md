---
title: Danh sách
description: Cách sắp xếp, lọc, xóa, gắn thẻ và hợp nhất các đối tượng trong chế độ xem danh sách của Gramps Web, bao gồm các bộ lọc nâng cao và bộ lọc đã lưu.
---

Mọi loại đối tượng trong Gramps Web đều có chế độ xem danh sách: Người, Gia đình, Sự kiện, Địa điểm, Nguồn, Trích dẫn, Kho lưu trữ, Ghi chú và Phương tiện. Tất cả đều hoạt động theo cùng một cách và dùng chung các công cụ để sắp xếp, lọc và chỉnh sửa hàng loạt.

## Sắp xếp và phân trang

Nhấp vào tiêu đề cột để sắp xếp theo cột đó; nhấp lại lần nữa để đảo ngược thứ tự. Việc sắp xếp được thực hiện trên máy chủ, nên áp dụng cho toàn bộ danh sách, không chỉ trang bạn đang xem.

Các danh sách dài được chia thành nhiều trang. Sử dụng các điều khiển phân trang ở phía dưới để chuyển đổi giữa các trang.

Trên màn hình hẹp, bảng sẽ tự động chuyển sang bố cục thu gọn, để chế độ xem danh sách vẫn dễ sử dụng trên điện thoại.

## Chọn các cột

Nhấp vào biểu tượng bánh răng ở phía cuối bên phải của thanh công cụ phía trên danh sách để mở hộp thoại **Cột**. Đánh dấu hoặc bỏ đánh dấu một cột để hiển thị hoặc ẩn cột đó. **Đặt lại** khôi phục lựa chọn mặc định cho danh sách đó.

Phải luôn hiển thị ít nhất một cột, vì vậy không thể bỏ đánh dấu cột cuối cùng còn lại.

Ngoài các cột mặc định, mọi danh sách đều có cột **Thẻ** và, đối với người dùng có thể xem các bản ghi riêng tư, cột **Quyền riêng tư** hiển thị biểu tượng khóa cho mỗi đối tượng riêng tư. Nếu trước đây bạn đã thay đổi lựa chọn cột của một danh sách, các cột mới như **Thẻ** sẽ không được tự động thêm vào; hãy đánh dấu chúng trong hộp thoại.

Lựa chọn cột của bạn được ghi nhớ theo từng loại đối tượng và từng cây gia phả. Lựa chọn này được lưu trong trình duyệt của bạn, nên người dùng khác không thể thấy – nhưng nó cũng không theo bạn sang trình duyệt hoặc thiết bị khác.

## Lọc

Nhấp vào nút **bộ lọc** để mở bảng lọc. Bảng cung cấp ba cách lọc, có thể kết hợp với nhau:

- **Bộ lọc tạo sẵn** trong các phần có thể thu gọn, tùy thuộc vào loại đối tượng. Ví dụ, đối với người, bạn có thể lọc theo tên, năm sinh, năm mất, nhiều thuộc tính khác nhau của người, số lượng liên kết, thẻ và việc một đối tượng là riêng tư hay công khai. Có thể lọc gia đình theo tên của cha, mẹ hoặc con, lọc nguồn theo tác giả, và lọc địa điểm cũng như kho lưu trữ theo loại của chúng.
- **Bộ lọc nâng cao** – trình tạo điều kiện cho các bộ lọc mà bộ lọc tạo sẵn không thể biểu đạt, được mô tả [bên dưới](#advanced-filter).
- **GOQL** – trường văn bản dành cho một biểu thức trong [Ngôn ngữ Truy vấn Đối tượng Gramps](../goql/), có tô sáng cú pháp. Nhập biểu thức rồi nhấn Enter hoặc nhấp **Áp dụng**. Nếu biểu thức không hợp lệ, trường sẽ được đánh dấu là có lỗi. Biểu thức được áp dụng bổ sung lên trên các bộ lọc khác.

Các bộ lọc đang hoạt động được hiển thị dưới dạng các thẻ trong một hàng bên dưới thanh công cụ. Xóa một bộ lọc riêng lẻ bằng cách nhấp vào nút xóa của thẻ, hoặc sử dụng **Xóa tất cả bộ lọc** để xóa tất cả cùng lúc.

### Bộ lọc nâng cao

Nhấp vào **Bộ lọc nâng cao** ở cuối bảng lọc để mở trình tạo điều kiện. Các điều kiện của trình tạo là những quy tắc lọc quen thuộc từ Gramps Desktop, chẳng hạn như "Người có &lt;tên&gt;" hoặc "Tổ tiên của &lt;người&gt;".

- Nhấp vào **Thêm điều kiện** để chọn một quy tắc. Các quy tắc được nhóm theo danh mục và có thể tìm kiếm theo tên hoặc mô tả.
- Điền các tham số của quy tắc. Mỗi tham số có một trường nhập tương ứng, chẳng hạn như trường ngày tháng, bộ chọn thẻ hoặc bộ chọn đối tượng dành cho một người hoặc địa điểm.
- Chọn cách kết hợp các điều kiện của một nhóm: **Tất cả điều kiện**, **Bất kỳ điều kiện nào**, hoặc – thông qua menu bên cạnh chúng – **Chính xác một điều kiện**.
- Nhấp vào **Thêm nhóm** để thêm một nhóm điều kiện bên trong nhóm khác, với cách kết hợp riêng.
- Chọn **Không** trên một điều kiện hoặc nhóm để đảo ngược điều kiện hoặc nhóm đó.

Nhấp vào **Áp dụng** để lọc danh sách.

Các bộ lọc tạo sẵn và biểu thức GOQL đang hoạt động khi bạn mở trình tạo sẽ xuất hiện ở đó dưới dạng các điều kiện. Bạn cũng có thể thêm một biểu thức GOQL làm một điều kiện riêng, chẳng hạn để kết hợp nhiều biểu thức bằng **Bất kỳ điều kiện nào**. Nếu bộ lọc bạn tạo có thể được biểu đạt bằng các bộ lọc tạo sẵn, bộ lọc đó sẽ được hiển thị cùng với chúng sau khi áp dụng. Nếu không, bộ lọc sẽ được hiển thị dưới dạng một thẻ **Bộ lọc nâng cao** duy nhất và bảng lọc sẽ cung cấp nút **Chỉnh sửa** để mở lại trình tạo.

:::note
Các quy tắc tham chiếu đến những bộ lọc tùy chỉnh được lưu trong Gramps Desktop không có trong trình tạo. Các quy tắc được hiển thị bằng ngôn ngữ của bạn với Gramps Web API 3.24 trở lên.
:::

#### Bộ lọc đã lưu

Để sử dụng lại một bộ lọc bạn đã tạo, hãy nhấp vào **Lưu** trong trình tạo điều kiện và đặt tên cho bộ lọc. Việc lưu bằng tên đã tồn tại sẽ thay thế bộ lọc đó. **Bộ lọc đã lưu** trong trình tạo liệt kê các bộ lọc đã lưu cho loại đối tượng hiện tại; chọn một bộ lọc sẽ tải bộ lọc đó vào trình tạo, nơi bạn có thể thay đổi trước khi nhấp vào **Áp dụng**.

Các bộ lọc đã lưu được lưu trong trình duyệt của bạn, theo từng cây gia phả và loại đối tượng, nên người dùng khác hoặc bạn trên các thiết bị khác sẽ không thể sử dụng chúng.

Một bộ lọc đã lưu có thể ngừng hoạt động khi cây gia phả thay đổi, chẳng hạn nếu bộ lọc tham chiếu đến một người đã bị xóa (khi đó bộ chọn đối tượng sẽ hiển thị "Không tìm thấy"). Không thể áp dụng hoặc lưu bộ lọc như vậy cho đến khi điều kiện được sửa.

## Chọn các đối tượng và thực hiện thao tác hàng loạt

Người dùng có quyền chỉnh sửa sẽ thấy nút **Chọn** bên cạnh nút bộ lọc. Nhấp vào đó để vào chế độ chọn, chế độ này thêm một hộp kiểm vào mỗi hàng.

Đánh dấu các đối tượng bạn muốn chọn, một thanh công cụ sẽ xuất hiện, hiển thị số lượng đối tượng được chọn cùng với menu thả xuống **Hành động** và nút **Áp dụng**.

Hộp kiểm trong tiêu đề bảng sẽ chọn tất cả các đối tượng trên trang hiện tại. Nếu có thêm đối tượng khớp với các bộ lọc hiện tại, thanh công cụ sẽ cung cấp tùy chọn **Chọn tất cả (N)**, tùy chọn này chọn tất cả N đối tượng khớp trên mọi trang. Bỏ đánh dấu một hàng, thay đổi trang hoặc bộ lọc, hay thoát khỏi chế độ chọn sẽ kết thúc lựa chọn này.

### Xóa

Chọn một hoặc nhiều đối tượng, chọn **Xóa**, rồi nhấp vào **Áp dụng**. Hộp thoại xác nhận sẽ yêu cầu bạn xác nhận và cảnh báo rằng thao tác này không thể hoàn tác.

Việc xóa hơn mười đối tượng sẽ chạy dưới dạng tác vụ nền. Tiến trình được hiển thị bên cạnh nút **Áp dụng** và trong [Thông báo](../notifications/), đồng thời danh sách sẽ được tải lại khi hoàn tất.

:::tip
Các lần xóa được ghi lại trong [lịch sử sửa đổi](../revisions/) như mọi thay đổi khác, vì vậy bạn có thể hoàn tác một lần xóa hàng loạt do nhầm lẫn bằng cách hoàn tác giao dịch tương ứng.
:::

### Thẻ và quyền riêng tư

Các hành động **Thêm thẻ**, **Xóa thẻ** và **Quyền riêng tư** thay đổi tất cả các đối tượng được chọn cùng lúc (yêu cầu Gramps Web API 3.26 trở lên):

- **Thêm thẻ** thêm một thẻ hiện có hoặc một thẻ mới do bạn tạo trong hộp thoại.
- **Xóa thẻ** xóa một thẻ khỏi các đối tượng được chọn đang có thẻ đó.
- **Quyền riêng tư** đánh dấu các đối tượng được chọn là riêng tư hoặc công khai. Thao tác này chỉ thay đổi bản thân các đối tượng, không thay đổi các phần của chúng hoặc các bản ghi mà chúng liên kết đến – xem [Bản ghi riêng tư](../privacy/).

Tương tự như khi xóa, việc chỉnh sửa hơn mười đối tượng sẽ chạy dưới dạng tác vụ nền. Các thay đổi được ghi lại trong [lịch sử sửa đổi](../revisions/) dưới dạng một giao dịch, vì vậy bạn có thể hoàn tác tất cả cùng nhau.

### Hợp nhất

Chọn **chính xác hai** đối tượng, chọn **Hợp nhất**, rồi nhấp vào **Áp dụng**. Một hộp thoại sẽ hỏi đối tượng nào trong hai đối tượng sẽ cung cấp dữ liệu chính cho đối tượng đã hợp nhất; hãy nhấp vào đối tượng bạn muốn giữ làm đối tượng chính. Dữ liệu của đối tượng còn lại sẽ được hợp nhất vào đó và các tham chiếu sẽ được cập nhật.

Tính năng hợp nhất khả dụng cho người, gia đình, sự kiện, địa điểm, nguồn và trích dẫn. Tính năng này không khả dụng cho kho lưu trữ, ghi chú và đối tượng phương tiện.

Trong chế độ xem phương tiện, tính năng chọn hoạt động ở cả bố cục thư viện và bố cục danh sách: trong chế độ chọn, nhấp vào một ô hoặc hàng sẽ chuyển đổi trạng thái chọn của ô hoặc hàng đó. Không thể hợp nhất các đối tượng phương tiện.

Nếu bạn chọn một hành động mà không có lựa chọn hợp lệ – ví dụ hợp nhất khi chỉ chọn một đối tượng – một hộp thoại sẽ giải thích yêu cầu cần thiết.
