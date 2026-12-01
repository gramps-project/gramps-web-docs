---
title: Sử dụng Gramps Web để phân tích Y-DNA
description: Cách Gramps Web xác định nhóm đơn bội Y-DNA của một người từ dữ liệu SNP thô và hiển thị dòng phụ hệ của họ trên cây nhiễm sắc thể Y.
---

:::note[Lưu ý]
Tính năng này yêu cầu Gramps Web API phiên bản 3.3.0 trở lên và Gramps Web frontend phiên bản 25.9.0 trở lên.
:::

Chế độ xem Y-DNA trong Gramps Web có thể sử dụng dữ liệu đa hình đơn nucleotide (SNP) thô của nhiễm sắc thể Y để xác định nhóm đơn bội Y-DNA có khả năng cao nhất của một người và hiển thị các tổ tiên suy ra trên cây nhiễm sắc thể Y của con người cùng với các ước tính thời gian.

## Cách lấy và lưu trữ dữ liệu SNP Y-DNA

Để lấy dữ liệu SNP Y-DNA, bạn cần thực hiện xét nghiệm Y-DNA thông qua một dịch vụ xét nghiệm di truyền. Kết quả được biểu diễn dưới dạng một tập hợp các đột biến (SNP), mỗi đột biến được xác định bằng một chuỗi (ví dụ: `R-BY44535`) và dấu `+` hoặc `-` cho biết đột biến có hiện diện hay không. Gramps Web yêu cầu chuỗi của tất cả SNP được xét nghiệm theo định dạng `SNP1+, SNP2-, SNP3+,...` được lưu trong một thuộc tính của người thuộc loại tùy chỉnh `Y-DNA` (phân biệt chữ hoa chữ thường). Bạn có thể tạo thủ công thuộc tính này trong Gramps Web hoặc Gramps Desktop, hoặc chuyển đến chế độ xem Y-DNA trong Gramps Web, nhấp vào nút "Add" màu xanh, chọn người cần thêm dữ liệu và dán chuỗi SNP. Trong mọi trường hợp, dữ liệu sẽ được lưu dưới dạng một thuộc tính của người trong cơ sở dữ liệu Gramps của bạn.

[Xem bên dưới](#instructions-for-obtaining-snp-data-from-testing-services) để biết hướng dẫn về cách lấy dữ liệu SNP từ nhiều dịch vụ xét nghiệm khác nhau.

## Cách thức hoạt động

Khi một người có thuộc tính `Y-DNA` chứa dữ liệu SNP, Gramps Web sẽ sử dụng thư viện Python mã nguồn mở [yclade](https://github.com/DavidMStraub/yclade) để xác định vị trí có khả năng cao nhất của người đó trên cây nhiễm sắc thể Y của con người. Cây này được dự án [YFull](https://www.yfull.com/) tạo ra dựa trên hàng chục nghìn xét nghiệm Y-DNA. Lưu ý rằng Gramps Web sử dụng bản sao cục bộ của cây YFull, vì vậy không có dữ liệu nào được gửi cho bên thứ ba.

Cây được duyệt từ gốc đến các nút lá, và tại mỗi nút, các SNP liên kết với nút đó được so sánh với các SNP đã xét nghiệm dương tính và âm tính của người đó, sau đó nhánh thích hợp được tiếp tục theo dõi.

Kết quả cuối cùng là một chuỗi các nhánh (clade) từ gốc cây ( [“Adam” nhiễm sắc thể Y](https://en.wikipedia.org/wiki/Y-chromosomal_Adam)) đến nhánh dẫn xuất cao nhất phù hợp với dữ liệu SNP của người đó. Mỗi nhánh có độ tuổi ước tính dựa trên độ tuổi của các mẫu trong cơ sở dữ liệu YFull thuộc nhánh đó.

Vì nhiễm sắc thể Y được di truyền từ cha sang con trai, chuỗi này tương ứng với một phần dòng tổ tiên phụ hệ của người đó.

## Cách diễn giải kết quả

Thông tin quan trọng nhất là nhóm đơn bội có khả năng cao nhất của người đó, được hiển thị ở đầu trang. Tên này liên kết đến trang tương ứng trên website [YFull](https://www.yfull.com/), nơi cung cấp thêm thông tin, chẳng hạn như quốc gia xuất xứ của các mẫu đã xét nghiệm thuộc nhóm đơn bội đó.

Trong cây tổ tiên phụ hệ được hiển thị trong Gramps Web, ô ngay phía trên người được xét nghiệm là tổ tiên chung gần nhất (MRCA) của tất cả các mẫu đã xét nghiệm thuộc nhóm đơn bội của người đó. Ngày hiển thị cho tổ tiên này là ngày sinh gần đúng ước tính của ông ấy. Tổ tiên ngay phía trên ông ấy là tổ tiên tại đó đột biến xác định nhóm đơn bội này lần đầu tiên xuất hiện.

Do tốc độ đột biến chậm của nhiễm sắc thể Y, MRCA có thể sống cách đây nhiều trăm năm. Đối với các nhóm đơn bội hiếm (tức là các nhóm đơn bội mới chỉ có ít người được xét nghiệm), thời gian này thậm chí có thể lên đến hàng nghìn năm.

Giữa MRCA và người được xét nghiệm, biểu đồ hiển thị dòng phụ hệ trong phạm vi được ghi chép trong cây của bạn: người cha, cha của ông ấy, v.v., theo thứ tự từ lớn tuổi nhất. Đường chấm phía trên tổ tiên lớn tuổi nhất được ghi chép biểu thị các thế hệ chưa được ghi chép, cùng với số lượng ước tính của họ. Chỉ các cha ruột được theo dõi – dòng này dừng ở cha nuôi hoặc cha dượng, vì họ không truyền nhiễm sắc thể Y. Nhấp vào một người trong dòng để mở trang của họ.

Biểu tượng trên mỗi ô nhánh sẽ mở nhánh đó trên website YFull.

## Dữ liệu Y-DNA riêng tư

Các hộp thoại để thêm và chỉnh sửa dữ liệu Y-DNA có nút chuyển **Private**. Dữ liệu Y-DNA riêng tư bị ẩn đối với những người dùng không thể xem hồ sơ riêng tư. Xem [Hồ sơ riêng tư](../privacy/).


## Hướng dẫn lấy dữ liệu SNP từ các dịch vụ xét nghiệm

### [YSEQ](https://www.yseq.net/)

Sau khi đăng nhập vào "My Account", hãy chuyển đến "My Results / View my Alleles" và cuộn xuống cuối trang. Trường văn bản " Allele list compact" được thêm riêng cho Gramps Web và đã ở đúng định dạng để dán vào thuộc tính `Y-DNA`.
