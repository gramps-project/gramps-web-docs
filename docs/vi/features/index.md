---
title: Tính năng
description: 'Tổng quan về các tính năng của Gramps Web: biểu đồ cây gia phả tương tác, bản đồ, dòng thời gian, trợ lý AI, công cụ DNA, cộng tác, báo cáo và xuất dữ liệu.'
---

Gramps Web là một ứng dụng web dành cho nghiên cứu gia phả cộng tác. Ứng dụng được xây dựng trên [Gramps](https://gramps-project.org/), chương trình nghiên cứu gia phả mã nguồn mở, và sử dụng cùng một loại dữ liệu. Bạn có thể chạy ứng dụng trên máy chủ riêng hoặc sử dụng nhà cung cấp dịch vụ lưu trữ.

<a class="gw-button gw-button--primary" href="#demo">Dùng thử bản demo</a> <a class="gw-button" href="../install_setup/setup/">Bắt đầu</a>

## Khám phá cây gia phả của bạn
<img src="/features/screenshots/fan.png" alt="Biểu đồ hình quạt hiển thị bảy thế hệ tổ tiên" width="400" class="align-right" />

### Biểu đồ cây gia phả tương tác

Điều hướng cây gia phả của bạn dưới dạng cây tổ tiên, cây hậu duệ, biểu đồ đồng hồ cát, biểu đồ quan hệ hoặc biểu đồ hình quạt, với đồ họa tương tác chất lượng cao và số thế hệ có thể cấu hình.

Di chuột lên bất kỳ người nào để xem thẻ xem trước chứa các thông tin chính của họ, và chuyển thẳng từ biểu đồ đến trang chi tiết đầy đủ.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Dòng thời gian của các sự kiện gia đình từ những năm 1940 đến những năm 1970" width="400" class="align-left" />

### Dòng thời gian theo thứ tự thời gian

Xem mọi sự kiện trong cây gia phả của bạn được sắp xếp trên một dòng thời gian ngang có thể thu phóng. Cuộn và thu phóng qua nhiều thế kỷ, sau đó lọc xuống một người – hoặc tất cả tổ tiên hay hậu duệ của người đó – hoặc mọi sự kiện đã xảy ra tại một địa điểm.

Xem [Dòng thời gian](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Bản đồ London với một địa điểm được chọn, hiển thị ảnh và các sự kiện của địa điểm đó" width="400" class="align-right" />

### Bản đồ tương tác

Hiển thị tất cả địa điểm trong cây của bạn trên bản đồ tương tác có thể tìm kiếm. Tìm kiếm các địa điểm mới trực tiếp trên OpenStreetMap khi tạo địa điểm, lập bản đồ vị trí của những người trong cơ sở dữ liệu và theo dõi cuộc đời của một người bằng cách nối các sự kiện của họ bằng các đường trên bản đồ.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="London trên lớp bản đồ OpenHistoricalMap, với thanh trượt thời gian được đặt ở năm 1707" width="400" class="align-left" />

### Bản đồ lịch sử

Biến một bản đồ lịch sử được lưu dưới dạng đối tượng phương tiện trong Gramps thành một lớp phủ bản đồ tùy chỉnh.

Bạn cũng có thể chuyển sang các bản đồ vectơ lịch sử của dự án [OpenHistoricalMap](https://www.openhistoricalmap.org/). Sử dụng thanh trượt thời gian để xem sự thay đổi của các địa điểm trong lịch sử gia đình và hiển thị những nơi tổ tiên đã sống hoặc các sự kiện đã diễn ra.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Kết quả tìm kiếm cho "Albert" trong người, sự kiện và phương tiện" width="400" class="align-right" />

### Tìm kiếm mọi thứ

Công cụ tìm kiếm toàn văn bao quát tất cả loại đối tượng Gramps, bao gồm nội dung của ghi chú văn bản, đồng thời hỗ trợ ký tự đại diện và toán tử logic.

Để thực hiện các truy vấn chính xác, chế độ xem danh sách đối tượng cung cấp chế độ lọc nâng cao dựa trên [Ngôn ngữ truy vấn đối tượng Gramps](../user-guide/goql/), cùng với các bộ lọc nhanh theo văn bản, thẻ và quyền riêng tư.

Từ trang của bất kỳ người nào, [Tìm kiếm bên ngoài](../user-guide/external-search/) sẽ mở một tìm kiếm được điền sẵn trên FamilySearch, Ancestry, CompGen và các trang khác – đồng thời bạn có thể thêm trang của riêng mình.

<div style="clear:both;"></div>

## Xây dựng và nghiên cứu
<img src="/features/screenshots/tree-edit.png" alt="Cây tổ tiên ở chế độ chỉnh sửa với hộp thoại thêm thành viên gia đình" width="400" class="align-left" />

### Xây dựng cây ngay trong biểu đồ

Chuyển chế độ xem cây sang chế độ chỉnh sửa và phát triển cây gia phả mà không cần rời khỏi biểu đồ. Mỗi thẻ người có nút **+** để thêm cha, mẹ, con hoặc vợ/chồng – bằng cách liên kết với người đã có trong cơ sở dữ liệu hoặc tạo ngay một người hoàn toàn mới. Mỗi thay đổi được lưu ngay lập tức.

Xem [Chỉnh sửa cây gia phả](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="Trợ lý AI đọc giấy khai sinh và đề xuất các bản ghi mới" width="400" class="align-right" />

### Trợ lý AI tích hợp

Đặt câu hỏi về cây gia phả của bạn bằng ngôn ngữ của bạn và nhận câu trả lời dựa trên dữ liệu của bạn.

Trợ lý không chỉ tìm kiếm: trợ lý truy vấn trực tiếp cơ sở dữ liệu bằng một bộ công cụ, lọc người, sự kiện, gia đình và địa điểm, đồng thời tính toán mối quan hệ giữa các cá nhân. Bạn có thể theo dõi những công cụ mà trợ lý đang sử dụng khi xây dựng câu trả lời; các câu hỏi dài hơn sẽ chạy dưới dạng tác vụ nền để bạn có thể chuyển đi nơi khác rồi quay lại.

Trợ lý là tùy chọn và cần được [quản trị viên máy chủ thiết lập](../install_setup/chat/) với một nhà cung cấp mô hình AI.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Trình duyệt nhiễm sắc thể hiển thị các đoạn DNA chung của mười một kết quả trùng khớp" width="400" class="align-left" />

### Kết quả trùng khớp DNA, trình duyệt nhiễm sắc thể và Y-DNA

Tải dữ liệu kết quả trùng khớp DNA từ nhà cung cấp dịch vụ xét nghiệm DNA của bạn lên, lưu trữ cùng với cây gia phả và xem các kết quả trùng khớp trong trình duyệt nhiễm sắc thể tương tác.

Dữ liệu SNP thô của nhiễm sắc thể Y có thể được sử dụng để xác định [nhóm đơn bội Y-DNA](../user-guide/y-dna/) có khả năng cao nhất của một người và hiển thị các tổ tiên theo dòng nam trong cây nhiễm sắc thể Y của loài người, cùng với các ước tính thời gian. Phân tích hoàn toàn chạy trên máy chủ của bạn – không có dữ liệu nào được gửi cho bên thứ ba.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Bức tranh với hai người được gắn thẻ và các khuôn mặt khác được phát hiện và khoanh viền" width="400" class="align-right" />

### Gắn thẻ người trong ảnh bằng tính năng tự động phát hiện khuôn mặt

Cùng người thân xác định tổ tiên trong những bức ảnh gia đình cũ. Khuôn mặt được tự động phát hiện, vì vậy việc gắn thẻ một người chỉ mất hai lần nhấp.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Danh sách tác vụ nghiên cứu với trạng thái, mức độ ưu tiên và thẻ" width="400" class="align-left" />

### Ứng dụng quản lý tác vụ tích hợp

Gramps Web đi kèm ứng dụng quản lý tác vụ tích hợp để tổ chức và lập kế hoạch nghiên cứu gia phả của bạn. Gán trạng thái, mức độ ưu tiên và thẻ cho từng tác vụ, ghi lại tiến độ trong phần mô tả văn bản có định dạng phong phú và đính kèm các phương tiện bạn đã thu thập trong quá trình nghiên cứu.

Các tác vụ được lưu dưới dạng nguồn trong cơ sở dữ liệu Gramps, vì vậy chúng là một phần trong dữ liệu gia phả của bạn và cũng có thể được truy cập, chỉnh sửa trong Gramps Desktop.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Bài đăng blog về việc xác định những người trong một bức ảnh gia đình" width="400" class="align-right" />

### Tích hợp blog gia phả

Tóm tắt nghiên cứu của bạn dưới dạng các bài viết blog có hình ảnh và chia sẻ với người thân. Trình chỉnh sửa chuyên dụng giúp việc viết bài mới trở nên đơn giản. Tất cả dữ liệu được lưu trong cơ sở dữ liệu Gramps.

<div style="clear:both;"></div>

## Cộng tác
<img src="/features/screenshots/list.png" alt="Danh sách những người trong cây gia phả" width="400" class="align-left" />

### Mức độ riêng tư và quyền truy cập người dùng

Bạn có thể [đánh dấu bản ghi là riêng tư](../user-guide/privacy/) – đến từng tên, liên kết sự kiện hoặc kết quả trùng khớp DNA – và kiểm soát những người dùng nào được phép xem các bản ghi riêng tư. Các bản ghi riêng tư được lọc ở tầng cơ sở dữ liệu để đảm bảo bảo mật tối đa. Ngoài ra, bạn có thể kiểm soát những gì người dùng được phép thêm và chỉnh sửa.

Người dùng có thể đăng nhập bằng mật khẩu hoặc thông qua nhà cung cấp danh tính bên ngoài sử dụng [OpenID Connect](../install_setup/oidc/) – Google và Microsoft được hỗ trợ sẵn, cùng với các nhà cung cấp tùy chỉnh như Keycloak, Authentik và Authelia.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Một bản sửa đổi hiển thị các trường đã thay đổi trong bản ghi một người" width="400" class="align-right" />

### Lịch sử sửa đổi đầy đủ – có hoàn tác

Mọi chỉnh sửa đối với cây gia phả của bạn đều được ghi lại. Duyệt toàn bộ lịch sử được nhóm theo giao dịch, đi sâu vào từng thay đổi để xem chính xác trường nào đã được thêm, xóa hoặc sửa đổi, và hoàn tác một giao dịch nếu phát hiện đó là lỗi. Trang của mỗi đối tượng cũng có tab sửa đổi riêng, hiển thị ai đã thay đổi đối tượng và thời điểm thay đổi.

Xem [Lịch sử sửa đổi](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Menu Công cụ của Gramps Desktop với mục Gramps Web Sync" width="300" class="align-left" />

### Tích hợp đầy đủ với Gramps Desktop

Gramps Web sử dụng cùng mô hình dữ liệu và cơ sở dữ liệu với [Gramps Desktop](https://gramps-project.org/). Bạn có thể duyệt và chỉnh sửa tất cả các [loại bản ghi](https://gramps-project.org/wiki/index.php/Gramps_Data_Model) giống nhau: người, gia đình, sự kiện, địa điểm, kho lưu trữ, nguồn, trích dẫn, đối tượng phương tiện và ghi chú.

Với [tiện ích Gramps Web Sync](../administration/sync/) dành cho Gramps Desktop, bạn có thể đồng bộ dữ liệu theo cả hai chiều, để tiếp tục làm việc trong Gramps Desktop và Gramps Web song song.

<div style="clear:both;"></div>

## Báo cáo và xuất dữ liệu
<img src="/features/screenshots/report.png" alt="Báo cáo tổ tiên được tạo dưới dạng PDF" width="400" class="align-right" />

### Tạo báo cáo có thể in

Gramps Web được xây dựng trên cùng nền tảng cốt lõi với Gramps Desktop, vì vậy bạn có thể tạo gần như tất cả [báo cáo](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports) mà ứng dụng desktop hỗ trợ ngay từ trình duyệt, bao gồm biểu đồ quan hệ hoặc báo cáo dạng sách dưới dạng PDF.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Trang xuất dữ liệu với danh sách các định dạng tệp khả dụng" width="300" class="align-left" />

### Không bị khóa – nhập và xuất dữ liệu

Nhập dữ liệu ở nhiều định dạng, bao gồm Gramps XML và GEDCOM, đồng thời tải xuống toàn bộ dữ liệu của bạn bất cứ lúc nào – dữ liệu cây gia phả, tệp phương tiện và tài khoản người dùng – để sao lưu hoặc chuyển sang máy chủ khác.

Bạn có thể xem trước quá trình nhập dưới dạng chạy thử trước khi ghi bất kỳ dữ liệu nào, và khôi phục bản sao lưu hoàn chỉnh vào cây.

<div style="clear:both;"></div>

## Sử dụng ở bất kỳ đâu
<img src="/features/screenshots/mobile.png" alt="Cùng một trang người dùng trên máy tính desktop và điện thoại" width="400" class="align-right" />

### Hoạt động trên mọi thiết bị

Sử dụng Gramps Web trên mọi thiết bị có trình duyệt web: tải ảnh lên, tạo hoặc chỉnh sửa bản ghi, hoặc giới thiệu cây gia phả của bạn cho người thân trong lần đoàn tụ gia đình tiếp theo.

Gramps Web là một ứng dụng web tiến bộ: cài đặt ứng dụng vào màn hình chính hoặc desktop và ứng dụng sẽ hoạt động như một ứng dụng gốc. Trên desktop, [phím tắt](../user-guide/shortcuts/) giúp bạn đi đến mọi nơi chỉ bằng vài lần nhấn phím – nhấn `?` để xem tất cả phím tắt.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Menu chọn ngôn ngữ" width="300" class="align-left" />

### Quốc tế hóa đầy đủ

Sử dụng giao diện bằng bất kỳ ngôn ngữ nào trong số hơn 50 ngôn ngữ được cộng đồng Gramps dịch.

<div style="clear:both;"></div>

## Và còn nhiều hơn nữa

- **Thông báo và tác vụ nền** – quá trình nhập, xuất, tạo báo cáo và xây dựng lại chỉ mục chạy trong nền, với tiến độ và lỗi được tập hợp tại một nơi
- **Thẻ, dấu trang và lịch sử** – sắp xếp các đối tượng bằng thẻ mã màu và quay lại nội dung bạn đang làm
- **Chỉnh sửa hàng loạt** – chọn nhiều đối tượng trong chế độ xem danh sách để xóa chúng cùng lúc hoặc hợp nhất các đối tượng trùng lặp
- **Chế độ xem danh sách có thể tùy chỉnh** – chọn các cột cần hiển thị và lọc theo văn bản, thẻ hoặc quyền riêng tư
- **Nhận dạng văn bản (OCR)** – trích xuất văn bản từ tài liệu được quét trong thư viện phương tiện
- **Xác minh dữ liệu** – kiểm tra cây của bạn để tìm các ngày tháng không hợp lý và những vấn đề dữ liệu khác
- **Lịch** – nhập ngày theo lịch Gregory, Julian, Hebrew, Cộng hòa Pháp, Ba Tư, Hồi giáo hoặc Thụy Điển
- **Tùy chỉnh theo ý bạn** – đặt tên riêng, màu giao diện và nội dung, hình ảnh trang chủ cho trang của bạn

## Bản demo

Để đăng nhập vào bản demo, hãy sử dụng một trong các cặp tên người dùng/mật khẩu sau. Mỗi cặp đại diện cho một vai trò người dùng trong Gramps Web.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

Bản demo được đặt lại sau mỗi hai giờ, vì vậy mọi thay đổi bạn thực hiện chỉ là tạm thời.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Đến trang đăng nhập bản demo</a>

### Lời cảm ơn

Bản demo được DigitalOcean hỗ trợ.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="Huy hiệu giới thiệu DigitalOcean" /></a>
