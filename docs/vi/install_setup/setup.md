---
title: Cài đặt / Thiết lập Gramps Web
description: 'Cách chọn phương thức sử dụng Gramps Web: đăng ký một phiên bản được lưu trữ hoặc tự lưu trữ trên phần cứng của bạn hay trên đám mây.'
---

Phần này đề cập đến việc cài đặt và thiết lập Gramps Web, cũng như các tùy chọn khác để bắt đầu.

## Bắt đầu với Gramps Web

Gramps Web là một ứng dụng web chạy trên máy chủ và được truy cập thông qua trình duyệt web. Ứng dụng này được thiết kế để cung cấp quyền truy cập qua internet cho những người dùng đã xác thực.

Nếu bạn muốn sử dụng Gramps Web cho dữ liệu nghiên cứu gia phả của mình, bạn phải chọn một trong các tùy chọn sau:

| Tùy chọn | Thiết lập kỹ thuật | Phù hợp với |
|--------|-----------------|--------------|
| [Đăng ký một phiên bản được lưu trữ](#sign-up-for-a-hosted-instance) | Không cần | Bất kỳ ai muốn bắt đầu ngay mà không cần vận hành máy chủ |
| [Tự lưu trữ trên đám mây](#self-host-in-the-cloud) | Một phần | Người dùng muốn có máy chủ riêng nhưng không muốn có phần cứng riêng |
| [Tự lưu trữ trên phần cứng của bạn](#self-host-on-your-own-hardware) | Nhiều nhất | Người dùng quen thuộc với Docker, muốn có sự linh hoạt và quyền kiểm soát tối đa |

Tất cả các tùy chọn đều chạy cùng một phần mềm nguồn mở – không có phiên bản trả phí.

:::tip
Một trong những nguyên tắc chính của Gramps Web là luôn trao quyền kiểm soát dữ liệu của mình cho người dùng, vì vậy việc di chuyển dữ liệu từ phiên bản này sang phiên bản khác rất đơn giản. Bạn không cần lo lắng về việc bị khóa vào một tùy chọn sau khi đã chọn!
:::

## Đăng ký một phiên bản được lưu trữ

Gramps Web được lưu trữ là cách dễ nhất để bắt đầu với Gramps Web, vì bạn không cần cài đặt hay cấu hình.
Nhà cung cấp vận hành máy chủ, cài đặt các bản cập nhật và thực hiện sao lưu; bạn chỉ cần một trình duyệt web.

Các phiên bản Gramps Web được lưu trữ do [Grampshub](https://www.grampshub.com) cung cấp, đây là một dịch vụ lưu trữ có tính phí do David Straub, nhà phát triển chính của Gramps Web, vận hành.
Grampshub tài trợ cho một phần cơ sở hạ tầng của dự án và đóng góp vào quá trình phát triển dự án; xem [Cách Grampshub hỗ trợ Gramps Web](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
Cộng đồng nguồn mở Gramps không chịu trách nhiệm đối với các dịch vụ này.

Nếu bạn sử dụng tùy chọn Gramps Web được lưu trữ, bạn có thể bỏ qua phần còn lại của mục này và chuyển ngay đến mục [Quản trị](../../administration/admin/).

## Tự lưu trữ trên đám mây

Cách đơn giản nhất để chạy Gramps Web trên máy chủ đám mây của bạn là sử dụng một image đám mây được cài đặt sẵn, chẳng hạn như [ứng dụng 1-click của DigitalOcean](../digital_ocean/).
Ứng dụng này thiết lập máy chủ cho bạn, nhưng bạn chịu trách nhiệm cập nhật và sao lưu.

Ngoài ra, bạn có thể thuê bất kỳ máy chủ ảo nào và cài đặt Gramps Web bằng Docker Compose, như mô tả trong [Triển khai bằng Docker](../deployment/).

:::note
Gramps Web chạy trên một máy chủ riêng và không tương thích với các dịch vụ “shared hosting” thông thường dành cho website.
:::

## Tự lưu trữ trên phần cứng của bạn

Gramps Web chạy trên bất kỳ máy tính nào có thể chạy Docker, bao gồm cả Raspberry Pi trong tầng hầm nhà bạn, vì chúng tôi cũng cung cấp các image Docker cho kiến trúc ARM.
Bạn cài đặt ứng dụng bằng Docker Compose và tự chịu trách nhiệm cập nhật, sao lưu cũng như giúp ứng dụng có thể truy cập từ internet.

Xem [Triển khai bằng Docker](../deployment/) để biết hướng dẫn thiết lập.
