---
title: Thiết lập phát triển frontend
description: Cách thiết lập môi trường phát triển cho frontend Gramps Web và chạy máy chủ phát triển của frontend.
---

Trang này mô tả các bước cần thiết để bắt đầu phát triển frontend. 

## Điều kiện tiên quyết

Thiết lập phát triển được khuyến nghị sử dụng Visual Studio Code cùng với devcontainer. Phương pháp này sẽ tạo một môi trường phát triển được cấu hình sẵn với tất cả công cụ bạn cần.

Xem [Thiết lập phát triển backend](../../backend/setup/#prerequisites) để biết các điều kiện tiên quyết cần thiết.

## Bắt đầu

1. Mở [kho lưu trữ frontend Gramps Web](https://github.com/gramps-project/gramps-web) và nhấp vào "fork"
2. Sao chép kho lưu trữ bạn đã fork vào máy cục bộ bằng Git
3. Mở kho lưu trữ đã sao chép trong Visual Studio Code. Khi được nhắc, hãy chọn "Reopen in Container" hoặc mở bảng lệnh theo cách thủ công (Ctrl+Shift+P hoặc Cmd+Shift+P) và chọn "Dev Containers: Rebuild and Reopen in Container".
4. Chờ dev container xây dựng và khởi động. Quá trình này có thể mất vài phút, đặc biệt là trong lần đầu tiên.


## Chạy máy chủ phát triển frontend

Để chạy máy chủ phát triển frontend và xem trước ảnh hưởng của các thay đổi trong trình duyệt, bạn có thể sử dụng các tác vụ được xác định trước trong dev container.

Để thực hiện việc này, trước tiên bạn cần khởi động một phiên bản của [backend Gramps Web API](../../backend/setup/#tasks). Cách dễ nhất là sử dụng dev container backend và [chạy tác vụ "Serve Web API"](../../backend/setup/#tasks) trong một cửa sổ VS Code riêng.

Sau khi backend đang chạy, bạn có thể chạy máy chủ phát triển frontend bằng cách chọn "Tasks: Run Task" từ bảng lệnh (Ctrl+Shift+P hoặc Cmd+Shift+P), sau đó chọn "Serve Gramps Web frontend".

Thao tác này sẽ khởi động máy chủ phát triển frontend trên cổng 8001, bạn có thể truy cập bằng trình duyệt tại `http://localhost:8001`. Trình duyệt sẽ tự động tải lại khi bạn thực hiện thay đổi đối với mã frontend, cho phép bạn thấy ngay ảnh hưởng của các thay đổi.
