---
title: Đồng bộ hóa Gramps Web và Gramps Desktop
description: 'Cách giữ Gramps Desktop và Gramps Web đồng bộ với tiện ích Gramps Web Sync: cài đặt, cách sử dụng và khắc phục sự cố.'
---

*Gramps Web Sync* là một tiện ích bổ sung cho Gramps, đồng bộ hóa cơ sở dữ liệu Gramps trên máy tính để bàn của bạn với Gramps Web, bao gồm cả các tệp phương tiện. Các thay đổi được thực hiện ở một trong hai phía sẽ được chuyển sang phía còn lại, vì vậy bạn có thể làm việc cục bộ và trên web với cùng một cây gia phả.

Giống như mọi công cụ đồng bộ hóa, đây không phải là bản sao lưu: nếu bạn xóa thứ gì đó ở một phía, nó cũng sẽ bị xóa ở phía kia. Hãy thường xuyên sao lưu cây gia phả của bạn ở định dạng Gramps XML.

## Cài đặt

Tiện ích bổ sung yêu cầu Gramps 6.0 chạy trên Python 3.10 trở lên. Tiện ích có sẵn trong Gramps Desktop và có thể được cài đặt [theo cách thông thường](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Tài liệu này mô tả phiên bản mới nhất của tiện ích; hãy dùng trình quản lý tiện ích bổ sung của Gramps để cập nhật nếu cần.

Máy tính để bàn và máy chủ của bạn phải chạy cùng một phiên bản Gramps. Phiên bản có dạng `MAJOR.MINOR.PATCH`, trong đó `MAJOR` và `MINOR` phải giống nhau. Xem [Nhận trợ giúp](../../help/help/) để biết cách tìm phiên bản Gramps mà máy chủ của bạn đang chạy.

### Yêu cầu máy chủ

Tiện ích kiểm tra hai yếu tố trên máy chủ ngay khi kết nối, trước khi tải xuống bất kỳ thứ gì, và dừng kèm thông báo nếu một trong hai yếu tố không được đáp ứng:

- **Phiên bản Gramps Web API 3.x.** Phiên bản tiện ích này, dành cho Gramps 6.0, hoạt động với Gramps Web API 3. Máy chủ cũ hơn cần được cập nhật; máy chủ chạy phiên bản API *mới hơn* cần phiên bản Gramps mới hơn, không phải tiện ích mới hơn, vì mỗi dòng phát hành Gramps tương ứng với một phiên bản API. Bạn có thể tìm phiên bản máy chủ trong *Settings ▸ System Information* của Gramps Web.
- **Hàng đợi tác vụ nền.** Các thay đổi được áp dụng trên máy chủ dưới dạng tác vụ nền. Nếu không có hàng đợi tác vụ, thao tác này sẽ chạy đồng bộ và hết thời gian chờ trên bất kỳ cây gia phả thực tế nào.

Để áp dụng các thay đổi vào cơ sở dữ liệu từ xa, bạn cần một tài khoản có vai trò editor, owner hoặc administrator.

### Duy trì trạng thái đăng nhập (tùy chọn)

Cài đặt `keyring` (ví dụ: `sudo apt install python3-keyring` hoặc `sudo dnf install python3-keyring`) để tiện ích có thể duy trì trạng thái đăng nhập cho bạn, xem [Kết nối](#connecting). Trên macOS, việc này không cần thiết vì tiện ích sử dụng keychain của macOS. Nếu không thể sử dụng keyring, tiện ích sẽ thông báo và tiếp tục hoạt động mà không có nó – bạn sẽ chỉ được yêu cầu nhập mật khẩu mỗi lần.

Trên gói **Snap** của Gramps, keyring hệ thống bị chặn bởi cơ chế cô lập cho đến khi bạn kết nối giao diện một lần. Tiện ích sẽ hiển thị lệnh này khi phát hiện tình huống đó:

```bash
snap connect gramps:password-manager-service
```

Trên nhiều cấu hình máy tính để bàn Gnome, một [lỗi trong python keyring](https://github.com/jaraco/keyring/issues/496) khiến bạn phải tạo tệp cấu hình `~/.config/python_keyring/keyringrc.cfg` với nội dung sau:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Cách sử dụng

Tiện ích có sẵn trong Gramps tại *Tools ▸ Family Tree Processing ▸ Gramps&nbsp;Web&nbsp;Sync*. Sau khi xác nhận hộp thoại cảnh báo rằng lịch sử hoàn tác sẽ bị loại bỏ, cửa sổ đồng bộ hóa sẽ mở ra. Không có thay đổi nào được áp dụng vào cây cục bộ hoặc máy chủ cho đến khi bạn xác nhận rõ ràng.

Thanh phía trên cửa sổ cho biết tên cây gia phả mà bạn đang đồng bộ hóa, tài khoản và địa chỉ liên kết với cây đó, cũng như thời điểm đồng bộ hóa gần nhất. Ở cuối cửa sổ hiển thị phiên bản của tiện ích và Web API của máy chủ, rất hữu ích khi báo cáo sự cố.

### Kết nối

Nếu trước đây bạn đã đồng bộ hóa cây gia phả này và duy trì trạng thái đăng nhập, tiện ích sẽ kết nối ngay khi mở và chuyển thẳng sang bước so sánh. Nếu không, tiện ích sẽ yêu cầu URL cơ sở của phiên bản Gramps Web của bạn (ví dụ: `https://mygrampsweb.com/`), tên người dùng và mật khẩu.

URL và tên người dùng được lưu dưới dạng văn bản thuần trong thư mục người dùng Gramps của bạn. Nếu bạn đánh dấu **Stay signed in**, tiện ích không lưu mật khẩu của bạn: tiện ích tạo một mã thông báo đồng bộ hóa cho máy tính này, có tên là "Gramps Web Sync on" theo sau là tên máy tính, rồi lưu mã đó trong trình quản lý mật khẩu hệ thống của bạn. Mã thông báo chỉ có thể đọc và thay đổi cây gia phả, không thể truy cập tài khoản của bạn. Bạn có thể xem và thu hồi mã này trong Gramps Web tại [*User Settings ▸ Access tokens*](../../user-guide/settings/), chẳng hạn khi mất máy tính xách tay; sau đó tiện ích sẽ yêu cầu lại mật khẩu của bạn. Đăng nhập lại sẽ thay thế mã thông báo trước đó của máy tính này. Các máy chủ cũ hơn Gramps Web API 3.23 không có mã thông báo đồng bộ hóa, vì vậy mật khẩu sẽ được lưu thay thế. Bỏ chọn **Stay signed in** sẽ xóa thông tin được lưu cho máy chủ đó. Nếu bạn nhập địa chỉ bắt đầu bằng `http://` thay vì `https://`, tiện ích sẽ cảnh báo khi bạn nhập, vì mật khẩu của bạn sẽ được gửi dưới dạng văn bản rõ.

Mỗi máy chủ mà bạn đồng bộ hóa được lưu riêng, cùng với bản ghi riêng về thời điểm đồng bộ hóa gần nhất, vì vậy bạn có thể luân phiên giữa hai máy chủ mà không ảnh hưởng đến máy chủ nào. Mỗi mục cũng ghi lại cây gia phả cục bộ mà nó được đồng bộ hóa lần gần nhất. Tiện ích chỉ tự động kết nối khi cây đó khớp với cây đang mở; nếu không, tiện ích hiển thị thông tin kết nối và chờ bạn nhấn *Connect*.

Có hai thao tác khả dụng khi không có dữ liệu nào đang được ghi:

- **Change server…**, trên thanh phía trên, quay lại thông tin kết nối để bạn có thể trỏ cây này đến một máy chủ khác. Thao tác này ngắt quá trình so sánh đang diễn ra thay vì bắt bạn chờ hoàn tất.
- **Forget this server**, trên ngăn kết nối, xóa địa chỉ, tên người dùng và mã thông báo đồng bộ hóa hoặc mật khẩu đã lưu, cùng với bản ghi về lần đồng bộ hóa gần nhất của cây này. Lần đồng bộ hóa tiếp theo sẽ so sánh lại hai cây từ đầu. Mã thông báo đồng bộ hóa vẫn còn hiệu lực trên máy chủ cho đến khi bạn thu hồi nó trong Gramps Web, tại *User Settings ▸ Access tokens*.

### Xem xét các thay đổi

Tiện ích so sánh cơ sở dữ liệu cục bộ và từ xa, đồng thời hiển thị các thao tác mà tiện ích đề xuất thực hiện, được nhóm theo cơ sở dữ liệu mà chúng thay đổi:

```
▾ Will change on this computer (7 objects)
    ▾ Add 3 objects
        Person   John Smith        I0123
    ▾ Update 4 objects
        …
▾ Will change on the server (5 objects)
    …
```

Mỗi hàng nêu tên đối tượng, để bạn biết ai hoặc thứ gì bị ảnh hưởng thay vì chỉ thấy ID Gramps. Nếu có bất kỳ nội dung nào sẽ bị xóa, một ghi chú phía trên danh sách sẽ cho biết số lượng đối tượng và phía bị ảnh hưởng.

Để xem lý do một đối tượng được liệt kê là cập nhật hoặc hợp nhất, hãy chọn đối tượng đó. Bảng bên dưới danh sách hiển thị các trường mà phiên bản trên máy tính này và phiên bản trên máy chủ khác nhau. Các giá trị dài được rút gọn tại đó; **Copy differences** sao chép toàn bộ giá trị, chẳng hạn để bạn hỏi về chúng trên diễn đàn.

Nhấn **Apply** để thực hiện những gì danh sách mô tả.

Cửa sổ đồng bộ hóa không chặn phần còn lại của Gramps, vì vậy bạn có thể tiếp tục làm việc trong khi danh sách vẫn mở. Nếu trong lúc đó bạn chỉnh sửa một đối tượng bị ảnh hưởng, tiện ích sẽ phát hiện khi bạn nhấn Apply, dừng lại mà không thay đổi gì và yêu cầu bạn so sánh lại.

#### Chế độ đồng bộ hóa

Chế độ đồng bộ hóa được chọn phía trên danh sách thay đổi. Việc thay đổi chế độ sẽ tạo lại danh sách, vì chế độ quyết định mỗi khác biệt sẽ trở thành gì.

- **Bidirectional synchronization** (mặc định) – các thay đổi từ cả hai phía được kết hợp. Các đối tượng được chỉnh sửa ở cả hai nơi sẽ được hợp nhất. Nếu các đối tượng khác nhau có cùng ID Gramps được thêm ở cả hai phía, đối tượng được thêm trên máy tính này sẽ nhận ID mới.
- **Reset the server to match this computer** – máy chủ được điều chỉnh để khớp với máy tính này. Mọi nội dung chỉ được thay đổi trên máy chủ sẽ bị loại bỏ.
- **Reset this computer to match the server** – máy tính này được điều chỉnh để khớp với máy chủ. Mọi nội dung chỉ được thay đổi tại đây sẽ bị loại bỏ.

Chế độ **merge** có trong các phiên bản trước 1.5 đã bị loại bỏ. Chế độ này chỉ khác đồng bộ hóa hai chiều ở chỗ khôi phục các đối tượng bị xóa ở một phía thay vì truyền thao tác xóa. Nếu bạn từng phụ thuộc vào chế độ này, hãy sử dụng đồng bộ hóa hai chiều và khôi phục mọi nội dung bạn muốn giữ lại từ bản sao lưu.

### Tệp phương tiện

Các tệp phương tiện được xử lý như một phần của cùng một lần xác nhận, không phải một bước riêng. Nếu cần chuyển tệp, một hộp kiểm bên dưới danh sách sẽ đề nghị di chuyển chúng:

```
[x] Also transfer 12 media files (4 to download, 8 to upload)
```

Bỏ chọn để đồng bộ hóa các thay đổi đối tượng mà không động đến tệp.

Các tệp bị thiếu ở *cả hai* phía được liệt kê riêng, vì không thể làm gì với chúng:

```
2 media files are missing on both sides and cannot be transferred.
```

Đồng bộ hóa tệp phương tiện có hai hạn chế:

- Nếu một tệp cục bộ có checksum khác với checksum được lưu trong cơ sở dữ liệu Gramps (điều này có thể xảy ra, chẳng hạn với các tệp Word được chỉnh sửa sau khi thêm vào Gramps), quá trình tải lên sẽ thất bại với thông báo lỗi.
- Công cụ không xác minh tính toàn vẹn của tất cả các tệp cục bộ. Nếu một tệp tồn tại tại đường dẫn được lưu cho đối tượng phương tiện nhưng khác với tệp trên máy chủ, công cụ sẽ không phát hiện ra. Hãy sử dụng Media Verify Addon để tìm các tệp có checksum không chính xác.

### Nếu đồng bộ hóa thất bại

Nếu đồng bộ hóa thất bại giữa chừng – chẳng hạn do mất kết nối – tiện ích sẽ báo cáo những gì đã áp dụng và cung cấp **Try again**, thao tác này tiếp tục từ bước bị lỗi thay vì bắt đầu lại. Bản sao cây từ xa đã tải xuống được giữ lại, vì vậy việc thử lại không tải xuống và so sánh lần thứ hai.

Thông tin kỹ thuật về lỗi có sẵn phía sau phần mở rộng *Details*, cùng với một nút để sao chép thông tin nhằm báo cáo lỗi.

## Khắc phục sự cố

**Thay đổi bất ngờ.** Nếu tiện ích đề xuất xóa một số lượng đáng báo động, trước tiên hãy kiểm tra thanh phía trên: thanh này nêu tên cây gia phả trên máy chủ mà bạn sắp ghi dữ liệu vào. Việc đồng bộ hóa một cây với máy chủ đang chứa một cây *khác* sẽ tạo ra chính triệu chứng này.

Nếu nhiều đối tượng mà bạn chưa chỉnh sửa được liệt kê là đã thay đổi ở cả hai phía, [hãy chọn một đối tượng](#reviewing-the-changes) để xem điểm khác nhau. Sự khác biệt có thể khó nhận ra ở nơi khác, chẳng hạn như ID Gramps ở các định dạng khác nhau (`N0850` ở một phía, `N00850` ở phía kia) hoặc các ký tự vô hình như dấu ngắt dòng. Nếu bạn áp dụng các thay đổi, các đối tượng được hợp nhất sẽ giữ ID Gramps từ máy chủ.

Nếu không, những khác biệt bạn không mong đợi có thể xuất phát từ sự không nhất quán trong một trong các cơ sở dữ liệu hoặc từ việc đồng hồ trên máy tính và máy chủ của bạn không đồng bộ. Hãy kiểm tra để đảm bảo cả hai đồng hồ được cài đặt chính xác (múi giờ không quan trọng vì công cụ sử dụng dấu thời gian Unix) và chạy công cụ kiểm tra & sửa chữa trên cơ sở dữ liệu cục bộ. Trong trường hợp cuối cùng, hãy xuất cơ sở dữ liệu cục bộ sang Gramps XML rồi nhập vào một cơ sở dữ liệu mới, trống. Đây là thao tác không làm mất dữ liệu nhưng đảm bảo mọi dữ liệu được lưu trữ nhất quán.

**Lỗi tệp phương tiện.** Việc tải lên thất bại thường do checksum của tệp trên ổ đĩa không khớp với checksum trong cơ sở dữ liệu Gramps cục bộ, điều này xảy ra với các tệp có thể chỉnh sửa như tài liệu văn phòng được chỉnh sửa bên ngoài Gramps. Hãy sử dụng Gramps Media Verify Addon để sửa các checksum.

**Lỗi quyền.** Hãy kiểm tra vai trò của tài khoản người dùng Gramps Web: chỉ editor, owner và administrator mới có thể áp dụng các thay đổi vào cơ sở dữ liệu từ xa.

### Yêu cầu trợ giúp

Nếu không cách nào ở trên hữu ích, hãy hỏi cộng đồng bằng cách đăng bài trong [chuyên mục Gramps Web của diễn đàn Gramps](https://gramps.discourse.group/c/gramps-web/28). Vui lòng cung cấp:

- phiên bản của tiện ích Gramps Web Sync, hiển thị ở cuối cửa sổ đồng bộ hóa bên cạnh phiên bản Web API của máy chủ (và vui lòng sử dụng phiên bản mới nhất đã phát hành)
- phiên bản Gramps Desktop bạn đang sử dụng
- thông tin phiên bản của Gramps Web, tìm thấy trong *Settings ▸ System Information*
- mọi thông tin chi tiết về cài đặt Gramps Web của bạn (tự lưu trữ, Grampshub, ...)
- kết quả nhật ký máy chủ Gramps Web, nếu bạn có quyền truy cập (khi sử dụng Docker: `docker compose logs --tail 100 grampsweb` và `docker compose logs --tail 100 grampsweb-celery`)

Nếu bạn được yêu cầu cung cấp nhật ký gỡ lỗi, hãy khởi động Gramps [từ dòng lệnh](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) với tính năng ghi nhật ký gỡ lỗi được bật và tái hiện sự cố:

```bash
gramps --debug grampswebsync
```

## Bối cảnh: cách tiện ích hoạt động

Tiện ích được thiết kế để giữ cho cơ sở dữ liệu Gramps cục bộ đồng bộ với cơ sở dữ liệu Gramps Web từ xa, cho phép các thay đổi cục bộ và từ xa (chỉnh sửa cộng tác).

Tiện ích **không phù hợp**

- để đồng bộ hóa với một cơ sở dữ liệu không phải là dẫn xuất trực tiếp (bắt đầu từ bản sao cơ sở dữ liệu hoặc thao tác xuất/nhập Gramps XML) của cơ sở dữ liệu cục bộ,
- để hợp nhất hai cơ sở dữ liệu có số lượng lớn thay đổi ở cả hai phía và cần bạn xử lý thủ công để hợp nhất. Hãy sử dụng [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) tuyệt vời cho mục đích này.

Các nguyên tắc hoạt động rất đơn giản:

- Công cụ so sánh cơ sở dữ liệu cục bộ và từ xa.
- Nếu có bất kỳ khác biệt nào, công cụ kiểm tra dấu thời gian của đối tượng giống hệt mới nhất, gọi là **t**.
- Nếu một đối tượng thay đổi gần đây hơn **t** tồn tại trong một cơ sở dữ liệu nhưng không tồn tại trong cơ sở dữ liệu kia, đối tượng đó được đồng bộ hóa sang cả hai (giả định là đối tượng mới).
- Nếu một đối tượng đã thay đổi lần cuối trước **t** không còn tồn tại trong một cơ sở dữ liệu, đối tượng đó sẽ bị xóa ở cả hai (giả định là đối tượng đã bị xóa).
- Nếu một đối tượng khác nhau nhưng chỉ được thay đổi sau **t** ở một cơ sở dữ liệu, đối tượng đó được đồng bộ hóa sang cơ sở dữ liệu còn lại (giả định là đối tượng đã được sửa đổi).
- Nếu một đối tượng khác nhau nhưng được thay đổi sau **t** ở cả hai cơ sở dữ liệu, chúng được hợp nhất (giả định là sửa đổi xung đột).

Thời điểm của lần đồng bộ hóa thành công gần nhất cũng được ghi lại riêng cho từng máy chủ và được sử dụng làm **t** khi nó mới hơn đối tượng giống hệt mới nhất.

Thuật toán này đơn giản và mạnh mẽ vì không yêu cầu theo dõi lịch sử đồng bộ hóa. Tuy nhiên, thuật toán hoạt động tốt nhất khi bạn *đồng bộ hóa thường xuyên*.
