---
title: Nhập dữ liệu
description: Cách nhập cây gia phả vào Gramps Web từ GEDCOM, Gramps XML hoặc các chương trình gia phả khác, và cách giải quyết các vấn đề thường gặp khi nhập.
---

Bạn có thể đưa một cây gia phả hiện có vào Gramps Web bằng cách tải lên tệp được xuất từ một chương trình gia phả khác, một dịch vụ trực tuyến hoặc Gramps Desktop.

Trang nhập dữ liệu có sẵn cho chủ sở hữu cây và quản trị viên. Mở trang này bằng **Nhập cây gia phả** trong phần **Dữ liệu** của [Cài đặt quản trị](../settings/) (biểu tượng người dùng trên thanh ứng dụng trên cùng ▸ Quản trị). Khi cây vẫn còn trống, nút **Nhập cây gia phả** trên thẻ "Bắt đầu" ở trang chủ, trong cây gia phả và trong các danh sách cũng dẫn đến trang này.

## Sử dụng tệp nào

| Nguồn | Xuất cây của bạn dưới dạng | Phần mở rộng tệp |
|---|---|---|
| Một chương trình gia phả hoặc dịch vụ trực tuyến khác | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Bảng tính | Gramps CSV | `.csv` |
| Sổ địa chỉ | vCard | `.vcf` |

GEDCOM là định dạng trao đổi phổ biến mà hầu hết các chương trình gia phả và dịch vụ trực tuyến đều có thể xuất. Hãy tìm tùy chọn "Xuất" hoặc "Tải xuống" trong chương trình hoặc trên trang web của bạn, rồi chọn GEDCOM nếu có nhiều định dạng để lựa chọn. Trang Gramps Wiki [Nhập từ một chương trình gia phả khác](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) có ghi chú về các chương trình cụ thể.

Nếu bạn sử dụng Gramps Desktop, hãy chọn Gramps XML (`.gramps`) thay vì GEDCOM. Định dạng này chứa toàn bộ dữ liệu Gramps mà không bị mất dữ liệu, đồng thời cây trực tuyến và ngoại tuyến của bạn giữ nguyên các mã định danh, nhờ đó chúng có thể được [đồng bộ hóa](../sync/). Xem phần [Nhập từ Gramps Desktop](#coming-from-gramps-desktop) bên dưới.

## Nhập tệp cây gia phả

1. Mở trang Nhập như mô tả ở trên.
2. Trong phần "Nhập cây gia phả", chọn tệp của bạn và nhấp vào **Nhập**. Tiến trình tải lên sẽ được hiển thị.
3. Tệp được đọc trước, sau đó hộp thoại "Xác nhận nhập" hiển thị số lượng đối tượng mà tệp chứa (người, gia đình, sự kiện, địa điểm, v.v.) và [báo cáo](#the-import-report) của trình nhập nếu có. Chưa có dữ liệu nào được thêm vào cây của bạn. Hãy kiểm tra xem các số lượng có hợp lý không, sau đó nhấp vào **Nhập** để tiếp tục hoặc **Hủy** để hủy bỏ mà không thay đổi gì. Nếu cây của bạn đã chứa người, hộp thoại sẽ cảnh báo rằng việc nhập lại cùng dữ liệu sẽ tạo ra các bản sao.
4. Quá trình nhập chạy ở chế độ nền và chỉ báo tiến trình được hiển thị. Sau khi dữ liệu được nhập, chỉ mục tìm kiếm sẽ được cập nhật; việc này có thể mất một lúc đối với cây lớn. Nếu quá trình nhập thất bại, lý do sẽ được hiển thị.
5. Nếu cây chưa có người gốc, bạn sẽ được yêu cầu chọn một người.

Khi quá trình nhập hoàn tất, hãy kiểm tra kết quả: so sánh số lượng người trong bảng **Thống kê** trên trang chủ với số lượng trong chương trình cũ của bạn, rồi mở một gia đình mà bạn biết rõ để kiểm tra xem cha mẹ, con cái, ngày tháng và địa điểm đã được chuyển sang như mong đợi hay chưa. Nếu tệp tham chiếu đến ảnh hoặc các tệp phương tiện khác, hãy thêm chúng tiếp theo, trong mục [Nhập tệp phương tiện](../import-media/) trên cùng trang.

:::caution
Việc nhập thông thường chỉ mang tính bổ sung: luôn tạo các đối tượng mới và không bao giờ cập nhật hoặc xóa các đối tượng hiện có, kể cả những đối tượng đã tồn tại trong cây của bạn với cùng Gramps ID hoặc mã handle. Việc nhập cùng một tệp hai lần – hoặc nhập một tệp có dữ liệu trùng lặp với dữ liệu đã có trong cây – sẽ tạo bản sao của mọi đối tượng tương ứng thay vì hợp nhất hoặc bỏ qua chúng.

Nếu bạn cần đưa các thay đổi được thực hiện ở nơi khác vào một cây đã được nhập, hãy sử dụng [Khôi phục từ bản sao lưu](../backups/#restore-from-backup) thay thế. Tùy chọn này thay thế cây để khớp với tệp đã tải lên thay vì thêm dữ liệu vào cây. Tính năng này yêu cầu tệp Gramps XML hoặc bản sao lưu Gramps Web.
:::

## Báo cáo nhập

Các trình nhập báo cáo những nội dung mà chúng không thể nhập hoàn chỉnh, chẳng hạn như các dòng GEDCOM mà chúng không hiểu, tham chiếu đến các bản ghi bị thiếu trong tệp hoặc định dạng tệp đã lỗi thời. Báo cáo được hiển thị trong mục **Báo cáo**, cả trong hộp thoại xác nhận và sau khi nhập. Hãy đọc báo cáo trước khi xác nhận: báo cáo thường giải thích các vấn đề mà nếu không bạn chỉ nhận thấy sau này trong cây.

Không phải mọi thông báo đều là vấn đề – nhiều tệp GEDCOM chứa dữ liệu riêng của chương trình, được báo cáo nhưng vẫn được giữ lại; xem [Dữ liệu riêng của chương trình](#program-specific-data). Sử dụng các nút bên cạnh báo cáo để sao chép hoặc tải báo cáo xuống dưới dạng tệp văn bản, chẳng hạn để yêu cầu trợ giúp trên [diễn đàn](../../help/help/).

## Hạn mức sử dụng

Quản trị viên máy chủ có thể đặt giới hạn cho cây của bạn (xem [Cấu hình máy chủ](../../install_setup/configuration/)). Phần đầu của mục **Dữ liệu** hiển thị mức sử dụng hiện tại so với các giới hạn này:

- **Người** – số lượng đối tượng người trong cây so với số tối đa được cấu hình (∞ nếu không giới hạn)
- **Dung lượng phương tiện** – tổng kích thước của các tệp phương tiện đã tải lên so với hạn mức lưu trữ được cấu hình (∞ nếu không giới hạn)

Toàn bộ quá trình nhập sẽ bị từ chối nếu làm vượt quá giới hạn số lượng người.

## Tệp GEDCOM

Cả tệp GEDCOM 5.5.1 và GEDCOM 7 đều có thể được nhập. Có một số điều bạn cần lưu ý.

### Mã hóa ký tự

Tệp GEDCOM 5.5.1 khai báo mã hóa ký tự trong phần đầu tệp. Các mã hóa UTF-8, UTF-16, ANSEL và Windows (ANSI) được hỗ trợ. Nếu tên có dấu hoặc các ký tự đặc biệt khác bị hiển thị sai sau khi nhập (ví dụ `MÃ¼ller` thay vì `Müller`), có thể tệp đã được xuất bằng một mã hóa khác với mã hóa được khai báo. Hãy xuất lại tệp từ chương trình cũ của bạn, chọn UTF-8 nếu có tùy chọn, rồi [bắt đầu lại](#starting-over).

Tệp GEDCOM 7 luôn phải được mã hóa bằng UTF-8; các tệp khác sẽ bị từ chối với lỗi "Tệp GEDCOM không hợp lệ".

### Dữ liệu riêng của chương trình

Nhiều chương trình thêm các phần mở rộng riêng vào GEDCOM mà các chương trình khác không hiểu. Gramps không âm thầm loại bỏ dữ liệu này: các dòng mà Gramps không thể diễn giải sẽ được tập hợp trong một ghi chú thuộc loại "Nhập GEDCOM", đính kèm với người, gia đình hoặc đối tượng khác mà chúng thuộc về. Hãy xem lại các ghi chú này để kiểm tra xem có thông tin quan trọng nào không được chuyển sang hay không.

### Tệp phương tiện

Tệp GEDCOM chứa các tham chiếu đến tệp phương tiện (chẳng hạn như ảnh hoặc tài liệu được quét), nhưng không chứa chính các tệp đó. Sau khi nhập, các đối tượng phương tiện tồn tại trong cây của bạn, nhưng tệp của chúng bị thiếu; điều này được hiển thị trong [Trạng thái tệp phương tiện](../import-media/#media-file-status). Để thêm các tệp, xem [Nhập tệp phương tiện](../import-media/).

## Nhập từ Gramps Desktop

Nếu bạn đang sử dụng Gramps Desktop, có hai bước để chuẩn bị cơ sở dữ liệu, nhằm đảm bảo mọi thứ hoạt động trơn tru sau đó.

1. Kiểm tra và sửa chữa cơ sở dữ liệu
    - Tùy chọn: tạo bản sao lưu cơ sở dữ liệu bằng cách xuất sang Gramps XML
    - Chạy [Công cụ kiểm tra và sửa chữa cơ sở dữ liệu](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database). Công cụ này sửa một số điểm không nhất quán nội bộ có thể gây ra vấn đề trong Gramps Web.
2. Chuyển đổi đường dẫn phương tiện thành tương đối
    - Sử dụng Gramps Media Manager để [chuyển đổi tất cả đường dẫn phương tiện từ tuyệt đối sang tương đối](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Lưu ý rằng ngay cả với đường dẫn tương đối, mọi tệp phương tiện nằm ngoài thư mục phương tiện Gramps của bạn sẽ không hoạt động đúng khi được đồng bộ hóa với Gramps Web.

Sau đó, hãy xuất cây của bạn sang Gramps XML (`.gramps`), nhập tệp như mô tả ở trên và [tải lên các tệp phương tiện](../import-media/). Để tiếp tục làm việc trên cùng một cây trên máy tính và trên web, hãy sử dụng [tiện ích bổ sung Gramps Web Sync](../sync/).

### Tại sao không hỗ trợ gói Gramps XML?

Mặc dù Gramps XML (`.gramps`) là định dạng được ưu tiên để nhập dữ liệu, Gramps XML *package* (`.gpkg`) không được Gramps Web hỗ trợ. Nguyên nhân là các quy trình nhập và xuất tệp phương tiện không phù hợp để sử dụng trên máy chủ web.

## Các vấn đề thường gặp

**"Định dạng không được hỗ trợ".** Chỉ các phần mở rộng tệp được liệt kê [ở trên](#which-file-to-use) mới có thể được nhập. Nếu chương trình hoặc dịch vụ trực tuyến của bạn cung cấp một kho lưu trữ ZIP, hãy giải nén kho lưu trữ đó và tải lên tệp `.ged` bên trong.

**Mọi thứ xuất hiện hai lần.** Cùng một tệp đã được nhập hai lần. Vì các lần nhập không bao giờ hợp nhất dữ liệu, hãy [bắt đầu lại](#starting-over).

**Các ký tự đặc biệt bị hiển thị sai.** Xem [Mã hóa ký tự](#character-encoding).

**Ảnh bị thiếu.** Xem [Nhập tệp phương tiện](../import-media/).

### Bắt đầu lại

Nếu quá trình nhập gặp lỗi hoặc bạn muốn sửa điều gì đó trong chương trình cũ rồi nhập lại, trước tiên hãy làm trống cây bằng cách sử dụng [Xóa tất cả đối tượng](#delete-all-objects), sau đó nhập tệp đã sửa. Lưu ý rằng thao tác này cũng xóa mọi thay đổi bạn đã thực hiện trong Gramps Web kể từ sau lần nhập.

### Xóa tất cả đối tượng

:::danger
Việc xóa đối tượng là **không thể hoàn tác**. Hãy tạo [bản sao lưu](../backups/) trước khi tiếp tục.
:::

Bạn có thể tìm thấy **Xóa tất cả đối tượng** trong phần **Khu vực nguy hiểm** của [Cài đặt quản trị](../settings/). Nhấp vào **Xóa** sẽ mở một hộp thoại, trong đó bạn có thể chọn xóa:

- **Tất cả đối tượng** – xóa hoàn toàn cây
- **Các loại đối tượng cụ thể** – ví dụ: chỉ các sự kiện hoặc chỉ các đối tượng phương tiện

Bạn sẽ được yêu cầu xác thực lại (đăng nhập lại) để xác nhận thao tác. Quá trình xóa chạy dưới dạng tác vụ nền và chỉ báo tiến trình được hiển thị.

:::caution
Việc chỉ xóa một tập hợp con các loại đối tượng (thay vì xóa tất cả đối tượng cùng lúc) có thể mất rất nhiều thời gian đối với các cây lớn, vì máy chủ phải kiểm tra và cập nhật tất cả mối quan hệ giữa các đối tượng.
:::
