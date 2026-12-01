---
title: Đồng bộ hóa Gramps Web và Gramps Desktop
---

*Gramps Web Sync* là một tiện ích bổ sung cho Gramps, dùng để đồng bộ cơ sở dữ liệu Gramps trên máy tính của bạn với Gramps Web, bao gồm cả các tệp phương tiện. Các thay đổi được thực hiện ở một trong hai bên sẽ được chuyển sang bên còn lại, vì vậy bạn có thể làm việc cục bộ và trên web với cùng một cây gia phả.

Giống như mọi công cụ đồng bộ hóa, đây không phải là bản sao lưu: nếu bạn xóa nội dung ở một bên, nội dung đó cũng sẽ bị xóa ở bên kia. Hãy thường xuyên sao lưu cây gia phả của bạn ở định dạng Gramps XML.

## Cài đặt

Tiện ích bổ sung yêu cầu Gramps 6.0 chạy trên Python 3.10 hoặc mới hơn. Tiện ích có sẵn trong Gramps Desktop và có thể được cài đặt [theo cách thông thường](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Tài liệu này mô tả phiên bản mới nhất của tiện ích; hãy dùng trình quản lý tiện ích bổ sung của Gramps để cập nhật nếu cần.

Máy tính và máy chủ của bạn phải chạy cùng một phiên bản Gramps. Phiên bản có dạng `MAJOR.MINOR.PATCH`, trong đó `MAJOR` và `MINOR` phải khớp nhau. Xem [Nhận trợ giúp](../../help/help/) để biết cách kiểm tra phiên bản Gramps mà máy chủ của bạn đang chạy.

### Yêu cầu máy chủ

Tiện ích kiểm tra hai yếu tố về máy chủ ngay khi kết nối, trước khi tải xuống bất kỳ nội dung nào, và dừng kèm thông báo nếu một trong hai yếu tố không được đáp ứng:

- **Phiên bản Gramps Web API 3.x.** Phiên bản tiện ích này dành cho Gramps 6.0 và hoạt động với Gramps Web API 3. Máy chủ cũ hơn cần được cập nhật; máy chủ đang chạy *phiên bản chính mới hơn* của API cần phiên bản Gramps mới hơn, không phải tiện ích bổ sung mới hơn, vì mỗi dòng phát hành Gramps tương ứng với một phiên bản API. Bạn có thể tìm phiên bản máy chủ trong *Settings ▸ Version info* của Gramps Web.
- **Hàng đợi tác vụ nền.** Các thay đổi được áp dụng trên máy chủ dưới dạng tác vụ nền. Nếu không có hàng đợi tác vụ, thao tác này sẽ chạy đồng bộ và hết thời gian chờ trên mọi cây gia phả thực tế.

Để áp dụng các thay đổi vào cơ sở dữ liệu từ xa, bạn cần một tài khoản có vai trò editor, owner hoặc administrator.

### Duy trì trạng thái đăng nhập (tùy chọn)

Cài đặt `keyring` (ví dụ: `sudo apt install python3-keyring` hoặc `sudo dnf install python3-keyring`) để tiện ích có thể duy trì trạng thái đăng nhập của bạn; xem [Kết nối](#connecting). Nếu không thể sử dụng keyring, tiện ích sẽ thông báo và tiếp tục hoạt động mà không có nó – bạn sẽ được yêu cầu nhập mật khẩu mỗi lần.

Trong gói Gramps **Snap**, keyring hệ thống bị chặn do cơ chế cô lập cho đến khi bạn kết nối giao diện một lần. Tiện ích sẽ hiển thị lệnh này khi phát hiện tình huống đó:

```bash
snap connect gramps:password-manager-service
```

Trên nhiều cấu hình máy tính để bàn Gnome, một [lỗi trong python keyring](https://github.com/jaraco/keyring/issues/496) khiến bạn phải tạo tệp cấu hình `~/.config/python_keyring/keyringrc.cfg` với nội dung sau:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Sử dụng

Tiện ích có sẵn trong Gramps tại *Tools ▸ Family Tree Processing ▸ Gramps&nbsp;Web&nbsp;Sync*. Sau khi xác nhận hộp thoại cảnh báo rằng lịch sử hoàn tác sẽ bị loại bỏ, cửa sổ đồng bộ hóa sẽ mở. Không có thay đổi nào được áp dụng cho cây cục bộ hoặc máy chủ cho đến khi bạn xác nhận rõ ràng.

Thanh thông tin ở đầu cửa sổ cho biết tên cây gia phả mà bạn đang đồng bộ hóa, tài khoản và địa chỉ liên kết với cây, cũng như thời điểm đồng bộ hóa gần nhất. Ở cuối cửa sổ hiển thị phiên bản của tiện ích và Web API của máy chủ, rất hữu ích khi báo cáo sự cố.

### Kết nối

Nếu trước đây bạn đã đồng bộ hóa cây gia phả này và duy trì trạng thái đăng nhập, tiện ích sẽ kết nối ngay khi mở và chuyển thẳng đến bước so sánh. Nếu không, tiện ích sẽ yêu cầu URL cơ sở của phiên bản Gramps Web (ví dụ: `https://mygrampsweb.com/`), tên người dùng và mật khẩu của bạn.

URL và tên người dùng được lưu ở dạng văn bản thuần túy trong thư mục người dùng Gramps của bạn. Nếu bạn chọn **Stay signed in**, tiện ích không lưu mật khẩu: tiện ích tạo một mã thông báo đồng bộ hóa cho máy tính này, có tên là "Gramps Web Sync on" kèm theo tên máy tính, rồi lưu mã đó trong trình quản lý mật khẩu hệ thống. Mã thông báo chỉ có thể đọc và thay đổi cây gia phả, không thể truy cập tài khoản của bạn. Bạn có thể xem và thu hồi mã trong Gramps Web tại *Settings ▸ Access tokens ▸ Desktop sync*, chẳng hạn khi bị mất máy tính xách tay; sau đó tiện ích sẽ yêu cầu lại mật khẩu. Đăng nhập lại sẽ thay thế mã thông báo trước đó của máy tính này. Các máy chủ cũ hơn Gramps Web API 3.23 không có mã thông báo đồng bộ hóa, vì vậy mật khẩu sẽ được lưu thay thế. Bỏ chọn **Stay signed in** sẽ xóa thông tin được lưu cho máy chủ đó. Nếu bạn nhập địa chỉ bắt đầu bằng `http://` thay vì `https://`, tiện ích sẽ cảnh báo khi bạn nhập, vì mật khẩu sẽ được gửi dưới dạng văn bản thuần túy.

Mỗi máy chủ mà bạn đồng bộ hóa được lưu riêng, cùng với thông tin riêng về thời điểm đồng bộ hóa gần nhất, vì vậy bạn có thể luân phiên giữa hai máy chủ mà không ảnh hưởng đến máy chủ nào. Mỗi mục cũng ghi lại cây gia phả cục bộ mà nó được đồng bộ hóa lần cuối. Tiện ích chỉ tự động kết nối khi cây đó khớp với cây bạn đang mở; nếu không, tiện ích sẽ hiển thị thông tin kết nối và chờ bạn nhấn *Connect*.

Có hai thao tác khả dụng khi không có dữ liệu nào đang được ghi:

- **Change server…**, trên thanh thông tin phía trên, quay lại phần thông tin kết nối để bạn có thể trỏ cây này đến một máy chủ khác. Thao tác này ngắt quá trình so sánh đang diễn ra thay vì bắt bạn chờ hoàn tất.
- **Forget this server**, trên ngăn kết nối, xóa địa chỉ, tên người dùng và mã thông báo đồng bộ hóa hoặc mật khẩu đã lưu, cùng với thông tin về thời điểm cây này được đồng bộ hóa lần cuối. Lần đồng bộ hóa tiếp theo sẽ so sánh lại toàn bộ hai cây từ đầu. Mã thông báo đồng bộ hóa vẫn hợp lệ trên máy chủ cho đến khi bạn thu hồi mã trong Gramps Web, tại *Settings ▸ Access tokens ▸ Desktop sync*.

### Xem xét các thay đổi

Tiện ích so sánh cơ sở dữ liệu cục bộ và từ xa, rồi hiển thị các thao tác dự kiến thực hiện, được nhóm theo cơ sở dữ liệu mà chúng thay đổi:

```
▾ Sẽ thay đổi trên máy tính này (7 đối tượng)
    ▾ Thêm 3 đối tượng
        Person   John Smith        I0123
    ▾ Cập nhật 4 đối tượng
        …
▾ Sẽ thay đổi trên máy chủ (5 đối tượng)
    …
```

Mỗi hàng nêu tên đối tượng, để bạn biết ai hoặc nội dung nào bị ảnh hưởng thay vì chỉ thấy ID Gramps. Nếu có nội dung sắp bị xóa, một ghi chú phía trên danh sách sẽ cho biết số lượng đối tượng và phía bị ảnh hưởng.

Nhấn **Apply** để thực hiện các thao tác được mô tả trong danh sách.

Cửa sổ đồng bộ hóa không chặn phần còn lại của Gramps, vì vậy bạn có thể tiếp tục làm việc trong khi danh sách đang mở. Nếu bạn chỉnh sửa một đối tượng bị ảnh hưởng trong thời gian đó, tiện ích sẽ phát hiện khi bạn nhấn Apply, dừng mà không thay đổi gì, rồi yêu cầu bạn so sánh lại.

#### Chế độ đồng bộ hóa

Chế độ đồng bộ hóa được chọn phía trên danh sách thay đổi. Việc thay đổi chế độ sẽ tạo lại danh sách, vì chế độ quyết định mỗi khác biệt sẽ được xử lý như thế nào.

- **Bidirectional synchronization** (mặc định) – các thay đổi từ cả hai bên được kết hợp. Các đối tượng được chỉnh sửa ở cả hai nơi sẽ được hợp nhất.
- **Reset the server to match this computer** – máy chủ được đưa về trạng thái khớp với máy tính này. Mọi nội dung chỉ được thay đổi trên máy chủ sẽ bị loại bỏ.
- **Reset this computer to match the server** – máy tính này được đưa về trạng thái khớp với máy chủ. Mọi nội dung chỉ được thay đổi ở đây sẽ bị loại bỏ.

Chế độ **merge** có trong các phiên bản trước 1.5 đã bị loại bỏ. Chế độ này chỉ khác đồng bộ hóa hai chiều ở chỗ khôi phục các đối tượng bị xóa ở một bên thay vì truyền thao tác xóa sang bên kia. Nếu bạn từng phụ thuộc vào chế độ này, hãy sử dụng đồng bộ hóa hai chiều và khôi phục từ bản sao lưu mọi nội dung bạn muốn giữ lại.

### Tệp phương tiện

Các tệp phương tiện được xử lý trong cùng một lần xác nhận, không phải như một bước riêng. Nếu cần truyền tệp, một hộp kiểm bên dưới danh sách sẽ đề nghị di chuyển chúng:

```
[x] Cũng truyền 12 tệp phương tiện (4 tệp tải xuống, 8 tệp tải lên)
```

Bỏ chọn để đồng bộ hóa các thay đổi đối tượng mà không tác động đến tệp.

Các tệp bị thiếu ở *cả hai* bên được liệt kê riêng, vì không thể thực hiện thao tác nào với chúng:

```
2 tệp phương tiện bị thiếu ở cả hai bên và không thể truyền.
```

Đồng bộ hóa tệp phương tiện có hai hạn chế:

- Nếu tệp cục bộ có checksum khác với checksum được lưu trong cơ sở dữ liệu Gramps (điều này có thể xảy ra, chẳng hạn với các tệp Word được chỉnh sửa sau khi thêm vào Gramps), quá trình tải lên sẽ thất bại kèm thông báo lỗi.
- Công cụ không xác minh tính toàn vẹn của tất cả tệp cục bộ. Nếu một tệp tồn tại tại đường dẫn được lưu cho đối tượng phương tiện nhưng khác với tệp trên máy chủ, công cụ sẽ không phát hiện. Hãy sử dụng Media Verify Addon để tìm các tệp có checksum không chính xác.

### Nếu đồng bộ hóa thất bại

Nếu đồng bộ hóa thất bại giữa chừng – chẳng hạn do mất kết nối – tiện ích báo cáo những gì đã áp dụng và cung cấp **Try again**, thao tác này tiếp tục từ bước thất bại thay vì bắt đầu lại. Bản sao cây từ xa đã tải xuống được giữ lại, vì vậy việc thử lại không tải xuống và so sánh lại cây lần thứ hai.

Thông tin kỹ thuật về lỗi có sẵn phía sau bộ mở rộng *Details*, cùng với một nút để sao chép thông tin nhằm báo cáo lỗi.

## Khắc phục sự cố

**Các thay đổi bất ngờ.** Nếu tiện ích đề xuất xóa một số lượng đáng báo động, trước tiên hãy kiểm tra thanh thông tin phía trên: thanh này nêu tên cây gia phả trên máy chủ mà bạn sắp ghi dữ liệu vào. Việc đồng bộ hóa một cây với máy chủ đang chứa một cây *khác* sẽ gây ra chính triệu chứng này.

Nếu không, những khác biệt bạn không mong đợi có thể xuất phát từ sự không nhất quán trong một trong các cơ sở dữ liệu hoặc từ việc đồng hồ trên máy tính và máy chủ không đồng bộ. Hãy kiểm tra để bảo đảm cả hai đồng hồ được đặt chính xác (múi giờ không quan trọng, vì công cụ sử dụng dấu thời gian Unix) và chạy công cụ kiểm tra & sửa chữa trên cơ sở dữ liệu cục bộ. Trong trường hợp cuối cùng, hãy xuất cơ sở dữ liệu cục bộ sang Gramps XML rồi nhập vào một cơ sở dữ liệu mới, trống. Đây là thao tác không làm mất dữ liệu nhưng bảo đảm mọi dữ liệu được lưu nhất quán.

**Lỗi tệp phương tiện.** Tải lên thất bại thường do checksum của tệp trên đĩa không khớp với checksum trong cơ sở dữ liệu Gramps cục bộ, điều thường xảy ra với các tệp có thể chỉnh sửa như tài liệu văn phòng được chỉnh sửa bên ngoài Gramps. Hãy sử dụng Gramps Media Verify Addon để sửa checksum.

**Lỗi quyền.** Kiểm tra vai trò của tài khoản người dùng Gramps Web: chỉ editor, owner và administrator mới có thể áp dụng thay đổi vào cơ sở dữ liệu từ xa.

### Yêu cầu trợ giúp

Nếu không cách nào ở trên giúp được bạn, hãy hỏi cộng đồng bằng cách đăng bài trong [danh mục Gramps Web của diễn đàn Gramps](https://gramps.discourse.group/c/gramps-web/28). Vui lòng cung cấp:

- phiên bản tiện ích Gramps Web Sync, hiển thị ở cuối cửa sổ đồng bộ hóa cạnh phiên bản Web API của máy chủ (và vui lòng sử dụng phiên bản phát hành mới nhất)
- phiên bản Gramps desktop bạn đang sử dụng
- thông tin phiên bản của Gramps Web, tìm thấy tại *Settings ▸ Version info*
- mọi thông tin chi tiết về cài đặt Gramps Web của bạn (tự lưu trữ, Grampshub, ...)
- đầu ra nhật ký máy chủ Gramps Web, nếu bạn có quyền truy cập (khi sử dụng Docker: `docker compose logs --tail 100 grampsweb` và `docker compose logs --tail 100 grampsweb-celery`)

Nếu được yêu cầu cung cấp nhật ký gỡ lỗi, hãy khởi động Gramps [từ dòng lệnh](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) với tính năng ghi nhật ký gỡ lỗi được bật và tái hiện sự cố:

```bash
gramps --debug grampswebsync
```

## Bối cảnh: cách tiện ích hoạt động

Tiện ích được thiết kế để giữ cho cơ sở dữ liệu Gramps cục bộ đồng bộ với cơ sở dữ liệu Gramps Web từ xa, cho phép cả các thay đổi cục bộ và từ xa (chỉnh sửa cộng tác).

Tiện ích **không phù hợp**

- để đồng bộ với một cơ sở dữ liệu không phải là bản phái sinh trực tiếp (bắt đầu từ bản sao cơ sở dữ liệu hoặc thao tác xuất/nhập Gramps XML) của cơ sở dữ liệu cục bộ;
- để hợp nhất hai cơ sở dữ liệu có số lượng lớn thay đổi ở cả hai bên và cần xử lý thủ công khi hợp nhất. Hãy sử dụng [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) hữu ích cho mục đích này.

Các nguyên tắc hoạt động rất đơn giản:

- Công cụ so sánh cơ sở dữ liệu cục bộ và từ xa.
- Nếu có bất kỳ khác biệt nào, công cụ kiểm tra dấu thời gian của đối tượng giống hệt mới nhất; gọi dấu thời gian đó là **t**.
- Nếu một đối tượng được thay đổi gần đây hơn **t** tồn tại trong một cơ sở dữ liệu nhưng không tồn tại trong cơ sở dữ liệu còn lại, đối tượng đó được đồng bộ hóa sang cả hai (giả định là đối tượng mới).
- Nếu một đối tượng được thay đổi lần cuối trước **t** không có trong một cơ sở dữ liệu, đối tượng đó bị xóa ở cả hai (giả định là đối tượng đã bị xóa).
- Nếu một đối tượng khác biệt nhưng chỉ được thay đổi sau **t** trong một cơ sở dữ liệu, đối tượng đó được đồng bộ sang cơ sở dữ liệu còn lại (giả định là đối tượng đã sửa đổi).
- Nếu một đối tượng khác biệt và được thay đổi sau **t** trong cả hai cơ sở dữ liệu, hai đối tượng được hợp nhất (giả định là thay đổi xung đột).

Thời điểm của lần đồng bộ hóa thành công gần nhất cũng được ghi lại riêng cho từng máy chủ và được sử dụng làm **t** khi nó mới hơn đối tượng giống hệt mới nhất.

Thuật toán này đơn giản và mạnh mẽ vì không yêu cầu theo dõi lịch sử đồng bộ hóa. Tuy nhiên, thuật toán hoạt động tốt nhất khi bạn *thường xuyên đồng bộ hóa*.
