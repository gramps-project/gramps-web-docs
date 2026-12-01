---
title: Nhập tệp phương tiện
description: Cách tải các tệp phương tiện của một cây gia phả đã nhập lên Gramps Web dưới dạng tệp ZIP và cách các tệp được khớp với các đối tượng phương tiện.
---

Nếu bạn đã [nhập một cây gia phả](../import/) và cần tải lên các tệp phương tiện tương ứng, hãy sử dụng **Nhập tệp phương tiện** trên [trang Nhập](../import/), bên dưới phần nhập cây gia phả. Tính năng này yêu cầu một tệp ZIP chứa các tệp phương tiện còn thiếu. Chỉ có thể tải lên sau khi cây đã có các đối tượng phương tiện, vì các tệp được khớp với các đối tượng phương tiện hiện có – tệp cây gia phả chỉ tham chiếu đến các tệp phương tiện, vì vậy bạn cần nhập tệp cây trước.

Các tệp được khớp với các đối tượng phương tiện trong cây của bạn theo một trong hai cách:

- **Theo checksum.** Đối với các đối tượng phương tiện có checksum – như trường hợp các cây được nhập từ Gramps Desktop – tệp có checksum khớp sẽ được sử dụng, bất kể tên tệp hoặc cấu trúc thư mục trong tệp ZIP. Cách này chỉ hoạt động nếu các checksum trong cơ sở dữ liệu Gramps chính xác; việc chạy công cụ kiểm tra và sửa chữa sẽ đảm bảo điều đó.
- **Theo đường dẫn hoặc tên tệp.** Các đối tượng phương tiện không có checksum – như thường xảy ra sau khi nhập GEDCOM – được khớp theo đường dẫn tương đối được lưu trong đối tượng phương tiện. Nếu không có tệp nào trong ZIP có đường dẫn đó, chúng sẽ được khớp chỉ theo tên tệp, không phân biệt chữ hoa chữ thường (kể từ Gramps Web API 3.26). Cách này cũng hoạt động với các đường dẫn tuyệt đối từ các chương trình khác, chẳng hạn như `C:\Users\...\Family\grandpa.jpg`, vì vậy bạn có thể chỉ cần đặt tất cả các tệp vào tệp ZIP. Tên tệp chỉ được sử dụng nếu tên đó là duy nhất, cả trong tệp ZIP lẫn trong số các đối tượng phương tiện vẫn chưa có tệp.

Sau khi tải lên, kết quả sẽ cho biết đã tìm thấy tệp cho bao nhiêu đối tượng phương tiện và liệt kê những đối tượng mà tệp ZIP không có tệp tương ứng, cùng với ID Gramps và đường dẫn được lưu trữ của chúng. Hãy sử dụng danh sách này để tìm các tệp còn thiếu, sau đó tải lên một tệp ZIP khác chỉ chứa những tệp đó – các tệp đã có trên máy chủ sẽ không bị ảnh hưởng.

Nếu một số đối tượng phương tiện có cùng tên tệp trong các thư mục khác nhau, việc khớp theo tên tệp sẽ không hoạt động với chúng. Bạn có thể tái tạo cấu trúc thư mục từ các đường dẫn được lưu trữ trong tệp ZIP, hoặc trước tiên nhập mọi thứ vào Gramps Desktop, nơi có nhiều tùy chọn hơn để liên kết các tệp phương tiện hiện có với cây đã nhập, rồi chuyển sang Gramps Web như mô tả trong [Chuyển từ Gramps Desktop](../import/#coming-from-gramps-desktop).

## Trạng thái tệp phương tiện

Phần **Dữ liệu** trong [cài đặt Quản trị](../settings/) hiển thị:

- Tổng số đối tượng phương tiện trong cây và liệu có đối tượng nào thiếu checksum hay không
- Số đối tượng phương tiện có tệp liên kết bị thiếu trên máy chủ

Dấu kiểm màu xanh cho biết mọi thứ đều ổn. Nếu phát hiện vấn đề, các liên kết đến những đối tượng bị ảnh hưởng sẽ được hiển thị. Checksum bị thiếu thường xảy ra khi dữ liệu được nhập từ một định dạng như GEDCOM, định dạng có chứa các tham chiếu đến phương tiện nhưng không chứa các tệp thực tế. Bạn có thể tải lên các tệp còn thiếu như mô tả ở trên.
