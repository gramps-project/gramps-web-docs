---
title: Thiết lập phát triển backend
description: Cách thiết lập môi trường phát triển cho Gramps Web API bằng Docker, VS Code và dev container, cũng như cách chạy các tác vụ và gỡ lỗi.
---

Trang này liệt kê các bước cần thiết để bắt đầu phát triển [Gramps Web API](https://github.com/gramps-project/gramps-web-api/), backend (thành phần máy chủ) của Gramps Web.


## Điều kiện tiên quyết

Thiết lập phát triển được khuyến nghị sử dụng Visual Studio Code với dev container. Phương pháp này sẽ tạo một môi trường phát triển được cấu hình sẵn với tất cả công cụ bạn cần. Để bắt đầu, bạn sẽ cần những thành phần sau:

- [Docker](https://docs.docker.com/get-docker/)
- [Visual Studio Code](https://code.visualstudio.com/) với [tiện ích Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) đã được cài đặt
- [Git](https://git-scm.com)

Bạn có thể sử dụng Linux, macOS hoặc Windows làm hệ điều hành.


## Bắt đầu

1. Mở [kho lưu trữ Gramps Web API](https://github.com/gramps-project/gramps-web-api) và nhấp vào "fork"
2. Sao chép kho lưu trữ fork của bạn vào máy cục bộ bằng Git
3. Mở kho lưu trữ đã sao chép trong Visual Studio Code. Khi được nhắc, chọn "Reopen in Container" hoặc mở bảng lệnh theo cách thủ công (Ctrl+Shift+P hoặc Cmd+Shift+P) và chọn "Dev Containers: Rebuild and Reopen in Container".
4. Chờ dev container được xây dựng và khởi động. Quá trình này có thể mất vài phút, đặc biệt là trong lần đầu tiên.

    **Sau khi quá trình xây dựng Dev Container thành công, lệnh sẽ trả về:**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    Để xây dựng lại Container trong Visual Studio Code:

    - Nếu đang ở trong container, hãy sử dụng lệnh bảng lệnh "Rebuild in container".

    - Nếu đang ở chế độ xem thư mục (tức là không ở trong container), hãy sử dụng lệnh bảng lệnh "Rebuild and Reopen in Container".
    :::

## Tác vụ

Nếu bạn chỉ sửa đổi mã backend, bạn không nhất thiết phải khởi chạy máy chủ web - các bài kiểm thử đơn vị sử dụng ứng dụng kiểm thử Flask, cho phép mô phỏng các yêu cầu đến API mà không cần máy chủ đang chạy.

Tuy nhiên, việc chạy máy chủ rất hữu ích nếu bạn

- muốn thử các thay đổi của mình với các yêu cầu HTTP thực (xem [truy vấn thủ công](../queries/)), 
- muốn xem trước tác động của các thay đổi lên toàn bộ ứng dụng Gramps Web, hoặc
- cũng muốn thực hiện các thay đổi đồng thời đối với frontend (xem [thiết lập phát triển frontend](../../frontend/setup/)).

Việc chạy máy chủ được đơn giản hóa trong dev container nhờ các tác vụ được định nghĩa sẵn. Bạn có thể chạy các tác vụ này từ bảng lệnh (Ctrl+Shift+P hoặc Cmd+Shift+P) bằng cách chọn "Tasks: Run Task", sau đó chọn một trong các tác vụ sau:
- "Serve Web API" - khởi động máy chủ phát triển Flask trên cổng 5555 với ghi nhật ký gỡ lỗi được bật
- "Start Celery worker" - khởi động worker Celery để xử lý các tác vụ nền.


## Gỡ lỗi

Việc gỡ lỗi đôi khi có thể khó khăn, đặc biệt khi bạn cố gắng theo dõi hành vi phức tạp hoặc xác định các vấn đề tinh vi. Để việc này dễ dàng hơn, bạn có thể gỡ lỗi cả một phiên bản API đang chạy và từng trường hợp kiểm thử trực tiếp trong Visual Studio Code.

### Gỡ lỗi Gramps Web API

Để gỡ lỗi API đang chạy:

1. Mở Visual Studio Code và chuyển đến chế độ xem **Run and Debug**.  
2. Chọn cấu hình **"Web API"** từ menu thả xuống.  
3. Bắt đầu gỡ lỗi.  
4. Khi bạn gửi yêu cầu đến backend (theo cách thủ công hoặc thông qua GUI Gramps Web), quá trình thực thi sẽ tạm dừng tại bất kỳ điểm dừng nào bạn đã đặt trong mã.  
   Điều này cho phép bạn kiểm tra các biến, luồng điều khiển và các chi tiết khác trong thời gian chạy.

### Gỡ lỗi các trường hợp kiểm thử

Để gỡ lỗi một trường hợp kiểm thử cụ thể:

1. Mở tệp kiểm thử bạn muốn gỡ lỗi (ví dụ: `test_people.py`).  
2. Trong Visual Studio Code, mở chế độ xem **Run and Debug**.  
3. Chọn cấu hình **"Current Test File"**.  
4. Bắt đầu gỡ lỗi — quá trình thực thi sẽ dừng tại bất kỳ điểm dừng nào được đặt trong tệp kiểm thử đó.  

Thiết lập này cho phép bạn thực hiện từng bước qua logic kiểm thử, kiểm tra các giá trị biến và hiểu rõ hơn về các lỗi kiểm thử hoặc kết quả ngoài dự kiến.
