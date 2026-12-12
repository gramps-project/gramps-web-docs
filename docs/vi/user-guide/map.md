---
title: Bản đồ
description: Cách khám phá các địa điểm trong cây gia phả của bạn trên bản đồ Gramps Web, với bản đồ lịch sử, lớp phủ tùy chỉnh và thanh trượt thời gian.
---

Trang Bản đồ hiển thị tất cả địa điểm trong cây gia phả của bạn dưới dạng các điểm đánh dấu tương tác trên bản đồ địa lý. Bạn có thể truy cập trang này từ thanh bên.

## Điểm đánh dấu địa điểm

Chỉ những địa điểm có tọa độ GPS được lưu trong cơ sở dữ liệu Gramps mới được hiển thị trên bản đồ. Các địa điểm không có tọa độ sẽ bị bỏ qua mà không có thông báo. Bạn có thể thiết lập tọa độ GPS trên trang chi tiết địa điểm (chỉnh sửa địa điểm và điền vào các trường vĩ độ và kinh độ).

:::tip
Nếu nhiều địa điểm của bạn không xuất hiện trên bản đồ, hãy mở trang chi tiết địa điểm và kiểm tra xem vĩ độ và kinh độ đã được thiết lập chưa. Bạn có thể thêm hoặc sửa tọa độ trực tiếp từ chế độ chỉnh sửa địa điểm.
:::

Mỗi địa điểm có tọa độ được hiển thị dưới dạng một điểm đánh dấu. Khi nhấp vào một điểm đánh dấu, một thẻ tóm tắt sẽ mở ra, hiển thị tên địa điểm cùng các sự kiện và người được liên kết với địa điểm đó. Nhấp vào tên địa điểm trong thẻ để mở trang chi tiết đầy đủ của địa điểm.

## Tìm kiếm

Ô tìm kiếm ở góc trên bên trái của bản đồ sẽ tìm kiếm ngay khi bạn nhập và nhóm các kết quả dưới ba tiêu đề:

- **Địa điểm** – các địa điểm trong cây gia phả của bạn. Chọn một địa điểm sẽ di chuyển bản đồ đến đó và làm nổi bật điểm đánh dấu của địa điểm.
- **Người** – những người trong cây gia phả của bạn. Chọn một người sẽ chuyển bản đồ sang chế độ xem người được mô tả [bên dưới](#following-a-person-across-the-map).
- **Bên ngoài** – các vị trí từ [OpenStreetMap](https://www.openstreetmap.org/), ở bất kỳ đâu trên thế giới. Chọn một vị trí chỉ đơn giản là di chuyển và phóng to bản đồ đến vị trí đó; thao tác này không lọc hoặc thay đổi các địa điểm trong cây gia phả của bạn.

Các kết quả bên ngoài cũng hữu ích khi thêm tọa độ cho một địa điểm: bạn có thể tra cứu vị trí tại đây để xem vị trí đó ở đâu trước khi nhập vĩ độ và kinh độ.

## Theo dõi một người trên bản đồ

Chọn một người – từ ô tìm kiếm của bản đồ hoặc bằng nút **Mở trong bản đồ** trên trang chi tiết của một người – sẽ hiển thị các địa điểm liên kết với những sự kiện của người đó – bao gồm cả các sự kiện của gia đình họ, chẳng hạn như hôn nhân – được nối với nhau bằng các đường theo thứ tự thời gian. Các mũi tên nhỏ dọc theo mỗi đường cho biết hướng di chuyển, vì vậy bạn có thể theo dõi cuộc đời của một người từ khi sinh ra đến khi qua đời trên bản đồ.

**Tổ tiên** trong thẻ của người đó sẽ thêm các sự kiện của tất cả tổ tiên của họ.

Các địa điểm trên trang chi tiết địa điểm cũng có nút **Mở trong bản đồ**, nút này sẽ mở bản đồ với tâm là địa điểm đó.

## Thanh trượt thời gian

Thanh trượt thời gian ở cuối trang lọc các điểm đánh dấu địa điểm được hiển thị dựa trên năm của các sự kiện liên quan:

- Kéo nút điều khiển để chọn một năm.
- Chỉ những địa điểm được liên kết với các sự kiện diễn ra trong khoảng thời gian đã chọn mới được hiển thị.
- Sử dụng tính năng này để theo dõi nơi tổ tiên của bạn từng sinh sống tại một thời điểm cụ thể trong lịch sử.

## Lớp bản đồ

Nút chuyển đổi lớp (biểu tượng các lớp xếp chồng, ở góc dưới bên trái) cho phép bạn chọn giữa hai bản đồ cơ sở. Bên dưới chúng, nút này liệt kê các lớp bản đồ của riêng bạn trong mục "Bản đồ của bạn" (xem [Lớp phủ bản đồ tùy chỉnh](#custom-map-overlays) và [Tệp bản đồ của địa điểm](#map-files-of-places)) cùng lớp [Tòa nhà Wikidata](#wikidata-buildings) trong mục "Bên ngoài"; bạn có thể bật và tắt từng lớp.

Nhãn của cả hai bản đồ cơ sở được hiển thị bằng ngôn ngữ bạn đã chọn trong Gramps Web nếu dữ liệu bản đồ có tên bằng ngôn ngữ đó, và bằng tên địa phương trong các trường hợp khác.

### Bản đồ cơ sở

Lớp mặc định, được cung cấp bởi [OpenFreeMap](https://openfreemap.org) (kiểu Liberty cho chế độ sáng, kiểu tối cho chế độ tối). Đây là bản đồ đa dụng hiện đại, phù hợp để xác định vị trí các địa điểm.

### Bản đồ lịch sử

Chuyển bản đồ cơ sở sang [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM), một dự án do cộng đồng xây dựng, lập bản đồ thế giới như đã tồn tại tại các thời điểm khác nhau – bạn có thể hình dung đây là phiên bản lịch sử tương ứng của OpenStreetMap.

Khi lớp Bản đồ lịch sử đang hoạt động, thanh trượt thời gian cũng lọc chính các ô bản đồ: OHM hiển thị bản đồ như nó xuất hiện vào năm đã chọn, vì vậy các đường biên lịch sử, tên địa điểm và đặc điểm địa lý được hiển thị thay cho những thông tin hiện đại. Điều này giúp bạn xem cả vị trí của tổ tiên và bối cảnh địa lý, chính trị đương thời trong cùng một chế độ xem.

:::note
Mức độ bao phủ của OpenHistoricalMap thay đổi tùy theo khu vực và thời kỳ. Những khu vực hoặc thời đại có ít đóng góp có thể chỉ hiển thị chi tiết lịch sử hạn chế. Nếu bạn nhận thấy dữ liệu lịch sử bị thiếu hoặc không chính xác, hãy cân nhắc [đóng góp cho OpenHistoricalMap](https://www.openhistoricalmap.org) – đây là một dự án cộng đồng mở mà bất kỳ ai cũng có thể chỉnh sửa.
:::

## Lớp phủ bản đồ tùy chỉnh

Ngoài các lớp bản đồ cơ sở tích hợp sẵn, bạn có thể biến bất kỳ hình ảnh bản đồ lịch sử được quét nào – được lưu trữ trong Gramps dưới dạng đối tượng **Phương tiện** – thành một lớp phủ tùy chỉnh được định vị trên bản đồ trực tiếp. Tính năng này hữu ích cho các bản quét sơ đồ thành phố cũ, bản đồ giáo xứ hoặc bản đồ bất động sản mà bạn muốn so sánh trực tiếp với địa lý hiện đại hoặc lịch sử.

### Gắn tọa độ địa lý cho hình ảnh

1. Mở đối tượng phương tiện chứa hình ảnh bản đồ được quét và chuyển sang chế độ chỉnh sửa.
2. Mở thẻ "Bản đồ" và nhấp vào **Chỉnh sửa tọa độ**. Thao tác này mở hộp thoại gắn tọa độ địa lý với hình ảnh bên cạnh bản đồ.
3. Nhấp vào **Chọn một điểm trên bản đồ**, sau đó nhấp vào vị trí trên bản đồ tương ứng với một điểm trên hình ảnh. Hình ảnh được đặt lên bản đồ lần đầu ngay khi một điểm được chọn.
4. Sử dụng thanh trượt **Tỷ lệ** để thay đổi kích thước hình ảnh và thanh trượt **Độ mờ** để nhìn thấy bản đồ cơ sở xuyên qua hình ảnh trong khi định vị.
5. Nhấp vào **Căn chỉnh hình ảnh** và nhấp lại vào bản đồ để dịch chuyển hình ảnh sao cho điểm đã ghim khớp chính xác.
6. Lặp lại các bước điều chỉnh tỷ lệ, độ mờ và căn chỉnh cho đến khi hình ảnh khớp với địa lý bên dưới, sau đó lưu lại.

Ở phía sau, thao tác này lưu tọa độ các góc của hình ảnh trong thuộc tính `map:bounds` trên đối tượng phương tiện.

### Xem lớp phủ trên trang Bản đồ

Sau khi một đối tượng phương tiện được gắn tọa độ địa lý theo cách này, đối tượng đó sẽ tự động khả dụng dưới dạng một lớp có thể bật tắt trên trang Bản đồ. Mở nút chuyển đổi lớp (biểu tượng các lớp xếp chồng, ở góc dưới bên trái) để hiển thị hoặc ẩn từng lớp phủ độc lập với bản đồ cơ sở. Các lớp phủ được liệt kê theo tiêu đề của đối tượng phương tiện.

Mỗi lớp phủ có một thanh trượt độ mờ bên dưới tên, cho phép bạn nhìn thấy bản đồ cơ sở xuyên qua lớp phủ.

## Tệp bản đồ của địa điểm

Địa điểm có thể có các tệp bản đồ được đính kèm dưới dạng đối tượng phương tiện – chẳng hạn như ranh giới của một giáo xứ, một quận hoặc một điền trang, hay một tuyến đường. Các định dạng được hỗ trợ là KML (`.kml`), GeoJSON (`.geojson`) và GPX (`.gpx`).

Khi bạn chọn một địa điểm trên bản đồ, các tệp bản đồ của địa điểm đó sẽ được vẽ chồng lên bản đồ, sử dụng màu được lưu trong tệp nếu tệp có thông tin màu. Tính năng này cũng hoạt động với các địa điểm không có tọa độ: khi đó bản đồ sẽ phóng to đến khu vực được các tệp bao phủ. Trong khi địa điểm được chọn, các tệp của địa điểm sẽ được liệt kê trong nút chuyển đổi lớp dưới mục "Bản đồ của bạn", nơi bạn có thể tắt từng tệp.

Để thêm tệp bản đồ vào một địa điểm, hãy thêm tệp đó vào thư viện của địa điểm giống như bất kỳ [tệp phương tiện](../media/) nào khác.

## Tòa nhà Wikidata

Lớp "Tòa nhà Wikidata" hiển thị các tòa nhà được ghi lại trong [Wikidata](https://www.wikidata.org/), chẳng hạn như nhà thờ, trang trại hoặc nhà phố. Lớp này bị tắt theo mặc định và có thể được bật trong nút chuyển đổi lớp dưới mục "Bên ngoài". Các tòa nhà chỉ được hiển thị khi bản đồ được phóng đủ lớn. Khi thanh trượt thời gian hoạt động, chỉ những tòa nhà tồn tại tại thời điểm đã chọn mới được hiển thị.

Nhấp vào một tòa nhà để xem thông tin chi tiết từ Wikidata, chẳng hạn như thời điểm tòa nhà được xây dựng hoặc phá dỡ, địa chỉ, người cư trú và chủ sở hữu.

### Lưu một tòa nhà dưới dạng địa điểm

Những người dùng có thể thêm đối tượng sẽ thấy nút **Lưu dưới dạng địa điểm** trong thông tin chi tiết của tòa nhà. Nút này mở biểu mẫu tạo địa điểm mới, được điền sẵn tên của tòa nhà bằng ngôn ngữ của bạn, loại địa điểm (`Farm` cho trang trại, nếu không thì là `Building`), tọa độ và liên kết đến mục Wikidata. Hoàn tất biểu mẫu, chẳng hạn bằng cách chọn địa điểm bao quanh, rồi lưu lại.

Nếu một địa điểm trong cây gia phả của bạn nằm cùng vị trí với tòa nhà, nút này sẽ có nhãn **Mở địa điểm đã lưu** và hiển thị địa điểm đó.

:::note
Quản trị viên máy chủ có thể xóa lớp Tòa nhà Wikidata bằng tùy chọn `mapWikidata` trong [cấu hình frontend](../../install_setup/frontend-config/).
:::
