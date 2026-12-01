---
title: Tìm kiếm
description: Cách tìm người, địa điểm, nguồn và các bản ghi khác bằng tính năng tìm kiếm toàn văn của Gramps Web, cùng cú pháp tìm kiếm.
---

Bạn có thể truy cập trang tìm kiếm bằng cách nhấp vào biểu tượng kính lúp trên thanh ứng dụng phía trên hoặc nhấn `s` [phím tắt](../shortcuts/).

## Tìm kiếm toàn văn

Nhập truy vấn vào trường tìm kiếm. Kết quả xuất hiện khi bạn nhập, bắt đầu từ ký tự thứ hai; hãy nhấn Enter để tìm kiếm một ký tự. Gramps Web tìm kiếm trên tất cả các loại đối tượng – người, gia đình, sự kiện, địa điểm, nguồn, trích dẫn, kho lưu trữ, ghi chú và phương tiện – rồi trả về các kết quả phù hợp được xếp hạng theo mức độ liên quan. Để xóa tìm kiếm, hãy nhấp vào nút xóa trong trường hoặc nhấn Escape.

Mỗi kết quả hiển thị loại đối tượng, tên và một số chi tiết, chẳng hạn như ngày sinh và ngày mất của một người, hôn nhân của một gia đình, tác giả của một nguồn hoặc dòng đầu tiên của một ghi chú. Nhấp vào bất kỳ kết quả nào để mở trang chi tiết tương ứng.

## Cú pháp tìm kiếm

- **Tất cả các từ phải khớp.** `Müller Berlin` tìm các đối tượng chứa cả hai từ.
- **`or`** tìm các đối tượng chứa một trong hai từ, ví dụ: `Meyer or Maier`. Bạn cũng có thể nhập `and` giữa các từ, nhưng điều này không tạo ra khác biệt.
- `or` áp dụng cho các từ ngay cạnh nó: `Meyer or Maier Berlin` có nghĩa là "(Meyer or Maier) and Berlin". Không hỗ trợ dấu ngoặc đơn.
- **Dấu ngoặc kép** khớp với một cụm từ, tức là các từ theo đúng thứ tự này: `"Johann Georg"`.
- **Ký tự đại diện:** dấu `*` ở cuối khớp với mọi phần kết thúc, ví dụ `Mey*` khớp với "Meyer", "Meyers", "Meyerhofer", v.v. Cách này cũng áp dụng cho các cụm từ: `"Johann Georg"*`.
- **Từ cuối cùng được hoàn tất.** Nếu truy vấn kết thúc bằng một chữ cái hoặc chữ số, từ đó được tìm kiếm như thể kết thúc bằng `*`, vì vậy `Anna Smi` đã có thể tìm thấy "Anna Smith". Để tìm chính xác từ cuối cùng, hãy kết thúc truy vấn bằng một dấu cách hoặc đặt từ đó trong dấu ngoặc kép. Điều tương tự cũng áp dụng cho các hộp tìm kiếm của bộ chọn đối tượng và [bản đồ](../map/#search).
- `or` và `and` được nhận diện ở mọi kiểu chữ. Để tìm chính từ đó, hãy đặt nó trong dấu ngoặc kép.
- Không thể loại trừ từ; không có toán tử "not".

## Tìm kiếm được những gì

- Không cần khớp dấu: "Müller" cũng tìm thấy "Muller", và "muller" tìm thấy "Müller".
- Các gia đình và sự kiện cũng được tìm thấy theo tên của những người thuộc chúng, ví dụ: "Müller" tìm thấy các gia đình và sự kiện của tất cả những người có tên Müller. Các kết quả này được xếp hạng thấp hơn các kết quả khớp trực tiếp.
- Các loại tiêu chuẩn được tìm thấy theo tên của chúng trong ngôn ngữ giao diện của bạn, ví dụ: "Taufe" tìm thấy các lễ rửa tội trong giao diện tiếng Đức.
- Dấu gạch dưới phân tách các từ, vì vậy "microfilm" tìm thấy một tệp phương tiện có tên `scanned_microfilm.png`.
- Người dùng không thể xem các bản ghi riêng tư sẽ không tìm thấy đối tượng thông qua thông tin riêng tư, chẳng hạn như một gia đình thông qua tên của một thành viên riêng tư.

## Lọc theo loại đối tượng

Bên dưới trường tìm kiếm, các nút bật/tắt cho từng loại đối tượng (Người, Gia đình, Sự kiện, Địa điểm, …) cho phép bạn thu hẹp kết quả xuống một hoặc nhiều loại cụ thể. Theo mặc định, tất cả các loại đều được tìm kiếm. Việc kích hoạt một hoặc nhiều nút bật/tắt sẽ giới hạn kết quả chỉ ở những loại đó.
