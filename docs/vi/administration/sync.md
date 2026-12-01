---
title: Đồng bộ hóa Gramps Web và Gramps Desktop
description: 'Cách giữ Gramps Desktop và Gramps Web đồng bộ với tiện ích Gramps Web Sync: cài đặt, sử dụng và khắc phục sự cố.'
---

*Gramps Web Sync* là một tiện ích bổ sung cho Gramps, đồng bộ hóa cơ sở dữ liệu Gramps trên máy tính của bạn với Gramps Web, bao gồm cả các tệp phương tiện. Các thay đổi ở một trong hai phía sẽ được chuyển sang phía còn lại, vì vậy bạn có thể làm việc cục bộ và trên web với cùng một cây gia phả.

Giống như mọi công cụ đồng bộ hóa, đây không phải là bản sao lưu: nếu bạn xóa một nội dung ở một phía, nội dung đó cũng sẽ bị xóa ở phía kia. Hãy thường xuyên sao lưu cây gia phả của bạn ở định dạng Gramps XML.

## Cài đặt

Tiện ích này yêu cầu Gramps 6.0 chạy trên Python 3.10 hoặc mới hơn. Tiện ích có sẵn trong Gramps Desktop và có thể được cài đặt [theo cách thông thường](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Tài liệu này mô tả phiên bản mới nhất của tiện ích; hãy dùng trình quản lý tiện ích Gramps để cập nhật nếu cần.

Máy tính của bạn và máy chủ phải chạy cùng một phiên bản Gramps. Phiên bản có dạng `MAJOR.MINOR.PATCH`, trong đó `MAJOR` và `MINOR` phải giống nhau. Xem [Nhận trợ giúp](../../help/help/) để biết cách xác định phiên bản Gramps mà máy chủ của bạn đang chạy.

### Yêu cầu máy chủ

Tiện ích kiểm tra hai điều về máy chủ ngay khi kết nối, trước khi tải xuống bất kỳ nội dung nào, và dừng kèm thông báo nếu một trong hai điều kiện không được đáp ứng:

- **Phiên bản Gramps Web API 3.x.** Phiên bản tiện ích này, dành cho Gramps 6.0, hoạt động với Gramps Web API 3. Máy chủ cũ hơn cần được cập nhật; máy chủ chạy *phiên bản API chính mới hơn* cần phiên bản Gramps mới hơn, không phải tiện ích mới hơn, vì mỗi dòng phát hành Gramps tương ứng với một phiên bản API. Bạn có thể tìm thấy phiên bản máy chủ trong *Settings ▸ Version info* của Gramps Web.
- **Hàng đợi tác vụ nền.** Các thay đổi được áp dụng trên máy chủ dưới dạng một tác vụ nền. Nếu không có hàng đợi tác vụ, thao tác này sẽ chạy đồng bộ và hết thời gian chờ với bất kỳ cây gia phả thực tế nào.

Để áp dụng các thay đổi vào cơ sở dữ liệu từ xa, bạn cần tài khoản có vai trò editor, owner hoặc administrator.

### Duy trì trạng thái đăng nhập (tùy chọn)

Hãy cài đặt `keyring` (ví dụ: `sudo apt install python3-keyring` hoặc `sudo dnf install python3-keyring`) để tiện ích có thể duy trì trạng thái đăng nhập cho bạn; xem [Kết nối](#connecting). Nếu không thể sử dụng keyring, tiện ích sẽ thông báo và tiếp tục hoạt động mà không dùng nó – bạn sẽ chỉ được yêu cầu nhập mật khẩu mỗi lần.

Trên gói Gramps **Snap**, keyring hệ thống bị tính năng confinement chặn cho đến khi bạn kết nối giao diện một lần. Tiện ích sẽ hiển thị lệnh này khi phát hiện tình trạng đó:

```bash
snap connect gramps:password-manager-service
```

Trên nhiều cấu hình máy tính để bàn Gnome, một [lỗi trong python keyring](https://github.com/jaraco/keyring/issues/496) khiến bạn phải tạo tệp cấu hình `~/.config/python_keyring/keyringrc.cfg` với nội dung sau:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Sử dụng

Tiện ích có sẵn trong Gramps tại *Tools ▸ Family Tree Processing ▸ Gramps&nbsp;Web&nbsp;Sync*. Sau khi bạn xác nhận hộp thoại cảnh báo rằng lịch sử hoàn tác sẽ bị loại bỏ, cửa sổ đồng bộ hóa sẽ mở ra. Không có thay đổi nào được áp dụng cho cây cục bộ hoặc máy chủ cho đến khi bạn xác nhận rõ ràng.

Thanh ở phía trên cửa sổ cho biết tên cây gia phả mà bạn đang đồng bộ hóa, tài khoản và địa chỉ mà cây đó thuộc về, cũng như thời điểm đồng bộ hóa gần nhất. Ở phía dưới, phiên bản của tiện ích và Web API của máy chủ được hiển thị; thông tin này hữu ích khi báo cáo sự cố.

### Kết nối

Nếu trước đây bạn đã đồng bộ hóa cây gia phả này và duy trì trạng thái đăng nhập, tiện ích sẽ kết nối ngay khi mở và chuyển thẳng sang bước so sánh. Nếu không, tiện ích sẽ yêu cầu URL cơ sở của phiên bản Gramps Web của bạn (ví dụ: `https://mygrampsweb.com/`), tên người dùng và mật khẩu.

URL và tên người dùng được lưu dưới dạng văn bản thuần trong thư mục người dùng Gramps của bạn. Nếu bạn đánh dấu **Stay signed in**, tiện ích không lưu mật khẩu của bạn: tiện ích tạo một mã thông báo đồng bộ hóa cho máy tính này, có tên là "Gramps Web Sync on" theo sau là tên máy tính, rồi lưu mã đó trong trình quản lý mật khẩu hệ thống. Mã thông báo chỉ có thể đọc và thay đổi cây gia phả, không thể truy cập tài khoản của bạn. Bạn có thể xem và thu hồi mã này trong Gramps Web tại *Settings ▸ Access tokens ▸ Desktop sync*, chẳng hạn khi máy tính xách tay bị mất; sau đó tiện ích sẽ yêu cầu bạn nhập lại mật khẩu. Việc đăng nhập lại sẽ thay thế mã thông báo trước đó của máy tính này. Các máy chủ cũ hơn Gramps Web API 3.23 không có mã thông báo đồng bộ hóa, vì vậy mật khẩu sẽ được lưu thay thế. Việc bỏ chọn **Stay signed in** sẽ xóa thông tin được lưu cho máy chủ đó. Nếu bạn nhập địa chỉ bắt đầu bằng `http://` thay vì `https://`, tiện ích sẽ cảnh báo khi bạn nhập, vì mật khẩu của bạn sẽ được gửi dưới dạng văn bản rõ.

Mỗi máy chủ mà bạn đồng bộ hóa được lưu riêng, cùng với thông tin riêng về thời điểm máy chủ đó được đồng bộ hóa gần nhất, vì vậy bạn có thể chuyển đổi giữa hai máy chủ mà không ảnh hưởng đến máy chủ nào. Mỗi mục cũng ghi lại cây gia phả cục bộ mà nó được đồng bộ hóa lần cuối. Tiện ích chỉ tự động kết nối khi cây đó khớp với cây bạn đang mở; nếu không, tiện ích sẽ hiển thị thông tin kết nối và chờ bạn nhấn *Connect*.

Có hai thao tác khả dụng khi chưa có nội dung nào đang được ghi:

- **Change server…**, trên thanh phía trên, quay lại thông tin kết nối để bạn có thể trỏ cây này đến một máy chủ khác. Thao tác này ngắt quá trình so sánh đang diễn ra thay vì bắt bạn chờ quá trình đó hoàn tất.
- **Forget this server**, trong ngăn kết nối, xóa địa chỉ, tên người dùng và mã thông báo đồng bộ hóa hoặc mật khẩu đã lưu, cùng với thông tin về lần cuối cây này được đồng bộ hóa. Lần đồng bộ hóa tiếp theo sẽ so sánh lại hoàn toàn hai cây từ đầu. Mã thông báo đồng bộ hóa vẫn có hiệu lực trên máy chủ cho đến khi bạn thu hồi nó trong Gramps Web, tại *Settings ▸ Access tokens ▸ Desktop sync*.

### Xem xét các thay đổi

Tiện ích so sánh cơ sở dữ liệu cục bộ và từ xa, rồi hiển thị các thao tác mà tiện ích đề xuất thực hiện, được nhóm theo cơ sở dữ liệu mà chúng thay đổi:

```
▾ Will change on this computer (7 objects)
    ▾ Add 3 objects
        Person   John Smith        I0123
    ▾ Update 4 objects
        …
▾ Will change on the server (5 objects)
    …
```

Mỗi hàng đều nêu tên đối tượng, để bạn biết ai hoặc nội dung nào bị ảnh hưởng thay vì chỉ thấy ID Gramps. Nếu có nội dung sẽ bị xóa, một ghi chú phía trên danh sách sẽ cho biết số lượng đối tượng và phía sẽ bị ảnh hưởng.

Nhấn **Apply** để thực hiện những nội dung được mô tả trong danh sách.

Cửa sổ đồng bộ hóa không chặn các phần còn lại của Gramps, vì vậy bạn có thể tiếp tục làm việc trong khi danh sách vẫn mở. Nếu bạn chỉnh sửa một đối tượng bị ảnh hưởng trong lúc đó, tiện ích sẽ phát hiện khi bạn nhấn Apply, dừng lại mà không thay đổi gì, rồi yêu cầu bạn so sánh lại.

#### Chế độ đồng bộ hóa

Chế độ đồng bộ hóa được chọn phía trên danh sách thay đổi. Việc thay đổi chế độ sẽ xây dựng lại danh sách, vì chế độ quyết định mỗi điểm khác biệt sẽ trở thành gì.

- **Bidirectional synchronization** (mặc định) – các thay đổi từ cả hai phía được kết hợp. Những đối tượng được chỉnh sửa ở cả hai nơi sẽ được hợp nhất.
- **Reset the server to match this computer** – máy chủ được đưa về trạng thái khớp với máy tính này. Mọi nội dung chỉ được thay đổi trên máy chủ sẽ bị loại bỏ.
- **Reset this computer to match the server** – máy tính này được đưa về trạng thái khớp với máy chủ. Mọi nội dung chỉ được thay đổi tại đây sẽ bị loại bỏ.

Chế độ **merge** có trong các phiên bản trước 1.5 đã bị loại bỏ. Chế độ này chỉ khác đồng bộ hóa hai chiều ở việc khôi phục các đối tượng bị xóa ở một phía thay vì lan truyền thao tác xóa. Nếu bạn từng dựa vào chế độ này, hãy sử dụng đồng bộ hóa hai chiều và khôi phục từ bản sao lưu mọi nội dung bạn muốn giữ lại.

### Tệp phương tiện

Các tệp phương tiện được xử lý trong cùng một lần xác nhận, không phải ở một bước riêng. Nếu có tệp cần truyền, một hộp kiểm bên dưới danh sách sẽ đề nghị di chuyển chúng:

```
[x] Also transfer 12 media files (4 to download, 8 to upload)
```

Bỏ chọn hộp này để đồng bộ hóa các thay đổi đối tượng mà không tác động đến tệp.

Các tệp bị thiếu ở *cả hai* phía được liệt kê riêng, vì không thể làm gì với chúng:

```
2 media files are missing on both sides and cannot be transferred.
```

Việc đồng bộ hóa tệp phương tiện có hai hạn chế:

- Nếu một tệp cục bộ có checksum khác với checksum được lưu trong cơ sở dữ liệu Gramps (điều này có thể xảy ra, chẳng hạn với các tệp Word được chỉnh sửa sau khi thêm vào Gramps), thao tác tải lên sẽ thất bại với thông báo lỗi.
- Công cụ không xác minh tính toàn vẹn của tất cả các tệp cục bộ. Nếu một tệp tồn tại tại đường dẫn được lưu cho đối tượng phương tiện nhưng khác với tệp trên máy chủ, công cụ sẽ không phát hiện ra. Hãy sử dụng Media Verify Addon để tìm các tệp có checksum không chính xác.

### Nếu đồng bộ hóa thất bại

Nếu đồng bộ hóa thất bại giữa chừng – chẳng hạn do mất kết nối – tiện ích sẽ báo cáo những nội dung đã được áp dụng và cung cấp **Try again**. Thao tác này tiếp tục từ bước bị lỗi thay vì bắt đầu lại. Bản sao cây từ xa đã tải xuống vẫn được giữ lại, vì vậy thao tác thử lại không cần tải xuống và so sánh lại lần nữa.

Thông tin kỹ thuật về lỗi có sẵn phía sau bộ mở rộng *Details*, cùng với một nút để sao chép thông tin nhằm sử dụng trong báo cáo lỗi.

## Khắc phục sự cố

**Các thay đổi không mong muốn.** Nếu tiện ích đề xuất một số lượng đáng lo ngại các thao tác xóa, trước tiên hãy kiểm tra thanh phía trên: thanh này cho biết tên cây gia phả trên máy chủ mà bạn sắp ghi dữ liệu vào. Việc đồng bộ hóa một cây với máy chủ đang chứa một cây *khác* sẽ tạo ra chính triệu chứng này.

Nếu không, những khác biệt mà bạn không mong đợi có thể bắt nguồn từ sự không nhất quán trong một trong các cơ sở dữ liệu, hoặc do đồng hồ trên máy tính và máy chủ của bạn không đồng bộ. Hãy kiểm tra để bảo đảm cả hai đồng hồ đều được đặt chính xác (múi giờ không quan trọng, vì công cụ sử dụng dấu thời gian Unix) và chạy công cụ kiểm tra & sửa chữa trên cơ sở dữ liệu cục bộ. Trong trường hợp cuối cùng, hãy xuất cơ sở dữ liệu cục bộ sang Gramps XML rồi nhập lại vào một cơ sở dữ liệu mới, trống. Đây là thao tác không làm mất dữ liệu, nhưng bảo đảm mọi dữ liệu được lưu nhất quán.

**Lỗi tệp phương tiện.** Thao tác tải lên thất bại thường do checksum của tệp trên đĩa không khớp với checksum trong cơ sở dữ liệu Gramps cục bộ; điều này xảy ra với các tệp có thể chỉnh sửa như tài liệu văn phòng được chỉnh sửa bên ngoài Gramps. Hãy sử dụng Gramps Media Verify Addon để sửa các checksum.

**Lỗi quyền.** Hãy kiểm tra vai trò của tài khoản người dùng Gramps Web: chỉ editor, owner và administrator mới có thể áp dụng thay đổi vào cơ sở dữ liệu từ xa.

### Yêu cầu trợ giúp

Nếu không nội dung nào ở trên giúp ích, hãy hỏi cộng đồng bằng cách đăng bài trong [chuyên mục Gramps Web của diễn đàn Gramps](https://gramps.discourse.group/c/gramps-web/28). Vui lòng cung cấp:

- phiên bản của tiện ích Gramps Web Sync, hiển thị ở cuối cửa sổ đồng bộ hóa bên cạnh phiên bản Web API của máy chủ (và vui lòng sử dụng phiên bản mới nhất đã phát hành)
- phiên bản Gramps Desktop mà bạn đang sử dụng
- thông tin phiên bản của Gramps Web, được tìm thấy trong *Settings ▸ Version info*
- mọi thông tin chi tiết về cài đặt Gramps Web của bạn (tự lưu trữ, Grampshub, ...)
- kết quả nhật ký máy chủ Gramps Web của bạn, nếu bạn có quyền truy cập (khi sử dụng Docker: `docker compose logs --tail 100 grampsweb` và `docker compose logs --tail 100 grampsweb-celery`)

Nếu được yêu cầu cung cấp nhật ký gỡ lỗi, hãy khởi động Gramps [từ dòng lệnh](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) với tính năng ghi nhật ký gỡ lỗi được bật và tái hiện sự cố:

```bash
gramps --debug grampswebsync
```

## Bối cảnh: cách tiện ích hoạt động

Tiện ích này được thiết kế để giữ cho cơ sở dữ liệu Gramps cục bộ đồng bộ với cơ sở dữ liệu Gramps Web từ xa, cho phép thực hiện các thay đổi cục bộ và từ xa (chỉnh sửa cộng tác).

Tiện ích **không phù hợp**

- để đồng bộ hóa với một cơ sở dữ liệu không phải là bản phát sinh trực tiếp (bắt đầu từ bản sao cơ sở dữ liệu hoặc thao tác xuất/nhập Gramps XML) của cơ sở dữ liệu cục bộ,
- để hợp nhất hai cơ sở dữ liệu có số lượng lớn thay đổi ở cả hai phía và cần xử lý thủ công để hợp nhất. Hãy sử dụng [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) tuyệt vời cho mục đích này.

Các nguyên tắc hoạt động rất đơn giản:

- Tiện ích so sánh cơ sở dữ liệu cục bộ và từ xa.
- Nếu có bất kỳ khác biệt nào, tiện ích kiểm tra dấu thời gian của đối tượng giống hệt mới nhất; hãy gọi dấu thời gian đó là **t**.
- Nếu một đối tượng được thay đổi gần đây hơn **t** tồn tại trong một cơ sở dữ liệu nhưng không tồn tại trong cơ sở dữ liệu kia, đối tượng đó được đồng bộ hóa sang cả hai (giả định là đối tượng mới).
- Nếu một đối tượng được thay đổi lần cuối trước **t** không còn tồn tại trong một cơ sở dữ liệu, đối tượng đó sẽ bị xóa ở cả hai (giả định là đối tượng đã bị xóa).
- Nếu một đối tượng khác nhau nhưng chỉ được thay đổi sau **t** trong một cơ sở dữ liệu, đối tượng đó sẽ được đồng bộ hóa sang cơ sở dữ liệu kia (giả định là đối tượng đã được sửa đổi).
- Nếu một đối tượng khác nhau nhưng được thay đổi sau **t** trong cả hai cơ sở dữ liệu, hai đối tượng sẽ được hợp nhất (giả định là sửa đổi xung đột).

Thời điểm của lần đồng bộ hóa thành công gần nhất cũng được ghi lại riêng cho từng máy chủ và được sử dụng làm **t** khi thời điểm đó mới hơn đối tượng giống hệt mới nhất.

Thuật toán này đơn giản và mạnh mẽ vì không yêu cầu theo dõi lịch sử đồng bộ hóa. Tuy nhiên, thuật toán hoạt động tốt nhất khi bạn *đồng bộ hóa thường xuyên*.
