---
title: Làm việc với các kết quả khớp DNA
description: Cách nhập, xem và chỉnh sửa dữ liệu khớp DNA tự nhiễm sắc thể trong Gramps Web, cũng như cách kiểm tra các ước tính quan hệ với cây gia phả của bạn.
---

Các kết quả khớp DNA là những đoạn DNA tương đồng giữa hai cá nhân, được xác định dựa trên sự hiện diện của các dấu hiệu, gọi là SNP (viết tắt của đa hình nucleotide đơn, phát âm là &ldquo;snips&rdquo;).

Để có được dữ liệu này, bạn cần truy cập vào một xét nghiệm DNA đã được tải lên cơ sở dữ liệu khớp cho phép xem dữ liệu khớp đoạn DNA (ví dụ: MyHeritage, Gedmatch, FamilytreeDNA). Gramps Web không tự thực hiện việc khớp, vì Gramps Web chỉ có quyền truy cập vào dữ liệu bạn tải lên.

## Nhập dữ liệu khớp DNA

Để nhập dữ liệu khớp DNA, bạn cần [quyền chỉnh sửa](../../install_setup/users/) vì dữ liệu được lưu dưới dạng ghi chú trong cơ sở dữ liệu Gramps. Chế độ xem DNA, có thể truy cập từ menu chính, cung cấp một cách thuận tiện để nhập dữ liệu này theo đúng định dạng.

Để nhập một kết quả khớp mới, hãy nhấp vào nút + ở góc dưới bên phải. Trong hộp thoại mở ra, hãy chọn hai cá nhân. Lưu ý rằng &ldquo;First person&rdquo; và &ldquo;Second person&rdquo; được xử lý khác nhau: kết quả khớp được lưu dưới dạng một liên kết từ người thứ nhất đến người thứ hai. Chỉ người thứ nhất mới có thể được chọn trong chế độ xem khớp DNA và trình duyệt nhiễm sắc thể. Thông thường, người thứ nhất là người mà bạn có quyền truy cập vào kết quả xét nghiệm DNA, còn người thứ hai là một họ hàng xa hơn.

Nếu người thứ hai chưa có trong cơ sở dữ liệu, bạn cần tạo người đó trước bằng cách sử dụng nút &ldquo;Create person&rdquo; ở góc trên bên phải của giao diện người dùng. Sau khi đã tạo người đó, bạn có thể quay lại chế độ xem khớp DNA và chọn người vừa tạo.

Tiếp theo, hãy dán dữ liệu thô vào trường văn bản. Dữ liệu phải là một bảng các kết quả khớp được phân tách bằng dấu phẩy hoặc tab, thường bao gồm số nhiễm sắc thể, vị trí bắt đầu và kết thúc của kết quả khớp, số SNP trong kết quả khớp và độ dài của kết quả khớp theo đơn vị centimorgan (cM). Bạn cũng có thể kéo và thả một tệp chứa dữ liệu khớp vào trường văn bản.

Ví dụ tối thiểu về một bảng như vậy là:

```csv
Chromosome,Start Location,End Location,Centimorgans,SNPs
6,6358001,18115715,19.6,7424
7,150135758,154205894,10.9,2816
```

Nếu định dạng hợp lệ, bản xem trước sẽ được hiển thị bên dưới trường văn bản dưới dạng bảng. 

Cuối cùng, hãy nhấp vào nút &ldquo;Save&rdquo; để lưu kết quả khớp vào cơ sở dữ liệu.

## Xem dữ liệu khớp DNA

Chế độ xem khớp DNA có một danh sách thả xuống cho phép bạn chọn từng người trong cơ sở dữ liệu có liên kết với một kết quả khớp DNA. Sau khi chọn một người, các kết quả khớp của họ sẽ được liệt kê trong một bảng: tên của người khớp, quan hệ của họ với người được chọn, tổng độ dài DNA chung theo centimorgan (cM), số đoạn chung và độ dài của đoạn lớn nhất trong số đó.

Đối với các kết quả khớp đã được xác định vị trí trong cây, cột quan hệ hiển thị quan hệ được ghi lại trong cây (tự động xác định từ cơ sở dữ liệu Gramps). Đối với các kết quả khớp không có quan hệ với người được chọn trong cây, cột này hiển thị quan hệ được ước tính từ DNA chung, được đánh dấu bằng "≈".

Nhấp vào một kết quả khớp sẽ mở trang của kết quả đó, với phần tóm tắt DNA chung, [ước tính quan hệ](#relationship-estimate), biểu đồ quan hệ trong cây và danh sách các đoạn. Mỗi đoạn cho biết nó nằm ở phía bên nội hay bên ngoại. Phía này có thể được nhập thủ công (bằng cách cung cấp `P` cho bên nội hoặc `M` cho bên ngoại trong một cột có tên `Side` trong dữ liệu thô) hoặc được xác định tự động từ tổ tiên chung gần đây nhất. Nút tải xuống bên cạnh các đoạn sẽ lưu chúng dưới dạng tệp CSV theo định dạng mà hộp thoại khớp chấp nhận.

## Ước tính quan hệ

DNA chung không phải là bằng chứng cho một quan hệ cụ thể: lượng DNA mà hai họ hàng chia sẻ biến thiên rất nhiều và các quan hệ khác nhau có thể chồng lấn lên nhau. Vì vậy, Gramps Web hiển thị một phạm vi các quan hệ có thể xảy ra cùng xác suất của chúng, được tính từ số lượng và độ dài các đoạn chung (yêu cầu Gramps Web API 3.26 trở lên).

Các quan hệ được nhóm theo *bậc*:

- **Cha/mẹ hoặc con** và **Anh chị em ruột** được hiển thị riêng.
- **Họ hàng bậc 2** bao gồm anh chị em cùng cha khác mẹ hoặc cùng mẹ khác cha, ông bà và cháu, cô, dì, chú, bác và cháu (con của anh chị em).
- **Họ hàng bậc 3** bao gồm anh chị em họ đời thứ nhất, cụ ông bà/cụ tổ, cô dì chú bác đời thứ nhất, và cô dì chú bác cùng cha khác mẹ hoặc cùng mẹ khác cha.
- Mỗi bậc tiếp theo cách nhau khoảng thêm một thế hệ, ví dụ anh chị em họ đời thứ nhất cách một thế hệ là bậc 4 và anh chị em họ đời thứ hai là bậc 5. Bậc 9 trở lên được nhóm thành "9+".

Các quan hệ cùng bậc trung bình chia sẻ khoảng cùng một lượng DNA, vì vậy chỉ dựa vào DNA thì không thể phân biệt chúng. Hãy sử dụng tuổi của mọi người để quyết định giữa các khả năng – một họ hàng bậc 2 30 tuổi của một người 60 tuổi có khả năng là cháu hơn là ông hoặc bà.

Ước tính đáng tin cậy nhất đối với họ hàng gần. Với các quan hệ xa, những người khớp chỉ chia sẻ một vài đoạn, và xác suất phân bố trên nhiều bậc.

### Kiểm tra cây với DNA

Nếu kết quả khớp đã được xác định vị trí trong cây, Gramps Web sẽ kiểm tra xem DNA chung có phù hợp với quan hệ được ghi lại trong cây hay không. Nếu DNA rất khó xảy ra đối với quan hệ đó, một biểu tượng cảnh báo sẽ được hiển thị trong bảng kết quả khớp và một cảnh báo sẽ được hiển thị trên trang kết quả khớp. Con số trong ngoặc, ví dụ "1 : 500", so sánh khả năng DNA tương ứng với quan hệ được ghi lại với khả năng tương ứng với quan hệ có khả năng nhất.

Cảnh báo là lý do để xem xét kỹ hơn, không phải bằng chứng về lỗi. Các nguyên nhân phổ biến gồm:

- một lỗi trong cây, chẳng hạn như ghi nhầm cha hoặc mẹ,
- quan hệ cha mẹ bị quy gán sai, ví dụ một trường hợp nhận con nuôi không được biết đến hoặc người cha ruột khác,
- dữ liệu khớp không đầy đủ, chẳng hạn chỉ sao chép các đoạn vượt trên một ngưỡng cao từ dịch vụ xét nghiệm,
- quan hệ thông qua nhiều hơn một nhánh, ví dụ những người có quan hệ qua cả mẹ và cha của họ ("thu hẹp phả hệ"), chia sẻ nhiều DNA hơn dự kiến.

Các quan hệ không phải do sinh học, chẳng hạn quan hệ thông qua việc nhận con nuôi, sẽ không được kiểm tra.

## Chỉnh sửa một kết quả khớp

Để chỉnh sửa một kết quả khớp, hãy mở trang của kết quả đó và nhấp vào nút chỉnh sửa hoặc nhấn `e`. Lưu ý rằng bạn có thể thay đổi dữ liệu thô, nhưng không thể thay đổi các cá nhân được liên kết với kết quả khớp – nếu muốn thay đổi các cá nhân, bạn cần xóa kết quả khớp và tạo một kết quả mới.

## Các kết quả khớp riêng tư

Các hộp thoại để thêm và chỉnh sửa kết quả khớp có công tắc **Private**. Một kết quả khớp riêng tư, bao gồm các đoạn của nó, sẽ bị ẩn đối với những người dùng không thể xem các bản ghi riêng tư. Các kết quả khớp riêng tư được đánh dấu bằng biểu tượng khóa đối với tất cả những người khác. Xem [Bản ghi riêng tư](../privacy/) để biết thêm về quyền riêng tư.

## Làm việc với dữ liệu khớp trong Gramps Desktop

Dữ liệu khớp DNA được lưu dưới dạng một ghi chú trong cơ sở dữ liệu Gramps. Định dạng này tương thích với 
[DNA Segment Map Addon](https://gramps-project.org/wiki/index.php/Addon:DNASegmentMapGramplet)
có sẵn cho Gramps Desktop. Trang wiki của tiện ích này có thêm thông tin chi tiết về cách lấy dữ liệu, cách diễn giải dữ liệu và cách nhập dữ liệu vào Gramps.

:::note
Gramps Web API v2.8.0 đã giới thiệu một số thay đổi để chấp nhận phạm vi rộng hơn các dữ liệu khớp DNA thô, nhưng tính năng này chưa có trong Tiện ích Gramps Desktop. Tiện ích Gramps Desktop sẽ được cập nhật trong tương lai để hỗ trợ các định dạng tương tự.
:::
