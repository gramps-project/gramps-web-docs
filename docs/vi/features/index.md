---
title: Tính năng
description: 'Tổng quan về các tính năng của Gramps Web: biểu đồ cây gia phả tương tác, bản đồ, dòng thời gian, trợ lý AI, công cụ DNA, cộng tác, báo cáo và xuất dữ liệu.'
---

Gramps Web là một ứng dụng web dành cho phả hệ cộng tác. Ứng dụng được xây dựng trên [Gramps](https://gramps-project.org/), chương trình phả hệ mã nguồn mở, và sử dụng cùng loại dữ liệu. Bạn có thể chạy ứng dụng trên máy chủ riêng hoặc sử dụng nhà cung cấp dịch vụ lưu trữ.

<a class="gw-button gw-button--primary" href="#demo">Dùng thử bản demo</a> <a class="gw-button" href="../install_setup/setup/">Bắt đầu</a>

## Khám phá cây gia phả của bạn
<img src="/features/screenshots/fan.png" alt="Biểu đồ hình quạt hiển thị bảy thế hệ tổ tiên" width="400" class="align-right" />

### Biểu đồ cây gia phả tương tác

Điều hướng cây gia phả của bạn dưới dạng cây tổ tiên, cây hậu duệ, biểu đồ đồng hồ cát, biểu đồ mối quan hệ, biểu đồ hình quạt hoặc tuổi thọ trên một trục thời gian chung, với đồ họa tương tác chất lượng cao và số thế hệ có thể cấu hình.

Di chuột lên bất kỳ người nào để xem thẻ xem trước với các thông tin chính của họ, rồi chuyển thẳng từ biểu đồ đến trang chi tiết đầy đủ.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Dòng thời gian của các sự kiện gia đình từ những năm 1940 đến những năm 1970" width="400" class="align-left" />

### Dòng thời gian theo thứ tự thời gian

Xem mọi sự kiện trong cây gia phả của bạn được sắp xếp trên một dòng thời gian ngang có thể thu phóng. Cuộn và thu phóng qua các thế kỷ, sau đó lọc xuống một người – hoặc tất cả tổ tiên hay hậu duệ của người đó – hoặc mọi sự việc xảy ra tại một địa điểm.

Xem [Dòng thời gian](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Bản đồ London với một địa điểm được chọn, hiển thị ảnh và các sự kiện của địa điểm đó" width="400" class="align-right" />

### Bản đồ tương tác

Hiển thị tất cả địa điểm trong cây của bạn trên một bản đồ tương tác có thể tìm kiếm. Tìm kiếm các địa điểm mới trực tiếp trên OpenStreetMap khi tạo địa điểm, lập bản đồ địa lý những người trong cơ sở dữ liệu, theo dõi cuộc đời của một người bằng cách nối các sự kiện của họ bằng các đường trên bản đồ, hoặc xem nơi tập trung các sự kiện gia đình trên bản đồ nhiệt.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="London trên lớp bản đồ OpenHistoricalMap, với thanh trượt thời gian được đặt ở năm 1707" width="400" class="align-left" />

### Bản đồ lịch sử

Biến bản đồ lịch sử được lưu dưới dạng đối tượng phương tiện trong Gramps thành một lớp phủ bản đồ tùy chỉnh.

Bạn cũng có thể chuyển sang các bản đồ vector lịch sử của dự án [OpenHistoricalMap](https://www.openhistoricalmap.org/). Sử dụng thanh trượt thời gian để xem sự thay đổi của các địa điểm trong lịch sử gia đình và hiển thị những nơi tổ tiên từng sống hoặc các sự kiện từng xảy ra.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Kết quả tìm kiếm cho "Albert" trong số người, sự kiện và phương tiện" width="400" class="align-right" />

### Tìm kiếm mọi thứ

Công cụ tìm kiếm toàn văn bao quát tất cả loại đối tượng Gramps, bao gồm nội dung của ghi chú văn bản, đồng thời hỗ trợ ký tự đại diện và toán tử logic.

Để thực hiện truy vấn chính xác, các chế độ xem danh sách đối tượng cung cấp chế độ lọc nâng cao dựa trên [Ngôn ngữ truy vấn đối tượng Gramps](../user-guide/goql/), cùng với các bộ lọc nhanh theo văn bản, thẻ và quyền riêng tư.

Từ trang của bất kỳ người nào, [Tìm kiếm bên ngoài](../user-guide/external-search/) sẽ mở một tìm kiếm được điền sẵn trên FamilySearch, Ancestry, CompGen và các trang khác – và bạn có thể thêm trang của riêng mình.

<div style="clear:both;"></div>

## Xây dựng và nghiên cứu
<img src="/features/screenshots/tree-edit.png" alt="Cây tổ tiên ở chế độ chỉnh sửa với hộp thoại thêm thành viên gia đình" width="400" class="align-left" />

### Xây dựng cây ngay trong biểu đồ

Chuyển chế độ xem cây sang chế độ chỉnh sửa và phát triển cây gia phả mà không cần rời khỏi biểu đồ. Mỗi thẻ người có nút **+** để thêm cha, mẹ, con hoặc vợ/chồng – liên kết với người đã có trong cơ sở dữ liệu hoặc tạo ngay một người hoàn toàn mới. Mỗi thay đổi được lưu ngay lập tức.

Xem [Chỉnh sửa cây gia phả](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="Trợ lý AI đọc giấy khai sinh và đề xuất các bản ghi mới" width="400" class="align-right" />

### Trợ lý AI tích hợp

Đặt câu hỏi về cây gia phả bằng ngôn ngữ của bạn và nhận câu trả lời dựa trên dữ liệu của bạn.

Trợ lý không chỉ tìm kiếm: trợ lý truy vấn trực tiếp cơ sở dữ liệu bằng một tập hợp công cụ, lọc người, sự kiện, gia đình và địa điểm, đồng thời tính toán mối quan hệ giữa các cá nhân. Bạn có thể theo dõi những công cụ mà trợ lý đang sử dụng khi xây dựng câu trả lời, còn các câu hỏi dài hơn sẽ chạy dưới dạng tác vụ nền để bạn có thể điều hướng đi nơi khác rồi quay lại.

Trợ lý là tùy chọn và cần được [quản trị viên máy chủ thiết lập](../install_setup/chat/) với một nhà cung cấp mô hình AI.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Trình duyệt nhiễm sắc thể hiển thị các đoạn DNA chung của mười một kết quả trùng khớp" width="400" class="align-left" />

### Kết quả trùng khớp DNA, trình duyệt nhiễm sắc thể và Y-DNA

Tải dữ liệu kết quả trùng khớp DNA từ nhà cung cấp dịch vụ xét nghiệm DNA của bạn lên, lưu trữ cùng cây gia phả và xem các kết quả trùng khớp trong trình duyệt nhiễm sắc thể tương tác.

Dữ liệu SNP thô của nhiễm sắc thể Y có thể được sử dụng để xác định [nhóm đơn bội Y-DNA](../user-guide/y-dna/) có khả năng cao nhất của một người và hiển thị các tổ tiên theo dòng cha của họ trong cây nhiễm sắc thể Y của loài người, cùng các ước tính thời gian. Phân tích diễn ra hoàn toàn trên máy chủ riêng của bạn – không có dữ liệu nào được gửi cho bên thứ ba.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Bức tranh có hai người được gắn thẻ và các khuôn mặt được phát hiện khác được viền" width="400" class="align-right" />

### Gắn thẻ người trong ảnh bằng tính năng phát hiện khuôn mặt tự động

Xác định tổ tiên trong những bức ảnh gia đình cũ cùng với người thân của bạn. Khuôn mặt được phát hiện tự động, vì vậy để gắn thẻ một người chỉ cần hai lần nhấp.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Danh sách tác vụ nghiên cứu với trạng thái, mức độ ưu tiên và thẻ" width="400" class="align-left" />

### Ứng dụng quản lý tác vụ tích hợp

Gramps Web đi kèm ứng dụng quản lý tác vụ tích hợp để tổ chức và lập kế hoạch nghiên cứu phả hệ của bạn. Xem tác vụ dưới dạng danh sách hoặc bảng, đặt trạng thái, mức độ ưu tiên và thẻ cho từng tác vụ, ghi lại tiến độ trong phần mô tả văn bản có định dạng phong phú, đồng thời đính kèm phương tiện bạn thu thập trong quá trình thực hiện.

Các tác vụ được lưu trữ dưới dạng nguồn trong cơ sở dữ liệu Gramps, vì vậy chúng là một phần của dữ liệu phả hệ và cũng có thể được truy cập, chỉnh sửa trong Gramps Desktop.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Bài đăng blog về việc xác định những người trong một bức ảnh gia đình" width="400" class="align-right" />

### Blog phả hệ tích hợp

Tóm tắt nghiên cứu của bạn dưới dạng các bài viết blog có hình ảnh và chia sẻ chúng với người thân. Trình chỉnh sửa chuyên dụng giúp việc viết bài đăng mới trở nên đơn giản. Tất cả dữ liệu được lưu trữ trong cơ sở dữ liệu Gramps.

<div style="clear:both;"></div>

## Cộng tác
<img src="/features/screenshots/list.png" alt="Danh sách những người trong cây gia phả" width="400" class="align-left" />

### Mức độ riêng tư và quyền truy cập người dùng

Bạn có thể [đánh dấu bản ghi là riêng tư](../user-guide/privacy/) – đến mức một tên riêng lẻ, liên kết sự kiện hoặc kết quả trùng khớp DNA – và kiểm soát người dùng nào được phép xem các bản ghi riêng tư. Các bản ghi riêng tư được lọc ở tầng cơ sở dữ liệu để đạt mức bảo mật tối đa. Ngoài ra, bạn có thể kiểm soát những gì người dùng được phép thêm và chỉnh sửa.

Người dùng có thể đăng nhập bằng mật khẩu hoặc thông qua nhà cung cấp danh tính bên ngoài bằng [OpenID Connect](../install_setup/oidc/) – Google và Microsoft được hỗ trợ sẵn, cùng các nhà cung cấp tùy chỉnh như Keycloak, Authentik và Authelia.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Một phiên bản sửa đổi hiển thị các trường đã thay đổi trong bản ghi người" width="400" class="align-right" />

### Lịch sử sửa đổi đầy đủ – kèm hoàn tác

Mọi chỉnh sửa đối với cây gia phả của bạn đều được ghi lại. Duyệt toàn bộ lịch sử được nhóm theo giao dịch, xem chi tiết từng thay đổi để biết chính xác trường nào đã được thêm, xóa hoặc sửa đổi, và hoàn tác một giao dịch nếu phát hiện đó là lỗi. Trang của mỗi đối tượng cũng có thẻ phiên bản riêng, hiển thị ai đã thay đổi đối tượng và thời điểm thay đổi.

Xem [Lịch sử sửa đổi](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Menu Công cụ của Gramps Desktop với mục Gramps Web Sync" width="300" class="align-left" />

### Tích hợp đầy đủ với Gramps Desktop

Gramps Web sử dụng cùng mô hình dữ liệu và cơ sở dữ liệu với [Gramps Desktop](https://gramps-project.org/). Bạn có thể duyệt và chỉnh sửa tất cả các [loại bản ghi](https://gramps-project.org/wiki/index.php/Gramps_Data_Model) giống nhau: người, gia đình, sự kiện, địa điểm, kho lưu trữ, nguồn, trích dẫn, đối tượng phương tiện và ghi chú.

Với [tiện ích Gramps Web Sync](../administration/sync/) dành cho Gramps Desktop, bạn có thể đồng bộ hóa dữ liệu theo cả hai chiều, nhờ đó có thể tiếp tục làm việc đồng thời trong Gramps Desktop và Gramps Web.

<div style="clear:both;"></div>

## Báo cáo và xuất dữ liệu
<img src="/features/screenshots/report.png" alt="Báo cáo tổ tiên được tạo dưới dạng PDF" width="400" class="align-right" />

### Tạo báo cáo có thể in

Gramps Web được xây dựng trên cùng nền tảng cốt lõi với Gramps Desktop, vì vậy bạn có thể tạo gần như tất cả [báo cáo](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports) mà ứng dụng máy tính hỗ trợ ngay từ trình duyệt, bao gồm biểu đồ mối quan hệ hoặc báo cáo dạng sách dưới dạng PDF.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Trang xuất dữ liệu với danh sách các định dạng tệp khả dụng" width="300" class="align-left" />

### Không bị khóa – nhập và xuất dữ liệu

Nhập dữ liệu ở nhiều định dạng, bao gồm Gramps XML và GEDCOM, đồng thời tải xuống toàn bộ dữ liệu của bạn bất cứ lúc nào – dữ liệu cây gia phả, tệp phương tiện và tài khoản người dùng – để sao lưu hoặc chuyển sang máy chủ khác.

Bạn có thể xem trước quá trình nhập dưới dạng chạy thử trước khi bất kỳ dữ liệu nào được ghi, và có thể khôi phục bản sao lưu hoàn chỉnh vào cây.

<div style="clear:both;"></div>

## Sử dụng ở mọi nơi
<img src="/features/screenshots/mobile.png" alt="Cùng một trang người trên máy tính để bàn và điện thoại" width="400" class="align-right" />

### Hoạt động trên mọi thiết bị

Sử dụng Gramps Web trên mọi thiết bị có trình duyệt web: tải ảnh lên, tạo hoặc chỉnh sửa bản ghi, hoặc giới thiệu cây gia phả với người thân trong lần họp mặt gia đình tiếp theo.

Gramps Web là một ứng dụng web tiến bộ: cài đặt ứng dụng vào màn hình chính hoặc máy tính để bàn và ứng dụng sẽ hoạt động như một ứng dụng gốc. Trên máy tính để bàn, [phím tắt](../user-guide/shortcuts/) giúp bạn truy cập mọi nơi chỉ bằng vài lần nhấn phím – nhấn `?` để xem tất cả.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Menu lựa chọn ngôn ngữ" width="300" class="align-left" />

### Quốc tế hóa đầy đủ

Sử dụng giao diện bằng bất kỳ ngôn ngữ nào trong hơn 50 ngôn ngữ được cộng đồng Gramps dịch.

<div style="clear:both;"></div>

## Và còn nhiều hơn nữa

- **Thông báo và tác vụ nền** – quá trình nhập, xuất, tạo báo cáo và xây dựng lại chỉ mục chạy ở chế độ nền, với tiến trình và lỗi được tập hợp tại một nơi
- **Thẻ, dấu trang và lịch sử** – sắp xếp các đối tượng bằng thẻ mã màu và quay lại nội dung bạn đang làm
- **Chỉnh sửa hàng loạt** – chọn nhiều đối tượng trong chế độ xem danh sách để xóa cùng lúc hoặc hợp nhất các đối tượng trùng lặp
- **Chế độ xem danh sách có thể tùy chỉnh** – chọn các cột cần hiển thị và lọc theo văn bản, thẻ hoặc quyền riêng tư
- **Nhận dạng văn bản (OCR)** – trích xuất văn bản từ tài liệu đã quét trong thư viện phương tiện
- **Xác minh dữ liệu** – kiểm tra cây của bạn để phát hiện ngày tháng không hợp lý và các vấn đề dữ liệu khác
- **Lịch** – nhập ngày theo lịch Gregory, Julius, Do Thái, Cộng hòa Pháp, Ba Tư, Hồi giáo hoặc Thụy Điển
- **Tùy chỉnh theo ý bạn** – đặt tên riêng, màu chủ đề và văn bản, hình ảnh trang chủ cho trang của bạn

## Bản demo

Để đăng nhập vào bản demo, hãy sử dụng một trong các cặp tên người dùng/mật khẩu sau. Mỗi cặp đại diện cho một trong các vai trò người dùng trong Gramps Web.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

Bản demo được đặt lại sau mỗi hai giờ, vì vậy mọi thay đổi bạn thực hiện chỉ là tạm thời.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Đi đến trang đăng nhập bản demo</a>

### Lời cảm ơn

Bản demo được DigitalOcean hỗ trợ chu đáo.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="Huy hiệu giới thiệu DigitalOcean" /></a>
