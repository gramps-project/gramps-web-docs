---
title: Cài đặt / Thiết lập Gramps Web
description: 'Cách chọn phương thức sử dụng Gramps Web: tự lưu trữ trên phần cứng của bạn hoặc trên đám mây, hoặc đăng ký một phiên bản được lưu trữ.'
---

Phần này đề cập đến việc cài đặt và thiết lập Gramps Web, cũng như các tùy chọn khác để bắt đầu.

## Bắt đầu với Gramps Web

Gramps Web là một ứng dụng web chạy trên máy chủ và được truy cập thông qua trình duyệt web. Ứng dụng được thiết kế để cung cấp quyền truy cập qua internet cho những người dùng đã xác thực.

Nếu bạn muốn sử dụng Gramps Web cho dữ liệu nghiên cứu gia phả của mình, bạn phải chọn một trong các tùy chọn sau:

1. Tự lưu trữ trên phần cứng của bạn
2. Tự lưu trữ trên đám mây
3. Đăng ký một phiên bản được lưu trữ

Mặc dù tùy chọn đầu tiên mang lại cho bạn sự linh hoạt và quyền kiểm soát tối đa, nhưng tùy chọn này cũng có thể đòi hỏi kiến thức kỹ thuật.

:::tip
Một trong những nguyên tắc chính của Gramps Web là luôn trao quyền kiểm soát dữ liệu của chính mình cho người dùng, vì vậy việc di chuyển dữ liệu từ phiên bản này sang phiên bản khác rất đơn giản. Đừng lo lắng về việc bị ràng buộc sau khi đã chọn một trong các tùy chọn!
:::

## Tự lưu trữ trên phần cứng của bạn

Cách thuận tiện nhất để tự lưu trữ Gramps Web là thông qua Docker Compose. Chúng tôi cũng cung cấp các image Docker cho kiến trúc ARM, vì vậy bạn có thể chạy Gramps Web trên Raspberry Pi trong tầng hầm của mình.

Xem [Triển khai với Docker](../deployment/) để biết hướng dẫn thiết lập.


## Tự lưu trữ trên đám mây

Việc cài đặt Gramps Web có thể khó khăn hơn so với các ứng dụng web đơn giản khác và không tương thích với các nhà cung cấp "shared hosting" thông thường. Bạn có thể đăng ký một máy chủ ảo và cài đặt Gramps Web [theo cách thủ công](../deployment/).

Một tùy chọn đơn giản hơn là sử dụng image đám mây được cài đặt sẵn. Một ví dụ là [ứng dụng DigitalOcean 1-click](../digital_ocean/).

## Đăng ký một phiên bản được lưu trữ

Gramps Web được lưu trữ là cách dễ dàng nhất để bắt đầu sử dụng Gramps Web, vì bạn không cần cài đặt hoặc cấu hình.

Dưới đây là danh sách các nhà cung cấp dịch vụ lưu trữ chuyên dụng cho Gramps Web (cộng đồng mã nguồn mở Gramps không chịu trách nhiệm về các dịch vụ của họ):

- Grampshub ([www.grampshub.com](https://www.grampshub.com)), được cung cấp bởi một trong những cộng tác viên chính của Gramps Web

Nếu bạn sử dụng tùy chọn được lưu trữ cho Gramps Web, bạn có thể bỏ qua phần còn lại của mục này và chuyển ngay đến mục [Quản trị](../../administration/admin/).
