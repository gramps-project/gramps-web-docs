---
title: Quản lý người dùng
description: Cách chủ sở hữu cây mời, xem, chỉnh sửa, xóa và xuất tài khoản người dùng, cũng như thiết lập vai trò và quyền trò chuyện AI của họ trong Gramps Web.
---

Giao diện quản lý người dùng có thể được truy cập qua **Settings > Manage Users** (biểu tượng người dùng trên thanh ứng dụng phía trên). Giao diện này chỉ khả dụng với người dùng có vai trò Owner hoặc Administrator.

## Vai trò người dùng

Xem [Hệ thống người dùng](../../install_setup/users/) để biết mô tả đầy đủ về các vai trò người dùng hiện có và quyền của chúng. Điểm khác biệt chính giữa khách và thành viên là khách không thể xem [bản ghi riêng tư](../../user-guide/privacy/), vì vậy hãy chọn vai trò phù hợp với những gì bạn đánh dấu là riêng tư.

## Xem và lọc người dùng

Các tài khoản chưa thể đăng nhập được liệt kê riêng trong **Pending accounts**: người dùng *chưa xác nhận* chưa xác nhận địa chỉ e-mail của họ, còn người dùng *bị vô hiệu hóa* đang chờ bạn [cấp cho họ một vai trò](#edit-a-user). Phần này chỉ được hiển thị khi có các tài khoản như vậy và các bộ lọc bên dưới không áp dụng cho phần này.

**Linked sign-in methods** liệt kê các nhà cung cấp bên ngoài (xem [Xác thực OIDC](../../install_setup/oidc/)) mà người dùng đã liên kết. Mục này không cho biết liệu người dùng có thể đăng nhập bằng mật khẩu hay không.

## Mời người dùng

Để mời ai đó, hãy nhấp vào **Add a new user**, chọn vai trò của họ và để **Send welcome e-mail** được chọn. Họ sẽ nhận được một e-mail có liên kết để chọn mật khẩu và sau đó có thể đăng nhập ngay. E-mail sử dụng ngôn ngữ mà bạn dùng trong Gramps Web.

Nếu người đó có trong cây của bạn, hãy chọn họ trong cùng hộp thoại (Gramps Web API 3.27 trở lên). Họ sẽ tự động trở thành [Người chính](../../user-guide/first-login/) của người dùng, vì vậy các mối quan hệ và biểu đồ sẽ lấy họ làm trung tâm ngay từ lần đăng nhập đầu tiên. Người dùng vẫn có thể chọn một Người chính khác trên từng thiết bị.

Liên kết trong e-mail chỉ hoạt động một lần và hết hạn sau bảy ngày, trừ khi máy chủ được [cấu hình](../../install_setup/configuration/#optional-settings) khác. Để gửi liên kết mới, hãy chọn **Send welcome e-mail** trong menu ⋮ của hàng người dùng.

Nếu bạn không thấy **Send welcome e-mail** khi thêm người dùng, có hai lý do có thể xảy ra:

- Máy chủ chưa được thiết lập để [gửi e-mail](../../install_setup/configuration/), hoặc đang chạy Gramps Web API cũ hơn 3.27. Trong cả hai trường hợp, hãy tự nhập mật khẩu cho người dùng mới và cung cấp mật khẩu đó cho họ.
- Máy chủ chỉ cho phép [đăng nhập một lần](../../install_setup/oidc/), vì vậy không có mật khẩu để chọn.

### Cho phép mọi người tự đăng ký

Mọi người cũng có thể [tự đăng ký](../../user-guide/registration/), nhưng chỉ có thể đăng nhập sau khi bạn đã [cấp cho họ một vai trò](#edit-a-user). Họ sẽ không được thông báo khi bạn thực hiện việc này.

Trong thiết lập nhiều cây, họ cần liên kết từ phần **Registration** ở đầu trang; phần này bị ẩn khi tính năng đăng ký bị vô hiệu hóa đối với cây. Trong thiết lập một cây, trang đăng nhập có liên kết đăng ký, trừ khi quản trị viên máy chủ đã vô hiệu hóa tính năng đăng ký.

## Chỉnh sửa người dùng

Nhấp vào biểu tượng chỉnh sửa (bút chì) trên bất kỳ hàng nào để mở hộp thoại chỉnh sửa. Bạn có thể thay đổi:

- Tên đầy đủ
- Địa chỉ e-mail
- Vai trò

Đây là cách chính để **kích hoạt người dùng mới tự đăng ký**: thay đổi vai trò của họ từ *disabled* thành bất kỳ vai trò đang hoạt động nào (ví dụ: Member hoặc Editor).

Bạn cũng có thể chọn người trong cây tương ứng với người dùng, hoặc thay đổi người đó (Gramps Web API 3.27 trở lên). Người đó sẽ là [Người chính](../../user-guide/first-login/) của họ cho đến khi họ chọn một người khác. Người dùng có thể xem người này trong phần cài đặt của mình nhưng không thể thay đổi. Trong thiết lập nhiều cây, bạn chỉ có thể thực hiện việc này với người dùng thuộc cây của bạn.

Địa chỉ e-mail không cần phải là duy nhất (kể từ Gramps Web API 3.22), vì vậy nhiều tài khoản có thể dùng chung một địa chỉ.

Việc vô hiệu hóa người dùng hoặc thay đổi mật khẩu của họ sẽ kết thúc tất cả các phiên của họ trong vòng 15 phút.

:::note
Chủ sở hữu không thể chỉnh sửa, thay đổi mật khẩu hoặc xóa người dùng có vai trò cao hơn, chẳng hạn như quản trị viên trang web. Người dùng có cùng vai trò, chẳng hạn như hai chủ sở hữu của một cây, có thể quản lý lẫn nhau.
:::

## Hợp nhất hai người dùng

Nếu ai đó có hai tài khoản – chẳng hạn một tài khoản do tự đăng ký và một tài khoản do đăng nhập một lần – quản trị viên trang web có thể hợp nhất chúng bằng **Merge into…** trong menu ⋮ của tài khoản cần xóa (Gramps Web API 3.26 trở lên). Tài khoản đó sẽ bị xóa, còn các phương thức đăng nhập và lịch sử chỉnh sửa của tài khoản sẽ được chuyển sang tài khoản bạn giữ lại.

## Xóa người dùng

Chọn **Delete user** trong menu ⋮ của hàng người dùng và xác nhận trong hộp thoại. Không thể hoàn tác thao tác này.

:::note
Để ngăn cây rơi vào tình trạng không còn ai có thể quản trị, bạn không thể hạ vai trò của chính mình xuống dưới Owner hoặc xóa tài khoản của chính mình nếu bạn là Owner hoặc Administrator duy nhất của cây. Trước tiên, hãy thăng cấp một người dùng khác lên Owner. Quản trị viên vẫn có thể thay đổi hoặc xóa chủ sở hữu cuối cùng của cây thuộc người dùng khác, vì họ có thể chỉ định một chủ sở hữu mới.
:::

## Xuất và nhập tài khoản người dùng

Các nút này hữu ích khi [di chuyển sang một phiên bản Gramps Web khác](../export/).

- **Export** – tải xuống một tệp JSON chứa tất cả tài khoản người dùng (không có mật khẩu, vì mật khẩu được lưu trữ dưới dạng mã hóa).
- **Import** – tải lên một tệp JSON đã xuất trước đó để tạo hàng loạt tài khoản người dùng. Tất cả người dùng được nhập sẽ cần đặt mật khẩu mới thông qua liên kết "Forgot password", vì không thể chuyển mật khẩu.

## Quyền trò chuyện AI

Nếu tính năng trò chuyện AI đã được bật trên máy chủ, phần **Assistant** ở đầu trang cho phép bạn kiểm soát những vai trò người dùng nào được phép sử dụng tính năng trò chuyện:

- Mọi người (bao gồm cả khách)
- Member trở lên
- Contributor trở lên
- Editor trở lên
- Chỉ Owner và Administrator
- Không ai (tắt trò chuyện cho tất cả người dùng)
