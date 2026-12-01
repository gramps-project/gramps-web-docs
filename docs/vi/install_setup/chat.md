---
title: Thiết lập trò chuyện AI
description: Cách thiết lập trợ lý trò chuyện AI của Gramps Web với mô hình ngôn ngữ lớn được lưu trữ hoặc chạy cục bộ (OpenAI, Mistral, Ollama và các mô hình khác).
---

:::note
Trò chuyện AI yêu cầu Gramps Web API phiên bản 2.5.0 trở lên. Phiên bản 3.6.0 đã giới thiệu khả năng gọi công cụ để tương tác thông minh hơn.
:::

Gramps Web API hỗ trợ đặt câu hỏi về cơ sở dữ liệu gia phả bằng các mô hình ngôn ngữ lớn (LLM) với khả năng gọi công cụ.

## Cách thức hoạt động

Trợ lý AI sử dụng các công cụ chuyên biệt để truy vấn trực tiếp dữ liệu gia phả của bạn. Các công cụ này cho phép trợ lý tìm kiếm cơ sở dữ liệu bằng tính năng tìm kiếm toàn văn, lọc người/sự kiện/gia đình/địa điểm theo các tiêu chí cụ thể, tính toán mối quan hệ giữa các cá nhân và truy xuất toàn bộ hồ sơ, bao gồm cả ghi chú. Sau đó, trợ lý trả lời dựa trên các hồ sơ đã tra cứu và liên kết đến chúng trong câu trả lời. Trợ lý chỉ trả lời dựa trên cây gia phả, không dựa trên kiến thức chung: nếu cây không ghi lại điều gì đó, trợ lý sẽ nói như vậy. Các liên kết đến những đối tượng không tồn tại hoặc ở chế độ riêng tư đối với bạn sẽ được thay thế bằng văn bản của chúng.

Trò chuyện AI không cần mô hình embedding vector. Các phiên bản Gramps Web API trước 3.24 cũng sử dụng *tìm kiếm ngữ nghĩa* (retrieval-augmented generation, RAG), trong đó so sánh ý nghĩa của câu hỏi với một chỉ mục gồm các vector số được tính toán cho tất cả đối tượng trong cơ sở dữ liệu. Tìm kiếm ngữ nghĩa đã bị loại bỏ trong Gramps Web API 3.25; các thiết lập `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` và `VECTOR_EMBEDDING_API_KEY` sẽ bị bỏ qua và có thể được xóa khỏi cấu hình của bạn.

Để bật endpoint trò chuyện trong Gramps Web API, cần thực hiện hai bước:

1. Cài đặt các phần phụ thuộc bắt buộc,
2. Thiết lập nhà cung cấp LLM.

Hai bước này được mô tả lần lượt bên dưới. Cuối cùng, chủ sở hữu hoặc quản trị viên phải [cấu hình những người dùng nào có thể truy cập tính năng trò chuyện](../users/#configuring-who-can-use-ai-chat) trong phần cài đặt Manage Users.

## Cài đặt các phần phụ thuộc bắt buộc

Các image Docker tiêu chuẩn của Gramps Web đã cài đặt sẵn tất cả phần phụ thuộc cần thiết cho trò chuyện AI.

Khi cài đặt Gramps Web API qua `pip` (không cần thực hiện việc này khi sử dụng các image Docker), các phần phụ thuộc cần thiết được cài đặt bằng lệnh

```bash
pip install gramps_webapi[ai]
```


## Thiết lập nhà cung cấp LLM

Việc giao tiếp với LLM sử dụng framework Pydantic AI, framework này hỗ trợ các API tương thích với OpenAI. Điều này cho phép sử dụng LLM được triển khai cục bộ qua Ollama (xem [Khả năng tương thích OpenAI của Ollama](https://ollama.com/blog/openai-compatibility)) hoặc các API được lưu trữ như OpenAI, Anthropic hoặc Hugging Face TGI (Text Generation Inference). LLM được cấu hình thông qua các tham số cấu hình `LLM_MODEL` và `LLM_BASE_URL`.

Ngoài các API tương thích với OpenAI, có thể sử dụng tiền tố mô hình dành riêng cho từng nhà cung cấp của Pydantic AI cho OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock và Ollama. Các nhà cung cấp khác, chẳng hạn như Cohere, Hugging Face và xAI, chưa được cài đặt; tuy nhiên, Hugging Face Inference Providers vẫn có thể được sử dụng thông qua endpoint tương thích với OpenAI của họ (`LLM_BASE_URL` được đặt thành `https://router.huggingface.co/v1`).

Nếu máy chủ mô hình của bạn không giới hạn độ dài phản hồi, hãy đặt `LLM_MAX_OUTPUT_TOKENS` thành số token tối đa mà mô hình có thể tạo cho mỗi phản hồi (xem [Cấu hình](../configuration/)).


### Sử dụng LLM được lưu trữ qua API OpenAI

Khi sử dụng API OpenAI, có thể để `LLM_BASE_URL` không được đặt, trong khi `LLM_MODEL` phải được đặt thành một trong các mô hình OpenAI, ví dụ `gpt-4o-mini`. LLM sử dụng tính năng gọi công cụ để trả lời câu hỏi: mô hình truy vấn trực tiếp cơ sở dữ liệu bằng các công cụ chuyên biệt và trả lời dựa trên những hồ sơ tìm thấy. Mô hình không yêu cầu kiến thức chuyên sâu về gia phả hoặc lịch sử. Vì vậy, bạn có thể thử xem một mô hình nhỏ/rẻ có đủ đáp ứng hay không.

Bạn cũng sẽ cần đăng ký tài khoản, lấy khóa API và lưu khóa đó trong biến môi trường `OPENAI_API_KEY`.

:::note
`LLM_MODEL` là một tham số cấu hình; nếu bạn muốn đặt tham số này thông qua biến môi trường, hãy sử dụng `GRAMPSWEB_LLM_MODEL` (xem [Cấu hình](../configuration/)). `OPENAI_API_KEY` không phải là tham số cấu hình mà là một biến môi trường được thư viện Pydantic AI sử dụng trực tiếp, vì vậy không nên thêm tiền tố vào biến này.
:::

### Sử dụng Mistral AI

Để sử dụng các mô hình được lưu trữ của Mistral AI, hãy thêm tiền tố `mistral:` vào tên mô hình khi đặt `LLM_MODEL`.

Bạn sẽ cần đăng ký tài khoản Mistral AI, lấy khóa API và lưu khóa đó trong biến môi trường `MISTRAL_API_KEY`. Không cần đặt `LLM_BASE_URL` vì Pydantic AI sẽ tự động sử dụng endpoint API Mistral thích hợp.

Ví dụ cấu hình khi sử dụng docker compose với các biến môi trường:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Sử dụng LLM cục bộ qua Ollama

[Ollama](https://ollama.com/) là một cách thuận tiện để chạy LLM cục bộ. Vui lòng tham khảo tài liệu Ollama để biết chi tiết. Xin lưu ý rằng LLM yêu cầu tài nguyên tính toán đáng kể và tất cả trừ các mô hình nhỏ nhất có thể sẽ chạy quá chậm nếu không có hỗ trợ GPU. Vì trợ lý dựa vào tính năng gọi công cụ, hãy chọn một mô hình hỗ trợ công cụ, chẳng hạn như [`qwen2.5`](https://ollama.com/library/qwen2.5). Hãy bắt đầu với một biến thể nhỏ như `qwen2.5:7b` và thử một biến thể lớn hơn nếu câu trả lời chưa đủ tốt. Vui lòng chia sẻ trải nghiệm của bạn với cộng đồng!

Khi triển khai Gramps Web bằng Docker Compose, bạn có thể thêm một dịch vụ Ollama và trỏ Gramps Web đến dịch vụ đó:

```yaml
services:
  grampsweb: &grampsweb
    # ... existing config ...
    environment:
      GRAMPSWEB_LLM_MODEL: ollama:qwen2.5:7b
      GRAMPSWEB_LLM_BASE_URL: http://ollama:11434/v1/

  grampsweb_celery: &grampsweb_celery
    # ... existing config ...
    environment:
      GRAMPSWEB_LLM_MODEL: ollama:qwen2.5:7b
      GRAMPSWEB_LLM_BASE_URL: http://ollama:11434/v1/

  ollama:
    image: ollama/ollama
    container_name: ollama
    ports:
      - "11434:11434"
    volumes:
      - ollama_data:/root/.ollama

volumes:
  ollama_data:
```

Sau khi khởi động các dịch vụ, hãy tải mô hình vào Ollama:

```bash
docker compose exec ollama ollama pull qwen2.5:7b
```

Một số điểm cần lưu ý:

- Đặt `LLM_MODEL` thành tên mô hình Ollama, bao gồm cả thẻ của mô hình đó (phần sau dấu hai chấm, ví dụ `7b`), với tiền tố `ollama:`. Tiền tố này khiến Pydantic AI sử dụng các thiết lập dành riêng cho Ollama của mô hình, đây là thiết lập được khuyến nghị.
- `LLM_BASE_URL` phải kết thúc bằng `/v1/`, ví dụ `http://ollama:11434/v1/`.
- Với tiền tố `ollama:`, không cần biến môi trường `OPENAI_API_KEY` hoặc `OLLAMA_BASE_URL`. Nếu không đặt `LLM_BASE_URL`, Gramps Web sẽ sử dụng `OLLAMA_BASE_URL` làm giá trị dự phòng.
- Ngoài ra, bạn có thể bỏ qua tiền tố (ví dụ `LLM_MODEL: qwen2.5:7b`) và sử dụng Ollama thông qua API chung tương thích với OpenAI. Trong trường hợp này, bạn cũng phải đặt biến môi trường `OPENAI_API_KEY` thành `ollama` (bất kỳ giá trị không rỗng nào cũng được).

Để khắc phục sự cố với Ollama, bạn có thể bật ghi nhật ký gỡ lỗi bằng cách đặt biến môi trường `OLLAMA_DEBUG=1` trong môi trường của dịch vụ Ollama.

:::note
Nếu bạn đang sử dụng Ollama cho trò chuyện AI của Gramps Web, vui lòng hỗ trợ cộng đồng bằng cách bổ sung những chi tiết còn thiếu vào tài liệu này.
:::

### Sử dụng các nhà cung cấp khác

Bạn có thể gửi tài liệu cho các nhà cung cấp khác và chia sẻ trải nghiệm của mình với cộng đồng!

## Tính năng tùy chọn

### Hình ảnh trong câu hỏi

Nếu mô hình của bạn chấp nhận hình ảnh, hãy đặt `LLM_VISION` thành `True` để cho phép người dùng đính kèm hình ảnh vào câu hỏi, chẳng hạn như bản quét hồ sơ (Gramps Web API 3.26+). Hình ảnh được thu nhỏ xuống tối đa 1568 pixel ở cạnh dài trước khi được gửi đến mô hình. Hãy kiểm tra để bảo đảm mô hình thực sự hỗ trợ đầu vào hình ảnh: nhiều mô hình cục bộ nhỏ không hỗ trợ, và khi đó nhà cung cấp sẽ từ chối các câu hỏi có hình ảnh.

### Cho phép trợ lý đề xuất thay đổi

Khi đặt `LLM_ALLOW_WRITE_PROPOSALS` thành `True` (Gramps Web API 3.26+), trợ lý có thể [đề xuất thay đổi cho cây](../../user-guide/chat/#letting-the-assistant-change-your-tree), để người dùng áp dụng sau khi xem xét. Bản thân trợ lý không bao giờ ghi vào cơ sở dữ liệu. Các đề xuất chỉ được cung cấp cho những người dùng được phép thêm, chỉnh sửa và xóa đối tượng, tức là biên tập viên trở lên, đồng thời được phép sử dụng trò chuyện.

Việc tạo các đề xuất chính xác khó hơn đối với mô hình so với việc trả lời câu hỏi, vì vậy hãy kiểm thử bằng mô hình của bạn trước khi bật tính năng này cho người dùng. Các công cụ bổ sung cũng khiến mỗi yêu cầu gửi đến mô hình lớn hơn phần nào.
