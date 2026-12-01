---
title: Truy vấn thủ công
description: Cách gửi các truy vấn thủ công, có xác thực đến Gramps Web API từ dòng lệnh bằng HTTPie và jq.
---

Đối với việc phát triển backend và frontend, bạn có thể cần gửi các truy vấn thủ công đến Gramps Web API. Bằng cách sử dụng HTTPie và jq, bạn có thể thực hiện việc này một cách thuận tiện, bao gồm cả xác thực JWT.

## Cài đặt

HTTPie được cài đặt bằng `pip`:

```bash
python3 -m pip install httpie
```

Bạn sẽ cần HTTPie phiên bản 3.0.0 trở lên.

Bạn có thể cài đặt jq trên Ubuntu bằng

```bash
sudo apt install jq
```

## Lấy access token

Để lấy access token, hãy truy vấn endpoint token. Giả sử instance phát triển của bạn đang chạy trên `localhost:5555`, bạn có thể sử dụng lệnh

```bash
http POST http://localhost:5555/api/token/ username=owner password=owner
```

Bạn sẽ thấy các token JSON được xuất ra.

Bằng cách sử dụng jq, bạn cũng có thể lưu access token vào một biến môi trường:

```bash
export ACCESS_TOKEN=$(http POST http://localhost:5555/api/token/ \
  username=owner password=owner | jq -r '.access_token')
```

Giờ đây, bạn có thể sử dụng token này trong tất cả các lệnh gọi API yêu cầu xác thực, ví dụ:

```bash
http -A bearer -a $ACCESS_TOKEN GET http://localhost:5555/api/metadata/
```

Lưu ý rằng theo mặc định, access token sẽ hết hạn sau 15 phút.
