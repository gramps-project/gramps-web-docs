---
title: Sử dụng Trợ lý AI
description: Cách đặt câu hỏi cho trợ lý AI của Gramps Web về cây gia phả của bạn và để trợ lý đề xuất các thay đổi.
---

Chế độ xem **Trợ lý** trong Gramps Web (nếu được bật trong bản cài đặt của bạn) cho phép bạn truy cập trợ lý AI để trả lời các câu hỏi về cây gia phả của bạn.

:::caution
Cũng như mọi trợ lý AI, các câu trả lời có thể không chính xác. Hãy sử dụng các liên kết trong câu trả lời để kiểm tra những hồ sơ làm cơ sở cho câu trả lời đó.
:::

## Cách hoạt động

Trợ lý không biết trước về cây gia phả của bạn. Để trả lời một câu hỏi, mô hình ngôn ngữ lớn sẽ tra cứu những hồ sơ cần thiết, tương tự như cách bạn tự thực hiện:

- tìm kiếm trong cây bằng [tìm kiếm toàn văn](../search/),
- lọc người, sự kiện và gia đình theo các tiêu chí như tên, ngày tháng, địa điểm hoặc số con,
- tìm tổ tiên, hậu duệ và những người thân khác của một người, cùng với mối quan hệ của họ,
- đọc toàn bộ hồ sơ của người, gia đình, sự kiện, địa điểm và ghi chú.

Sau đó, trợ lý trả lời dựa trên các hồ sơ đã tìm thấy, kèm liên kết đến những hồ sơ đó. Trong khi hoạt động, các công cụ mà trợ lý đang sử dụng sẽ được hiển thị để bạn có thể theo dõi. Những câu hỏi mất nhiều thời gian hơn sẽ chạy ở chế độ nền – bạn có thể rời đi và quay lại sau.

Trợ lý chỉ trả lời dựa trên cây của bạn, không dựa trên kiến thức chung của mô hình ngôn ngữ – kể cả đối với những người nổi tiếng. Nếu cây không ghi lại thông tin nào đó, trợ lý sẽ nói rõ điều này và đề cập đến thông tin liên quan mà nó tìm thấy, chẳng hạn trong một ghi chú. Trợ lý chỉ nhìn thấy những gì bạn được phép xem: các liên kết đến hồ sơ riêng tư sẽ được hiển thị dưới dạng văn bản thuần túy đối với những người dùng không thể xem chúng.

Các câu hỏi tiếp theo vẫn giữ ngữ cảnh của những câu hỏi trước đó trong cùng một cuộc trò chuyện, vì vậy bạn có thể hỏi "Và ông ấy qua đời khi nào?" sau khi hỏi về một người.

## Bạn có thể hỏi gì

- **Thông tin về người**: "Mary Smith sinh khi nào?" hoặc "Các con của John Doe tên là gì?"
- **Người thân**: "Ông bà của Jane Smith là ai?" hoặc "Những hậu duệ nào của Johann Meyer đã di cư đến Mỹ?"
- **Tìm kiếm theo tiêu chí**: "Ai sinh ở London sau năm 1850?", "Liệt kê các cuộc hôn nhân từ năm 1920 đến năm 1950", hoặc "Những cặp vợ chồng nào có từ năm người con trở lên?"
- **Địa điểm**: "Những sự kiện nào đã xảy ra ở Paris?" hoặc "Ai sinh ở Đan Mạch?" – các địa điểm nằm trong một địa điểm lớn hơn cũng được bao gồm.
- **Ghi chú**: "Các ghi chú nói gì về trang trại của gia đình Meyer?"

Những câu hỏi cần toàn bộ cây cùng lúc, chẳng hạn như "Tên riêng phổ biến nhất là gì?", sẽ hoạt động kém hiệu quả hơn, vì mỗi lần tra cứu trợ lý chỉ nhìn thấy một số lượng hồ sơ giới hạn.

## Hỏi về hình ảnh

Nếu quản trị viên máy chủ đã bật tính năng này, lời nhắc sẽ có một nút để đính kèm hình ảnh. Bạn cũng có thể dán một hình ảnh hoặc thả các tệp hình ảnh vào lời nhắc. Có thể đính kèm tối đa bốn hình ảnh cho một câu hỏi, chẳng hạn như bản quét của một hồ sơ nhà thờ để hỏi "Ai được nhắc đến trong mục này và họ có trong cây của tôi không?"

Hình ảnh chỉ được gửi cùng với câu hỏi mà chúng được đính kèm. Các câu hỏi tiếp theo có thể tham chiếu đến những gì trợ lý đã nói về chúng, nhưng không thể tham chiếu trực tiếp đến bản thân hình ảnh, vì vậy hãy đính kèm lại hình ảnh nếu cần. Nếu cây của bạn có giới hạn về việc sử dụng AI, mỗi hình ảnh sẽ được tính như một câu hỏi bổ sung.

## Cho phép trợ lý thay đổi cây của bạn

Nếu quản trị viên máy chủ đã bật tính năng này, biên tập viên, chủ sở hữu và quản trị viên có thể yêu cầu trợ lý thay đổi cây, chẳng hạn như "Thêm lễ rửa tội vào ngày 3 tháng 5 năm 1802 tại St. Mary's cho Johann Meyer" hoặc "Sửa năm sinh của Anna Smith, phải là năm 1871".

Trợ lý không bao giờ tự ý thay đổi bất kỳ điều gì. Trợ lý trả lời bằng thẻ **Các thay đổi được đề xuất**, liệt kê mọi hồ sơ mà trợ lý sẽ thêm, chỉnh sửa hoặc xóa, với các giá trị cũ bị gạch ngang và các giá trị mới được đánh dấu nổi bật. Không có gì xảy ra cho đến khi bạn nhấp vào **Áp dụng**. Sau đó, các thay đổi được thực hiện trong một bước duy nhất và bạn có thể hoàn tác chúng như mọi chỉnh sửa khác, từ thông báo xuất hiện hoặc trong [lịch sử sửa đổi](../revisions/).

Hãy kiểm tra cẩn thận một đề xuất trước khi áp dụng – đặc biệt là kiểm tra xem trợ lý đã chọn đúng người chưa và có thêm một hồ sơ mới (chẳng hạn như địa điểm hoặc nguồn) vốn đã tồn tại trong cây của bạn nhưng dưới một tên hơi khác hay không. Nếu một đề xuất chưa hoàn toàn chính xác, hãy nói rõ cần thay đổi điều gì, rồi trợ lý sẽ đề xuất lại.

Sau khi một đề xuất đã được áp dụng, các đề xuất cũ hơn trong cùng cuộc trò chuyện sẽ không thể được áp dụng nữa, vì chúng được tạo cho phiên bản cây trước đó. Điều tương tự cũng xảy ra nếu một trong các hồ sơ bị ảnh hưởng đã được thay đổi trong thời gian đó.

## Mẹo đặt câu hỏi

- **Nêu rõ tên người.** Trợ lý không biết bạn là ai hoặc người gốc của bạn là ai, vì vậy thay vì hỏi "bà tôi", hãy hỏi về "bà của Anna Smith (sinh năm 1950)". Bạn cũng có thể sử dụng ID Gramps, ví dụ: "các con của I0042".
- **Hãy cụ thể** khi tên phổ biến: "John Smith sinh năm 1850 ở Boston kết hôn khi nào?" sẽ tốt hơn "John Smith kết hôn khi nào?"
- **Sử dụng ngôn ngữ của bạn.** Bạn có thể hỏi bằng ngôn ngữ của mình và nhận câu trả lời bằng cùng ngôn ngữ đó.
- **Hỏi lại theo cách khác** nếu câu trả lời có vẻ chưa đầy đủ – chẳng hạn bằng cách nêu địa điểm hoặc khoảng thời gian mà bạn quan tâm.

:::tip
Vui lòng chia sẻ trải nghiệm của bạn về những điều hiệu quả và không hiệu quả với cộng đồng.
:::
