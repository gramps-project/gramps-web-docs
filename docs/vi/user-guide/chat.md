---
title: Sử dụng Trợ lý AI
description: Cách đặt câu hỏi cho trợ lý AI của Gramps Web về cây gia phả của bạn hoặc về Gramps Web, và để trợ lý đề xuất các thay đổi.
---

Chế độ xem **Trợ lý** trong Gramps Web (nếu được bật trong cài đặt của bạn) cho phép bạn truy cập trợ lý AI trả lời các câu hỏi về cây gia phả của bạn – cũng như về cách sử dụng Gramps Web.

:::caution
Cũng như mọi trợ lý AI, câu trả lời có thể không chính xác. Hãy sử dụng các liên kết trong câu trả lời để kiểm tra những hồ sơ mà câu trả lời dựa trên đó.
:::

## Cách thức hoạt động

Trợ lý không biết trước về cây của bạn. Để trả lời một câu hỏi, mô hình ngôn ngữ lớn sẽ tra cứu những hồ sơ cần thiết, tương tự như cách bạn tự thực hiện:

- tìm kiếm trong cây bằng [tìm kiếm toàn văn](../search/),
- lọc người, sự kiện và gia đình theo các tiêu chí như tên, ngày tháng, địa điểm hoặc số con,
- tìm tổ tiên, hậu duệ và những người thân khác của một người, cùng mối quan hệ của họ,
- đọc toàn bộ hồ sơ của người, gia đình, sự kiện, địa điểm và ghi chú.

Sau đó, trợ lý trả lời dựa trên những hồ sơ đã tìm thấy, kèm liên kết đến các hồ sơ đó. Trong khi làm việc, các công cụ mà trợ lý đang sử dụng sẽ được hiển thị để bạn có thể theo dõi. Những câu hỏi mất nhiều thời gian hơn sẽ chạy trong nền – bạn có thể điều hướng sang nơi khác rồi quay lại.

Trợ lý chỉ trả lời các câu hỏi về gia đình của bạn dựa trên cây của bạn, không dựa trên kiến thức chung của mô hình ngôn ngữ – kể cả khi câu hỏi liên quan đến những người nổi tiếng. Nếu cây không ghi lại thông tin nào đó, trợ lý sẽ nói rõ, đồng thời đề cập đến thông tin liên quan mà nó tìm thấy, chẳng hạn trong một ghi chú. Trợ lý chỉ thấy những gì bạn được phép xem: các liên kết đến hồ sơ riêng tư sẽ được hiển thị dưới dạng văn bản thuần túy đối với người dùng không thể xem chúng.

Các câu hỏi tiếp theo sẽ duy trì ngữ cảnh của những câu hỏi trước trong cùng một cuộc trò chuyện, vì vậy bạn có thể hỏi "Và ông ấy qua đời khi nào?" sau khi hỏi về một người.

## Bạn có thể hỏi gì

- **Thông tin về người**: "Mary Smith sinh khi nào?" hoặc "Các con của John Doe tên là gì?"
- **Họ hàng**: "Ông bà của Jane Smith là ai?" hoặc "Những hậu duệ nào của Johann Meyer đã di cư đến Mỹ?"
- **Tìm kiếm theo tiêu chí**: "Ai sinh ở London sau năm 1850?", "Liệt kê các cuộc hôn nhân từ năm 1920 đến năm 1950", hoặc "Những cặp vợ chồng nào có từ năm người con trở lên?"
- **Địa điểm**: "Những sự kiện nào đã diễn ra ở Paris?" hoặc "Ai sinh ở Đan Mạch?" – các địa điểm nằm trong một địa điểm lớn hơn cũng được bao gồm.
- **Ghi chú**: "Các ghi chú nói gì về trang trại của gia đình Meyer?"

Những câu hỏi cần toàn bộ cây cùng lúc, chẳng hạn như "Tên thường dùng nhất là gì?", sẽ cho kết quả kém hiệu quả hơn, vì trợ lý chỉ thấy một số lượng hồ sơ giới hạn trong mỗi lần tra cứu.

## Các câu hỏi về Gramps Web

Bạn cũng có thể hỏi cách thực hiện một việc gì đó trong Gramps Web, chẳng hạn như "Làm cách nào để hợp nhất hai người?" hoặc "Làm cách nào để đặt một người ở chế độ riêng tư?". Với những câu hỏi như vậy, trợ lý sẽ đọc tài liệu này thay vì cây của bạn và liên kết đến trang mà câu trả lời dựa trên đó. Trợ lý cũng cho bạn biết nếu một tính năng yêu cầu vai trò mà bạn không có hoặc phải được quản trị viên máy chủ bật. Tính năng này hoạt động trừ khi quản trị viên máy chủ đã tắt nó.

## Hỏi về hình ảnh

Nếu quản trị viên máy chủ đã bật tính năng này, lời nhắc sẽ có một nút để đính kèm hình ảnh. Bạn cũng có thể dán một hình ảnh hoặc thả các tệp hình ảnh vào lời nhắc. Có thể đính kèm tối đa bốn hình ảnh cho một câu hỏi, chẳng hạn như bản quét của một hồ sơ nhà thờ để hỏi "Ai được đề cập trong mục này và họ có trong cây của tôi không?"

Hình ảnh chỉ được gửi cùng với câu hỏi mà chúng được đính kèm. Các câu hỏi tiếp theo có thể tham chiếu đến điều trợ lý đã nói về chúng, nhưng không thể tham chiếu đến chính các hình ảnh, vì vậy hãy đính kèm lại nếu cần. Nếu cây của bạn có giới hạn về việc sử dụng AI, mỗi hình ảnh sẽ được tính như một câu hỏi bổ sung.

## Cho phép trợ lý thay đổi cây của bạn

Nếu quản trị viên máy chủ đã bật tính năng này, biên tập viên, chủ sở hữu và quản trị viên có thể yêu cầu trợ lý thay đổi cây, chẳng hạn như "Thêm lễ rửa tội vào ngày 3 tháng 5 năm 1802 tại St. Mary's cho Johann Meyer" hoặc "Sửa năm sinh của Anna Smith, phải là năm 1871".

Trợ lý không bao giờ tự ý thay đổi bất cứ điều gì. Trợ lý sẽ trả lời bằng một thẻ **Các thay đổi được đề xuất**, liệt kê mọi hồ sơ mà trợ lý sẽ thêm, chỉnh sửa hoặc xóa, với các giá trị cũ bị gạch ngang và các giá trị mới được đánh dấu. Chưa có gì xảy ra cho đến khi bạn nhấp vào **Áp dụng**. Sau đó, các thay đổi sẽ được thực hiện trong một bước và bạn có thể hoàn tác chúng như mọi chỉnh sửa khác, từ thông báo xuất hiện hoặc trong [lịch sử sửa đổi](../revisions/).

Hãy kiểm tra cẩn thận một đề xuất trước khi áp dụng – đặc biệt là đảm bảo trợ lý đã chọn đúng người và không thêm một hồ sơ mới (chẳng hạn như địa điểm hoặc nguồn) đã tồn tại trong cây của bạn dưới một tên hơi khác. Nếu một đề xuất chưa hoàn toàn chính xác, hãy cho biết cần thay đổi điều gì và trợ lý sẽ đề xuất lại.

Sau khi một đề xuất đã được áp dụng, các đề xuất cũ hơn trong cùng cuộc trò chuyện sẽ không thể được áp dụng nữa, vì chúng được tạo cho phiên bản cây trước đó. Điều tương tự cũng xảy ra nếu một trong các hồ sơ bị ảnh hưởng đã được thay đổi trong thời gian đó.

## Mẹo đặt câu hỏi

- **Nêu tên những người.** Bạn có thể hỏi về "bà của tôi" nếu chủ sở hữu cây đã [liên kết tài khoản của bạn với một người](../../administration/users/#edit-a-user) trong cây (Gramps Web API 3.27 trở lên). Nếu không, trợ lý không biết bạn là ai, ngay cả khi bạn đã chọn một Người trong nhà, vì vậy hãy hỏi về "bà của Anna Smith (sinh năm 1950)". Bạn cũng có thể sử dụng ID Gramps, ví dụ: "các con của I0042".
- **Cụ thể** khi tên phổ biến: "John Smith sinh năm 1850 ở Boston kết hôn khi nào?" sẽ tốt hơn "John Smith kết hôn khi nào?"
- **Sử dụng ngôn ngữ của bạn.** Bạn có thể hỏi bằng ngôn ngữ của mình và nhận câu trả lời bằng cùng ngôn ngữ đó.
- **Hỏi lại theo cách khác** nếu câu trả lời có vẻ chưa đầy đủ – chẳng hạn bằng cách nêu địa điểm hoặc khoảng thời gian mà bạn quan tâm.

:::tip
Hãy chia sẻ trải nghiệm của bạn về những điều hiệu quả và không hiệu quả với cộng đồng.
:::
