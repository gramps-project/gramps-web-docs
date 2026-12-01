---
title: Sao lưu và khôi phục
description: Cách chủ sở hữu cây tạo, tải xuống và khôi phục bản sao lưu của cây gia phả, bao gồm cài đặt và người dùng, trong Gramps Web.
---

Chủ sở hữu cây có thể tạo, tải xuống và khôi phục bản sao lưu của cây trong phần **Backups** của [cài đặt Quản trị](../settings/).

Bản sao lưu chứa dữ liệu cây gia phả, bao gồm các bản ghi riêng tư, cài đặt cây và người dùng của cây. Các tệp phương tiện không được bao gồm; xem [Sao lưu các tệp phương tiện](../export/#back-up-your-media-files).

## Bản sao lưu được lưu trữ

Nếu quản trị viên máy chủ đã đặt thư mục sao lưu (`BACKUP_DIR`, xem [Cấu hình máy chủ](../../install_setup/configuration/)), các bản sao lưu có thể được lưu trữ trên máy chủ. Nếu không, phần này sẽ hiển thị thông báo cho biết việc lưu trữ bản sao lưu chưa được cấu hình và chỉ có thể khôi phục từ tệp đã tải lên.

Nhấp vào **Make Backup...** để tạo bản sao lưu. Bản sao lưu được tạo dưới dạng tác vụ nền, sau đó xuất hiện trong danh sách các bản sao lưu được lưu trữ, cùng với ngày tạo, số lượng người và kích thước. Máy chủ chỉ giữ lại các bản sao lưu mới nhất (mặc định là năm bản) và tự động xóa các bản cũ hơn. Số lượng bản sao lưu có thể tạo mỗi ngày cũng bị giới hạn.

Đối với mỗi bản sao lưu được lưu trữ, bạn có thể:

- **Download** bản sao lưu dưới dạng tệp `.tar`, chẳng hạn để giữ một bản sao ở nơi khác.
- **Restore** bản sao lưu như mô tả bên dưới.
- **Delete** bản sao lưu sau khi xác nhận.

Bản sao lưu được tạo bằng phiên bản Gramps Web mới hơn phiên bản đang chạy trên máy chủ sẽ được đánh dấu bằng biểu tượng cảnh báo và không thể khôi phục.

## Khôi phục từ bản sao lưu

Khôi phục cây từ một bản sao lưu được lưu trữ hoặc từ một tệp đã tải lên. Để khôi phục một bản sao lưu được lưu trữ, hãy nhấp vào nút khôi phục bên cạnh bản sao lưu đó. Để khôi phục từ một tệp, hãy chọn một bản sao lưu Gramps Web (`.tar`) hoặc một tệp Gramps XML (`.gramps`), rồi nhấp vào **Restore**.

:::danger
Việc khôi phục dữ liệu là thao tác thay thế mang tính hủy bỏ, không phải hợp nhất. Mọi đối tượng hiện có nhưng không xuất hiện trong bản sao lưu sẽ bị xóa.
:::

Đối với bản sao lưu Gramps Web, một hộp thoại hiển thị thời điểm bản sao lưu được tạo, cây nào được sao lưu và phiên bản nào đã được sử dụng, đồng thời cho phép bạn chọn các phần cần khôi phục:

- **Data** – các đối tượng của cây gia phả
- **Tree settings** – các cài đặt của trang Quản trị, chẳng hạn như màu chủ đề, tiêu đề ứng dụng và ghi chú trang chủ
- **Users** – người dùng của cây

Nhấp vào **Preview** để xem thao tác khôi phục sẽ thay đổi những gì. Tệp Gramps XML chỉ chứa dữ liệu, vì vậy đối với loại tệp này, phần xem trước sẽ bắt đầu ngay lập tức. Bạn sẽ được yêu cầu xác thực lại nếu phiên làm việc của bạn không đủ mới. Phần xem trước chạy dưới dạng tác vụ nền và khi hoàn tất sẽ mở một hộp thoại tóm tắt các thay đổi theo từng loại đối tượng (người, gia đình, sự kiện, địa điểm, trích dẫn, nguồn, kho lưu trữ, đối tượng phương tiện, ghi chú, thẻ), cũng như đối với cài đặt cây và người dùng nếu được chọn:

- **Add** – các đối tượng có trong bản sao lưu nhưng còn thiếu trong cây hiện tại
- **Update** – các đối tượng có trong cả hai nhưng khác nhau
- **Delete** – các đối tượng trong cây hiện tại nhưng không có trong bản sao lưu
- **Unchanged** – các đối tượng giống hệt nhau ở cả hai

Nếu có bất kỳ đối tượng nào sẽ bị xóa, hộp thoại sẽ cảnh báo số lượng đối tượng. Hãy xem lại bản tóm tắt, sau đó nhấp vào **Restore** để áp dụng các thay đổi hoặc **Cancel** để hủy bỏ.

Sau khi khôi phục, danh sách những người dùng được thêm từ bản sao lưu sẽ được hiển thị. Họ được cấp một mật khẩu ngẫu nhiên, vì vậy họ phải đặt lại mật khẩu trước khi có thể đăng nhập. Những người dùng đã tồn tại trên máy chủ sẽ không bao giờ bị thay đổi. Các đối tượng phương tiện có tệp bị thiếu trên máy chủ cũng được liệt kê; hãy tải chúng lên thông qua [Nhập tệp phương tiện](../import-media/).

:::note
Việc khôi phục dữ liệu chỉ khôi phục dữ liệu đối tượng và các tham chiếu phương tiện. Bản thân các tệp phương tiện nhị phân và siêu dữ liệu cây (người mặc định, dấu trang, nhóm tên) không bị ảnh hưởng.
:::

:::tip
Hãy sử dụng chức năng này để đưa cây trở lại một bản sao lưu đã biết là hợp lệ, chẳng hạn sau một lần nhập dữ liệu không chính xác hoặc một lần chỉnh sửa hàng loạt ngoài ý muốn.
:::

## Gramps XML làm bản sao lưu

Nếu không thể sử dụng chức năng lưu trữ bản sao lưu hoặc bạn chỉ muốn giữ một bản sao dữ liệu cây gia phả, hãy [xuất](../export/) cây dưới dạng Gramps XML. Bạn cũng có thể khôi phục tệp này thông qua [Khôi phục từ bản sao lưu](#restore-from-backup).

Lưu ý rằng nếu người dùng Gramps Web của bạn không có quyền xem các bản ghi riêng tư, tệp xuất sẽ không phải là bản sao lưu đầy đủ vì sẽ không chứa bất kỳ bản ghi riêng tư nào nào.
