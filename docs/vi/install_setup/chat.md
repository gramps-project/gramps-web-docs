---
title: Thiết lập trò chuyện AI
description: Cách thiết lập trợ lý trò chuyện AI của Gramps Web với mô hình ngôn ngữ lớn được lưu trữ hoặc cục bộ (OpenAI, Mistral, Ollama và các mô hình khác).
---

:::note
Trò chuyện AI yêu cầu Gramps Web API phiên bản 2.5.0 trở lên. Phiên bản 3.6.0 đã giới thiệu khả năng gọi công cụ để tương tác thông minh hơn.
:::

Gramps Web API hỗ trợ đặt câu hỏi về cơ sở dữ liệu phả hệ bằng cách sử dụng các mô hình ngôn ngữ lớn (LLM) với khả năng gọi công cụ.

## Cách hoạt động

Trợ lý AI sử dụng các công cụ chuyên biệt để truy vấn trực tiếp dữ liệu phả hệ của bạn. Các công cụ này cho phép trợ lý tìm kiếm cơ sở dữ liệu bằng tính năng tìm kiếm toàn văn, lọc người/sự kiện/gia đình/địa điểm theo các tiêu chí cụ thể, tính toán mối quan hệ giữa các cá nhân và truy xuất các bản ghi đầy đủ, bao gồm cả ghi chú. Sau đó, trợ lý trả lời dựa trên các bản ghi mà nó đã tra cứu và liên kết đến chúng trong câu trả lời. Trợ lý chỉ trả lời các câu hỏi về cây phả hệ dựa trên chính cây phả hệ, không dựa trên kiến thức chung: nếu cây phả hệ không ghi lại thông tin nào đó, trợ lý sẽ cho bạn biết. Các câu hỏi về Gramps Web được trả lời dựa trên [tài liệu](#questions-about-gramps-web). Các liên kết đến những đối tượng không tồn tại hoặc ở chế độ riêng tư đối với bạn sẽ được thay thế bằng phần văn bản của chúng.

Trò chuyện AI không cần mô hình nhúng vector. Các phiên bản Gramps Web API trước 3.24 cũng sử dụng *tìm kiếm ngữ nghĩa* (tạo sinh tăng cường truy xuất, RAG), tính năng này so sánh ý nghĩa của câu hỏi với một chỉ mục gồm các vector số được tính toán cho tất cả đối tượng trong cơ sở dữ liệu. Tìm kiếm ngữ nghĩa đã bị loại bỏ trong Gramps Web API 3.25; các thiết lập `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` và `VECTOR_EMBEDDING_API_KEY` sẽ bị bỏ qua và có thể được xóa khỏi cấu hình của bạn.

Để bật endpoint trò chuyện trong Gramps Web API, cần thực hiện hai bước:

1. Cài đặt các phần phụ thuộc bắt buộc,
2. Thiết lập nhà cung cấp LLM.

Hai bước này được mô tả lần lượt dưới đây. Cuối cùng, chủ sở hữu hoặc quản trị viên phải [cấu hình những người dùng nào có thể truy cập tính năng trò chuyện](../users/#configuring-who-can-use-ai-chat) trong phần cài đặt Quản lý người dùng.

## Cài đặt các phần phụ thuộc bắt buộc

Các Docker image tiêu chuẩn của Gramps Web đã cài đặt sẵn tất cả phần phụ thuộc cần thiết cho trò chuyện AI.

Khi cài đặt Gramps Web API qua `pip` (không cần thực hiện bước này khi sử dụng Docker image), các phần phụ thuộc cần thiết được cài đặt bằng lệnh

```bash
pip install gramps_webapi[ai]
```


## Thiết lập nhà cung cấp LLM

Giao tiếp với LLM sử dụng framework Pydantic AI, hỗ trợ các API tương thích với OpenAI. Điều này cho phép sử dụng LLM được triển khai cục bộ qua Ollama (xem [Khả năng tương thích OpenAI của Ollama](https://ollama.com/blog/openai-compatibility)) hoặc các API được lưu trữ như OpenAI, Anthropic hoặc Hugging Face TGI (Text Generation Inference). LLM được cấu hình thông qua các tham số cấu hình `LLM_MODEL` và `LLM_BASE_URL`.

Ngoài các API tương thích với OpenAI, bạn có thể sử dụng tiền tố mô hình dành riêng cho từng nhà cung cấp của Pydantic AI đối với OpenAI, Anthropic, Google, Mistral, Groq, AWS Bedrock và Ollama. Các nhà cung cấp khác, chẳng hạn như Cohere, Hugging Face và xAI, chưa được cài đặt; bạn vẫn có thể sử dụng Hugging Face Inference Providers thông qua endpoint tương thích với OpenAI của họ (`LLM_BASE_URL` được đặt thành `https://router.huggingface.co/v1`).

Nếu máy chủ mô hình của bạn không giới hạn độ dài của phản hồi, hãy đặt `LLM_MAX_OUTPUT_TOKENS` thành số token tối đa mà mô hình có thể tạo ra cho mỗi phản hồi (xem [Cấu hình](../configuration/)).


### Sử dụng LLM được lưu trữ qua API OpenAI

Khi sử dụng API OpenAI, bạn có thể để `LLM_BASE_URL` không được đặt, trong khi `LLM_MODEL` phải được đặt thành một trong các mô hình OpenAI, ví dụ: `gpt-4o-mini`. LLM sử dụng khả năng gọi công cụ để trả lời câu hỏi: nó truy vấn trực tiếp cơ sở dữ liệu bằng các công cụ chuyên biệt và trả lời dựa trên các bản ghi tìm được. Nó không yêu cầu kiến thức chuyên sâu về phả hệ hoặc lịch sử. Do đó, bạn có thể thử xem một mô hình nhỏ/rẻ có đủ đáp ứng hay không.

Bạn cũng sẽ cần đăng ký tài khoản, lấy khóa API và lưu khóa đó trong biến môi trường `OPENAI_API_KEY`.

:::note
`LLM_MODEL` là một tham số cấu hình; nếu bạn muốn đặt tham số này thông qua biến môi trường, hãy sử dụng `GRAMPSWEB_LLM_MODEL` (xem [Cấu hình](../configuration/)). `OPENAI_API_KEY` không phải là tham số cấu hình mà là biến môi trường được thư viện Pydantic AI sử dụng trực tiếp, vì vậy không nên thêm tiền tố vào biến này.
:::

### Sử dụng Mistral AI

Để sử dụng các mô hình được lưu trữ của Mistral AI, hãy thêm tiền tố `mistral:` vào tên mô hình khi đặt `LLM_MODEL`.

Bạn sẽ cần đăng ký tài khoản Mistral AI, lấy khóa API và lưu khóa đó trong biến môi trường `MISTRAL_API_KEY`. Không cần đặt `LLM_BASE_URL` vì Pydantic AI sẽ tự động sử dụng endpoint API Mistral phù hợp.

Ví dụ cấu hình khi sử dụng docker compose với các biến môi trường:
```yaml
environment:
  GRAMPSWEB_LLM_MODEL: mistral:mistral-large-latest
  MISTRAL_API_KEY: your-mistral-api-key-here
```


### Sử dụng LLM cục bộ qua Ollama

[Ollama](https://ollama.com/) là một công cụ thuận tiện để chạy LLM cục bộ. Vui lòng tham khảo tài liệu Ollama để biết chi tiết. Lưu ý rằng LLM yêu cầu tài nguyên tính toán đáng kể và tất cả các mô hình, ngoại trừ những mô hình nhỏ nhất, có thể sẽ chạy quá chậm nếu không có hỗ trợ GPU. Vì trợ lý dựa vào khả năng gọi công cụ, hãy chọn một mô hình hỗ trợ công cụ, chẳng hạn như [`qwen2.5`](https://ollama.com/library/qwen2.5). Hãy bắt đầu với một biến thể nhỏ như `qwen2.5:7b` và thử một biến thể lớn hơn nếu câu trả lời chưa đủ tốt. Hãy chia sẻ mọi trải nghiệm của bạn với cộng đồng!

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

- Đặt `LLM_MODEL` thành tên mô hình Ollama, bao gồm cả thẻ của mô hình đó (phần sau dấu hai chấm, ví dụ: `7b`), với tiền tố `ollama:`. Tiền tố này khiến Pydantic AI sử dụng các thiết lập dành riêng cho Ollama của mô hình, đây là cấu hình được khuyến nghị.
- `LLM_BASE_URL` phải kết thúc bằng `/v1/`, ví dụ: `http://ollama:11434/v1/`.
- Với tiền tố `ollama:`, không cần biến môi trường `OPENAI_API_KEY` cũng như `OLLAMA_BASE_URL`. Nếu `LLM_BASE_URL` không được đặt, Gramps Web sẽ chuyển sang sử dụng `OLLAMA_BASE_URL`.
- Ngoài ra, bạn có thể bỏ qua tiền tố (ví dụ: `LLM_MODEL: qwen2.5:7b`) và sử dụng Ollama thông qua API tương thích OpenAI chung. Trong trường hợp này, bạn cũng phải đặt biến môi trường `OPENAI_API_KEY` thành `ollama` (bất kỳ giá trị không rỗng nào cũng được).

Để khắc phục sự cố với Ollama, bạn có thể bật ghi nhật ký gỡ lỗi bằng cách đặt biến môi trường `OLLAMA_DEBUG=1` trong môi trường của dịch vụ Ollama.

:::note
Nếu bạn đang sử dụng Ollama cho trò chuyện AI của Gramps Web, vui lòng hỗ trợ cộng đồng bằng cách bổ sung vào tài liệu này mọi chi tiết còn thiếu.
:::

### Sử dụng các nhà cung cấp khác

Bạn luôn được hoan nghênh gửi tài liệu cho các nhà cung cấp khác và chia sẻ trải nghiệm của mình với cộng đồng!

## Giới hạn cho mỗi câu hỏi

Để trả lời một câu hỏi, trợ lý thường gửi nhiều yêu cầu đến mô hình, mỗi yêu cầu được gửi sau một lần tra cứu. `LLM_MAX_REQUESTS` (mặc định là 15) giới hạn số lượng yêu cầu này cho mỗi câu hỏi, còn `LLM_MAX_TOKENS` (mặc định là 200.000) giới hạn tổng số token mà chúng sử dụng.
Khi một câu hỏi đạt đến một trong các giới hạn, trợ lý sẽ dừng tra cứu và trả lời dựa trên những gì đã tìm được cho đến thời điểm đó (Gramps Web API 3.27 trở lên; các phiên bản trước đó sẽ trả về lỗi).
Khi đó, nhật ký máy chủ sẽ chứa cảnh báo đề cập đến cả hai thiết lập. Nếu điều này thường xuyên xảy ra với những câu hỏi mà người dùng của bạn xem là thông thường, hãy tăng các giới hạn – mỗi yêu cầu đều tốn thời gian và với các mô hình được lưu trữ thì còn tốn chi phí.

## Các câu hỏi về Gramps Web

Kể từ Gramps Web API 3.27, trợ lý cũng có thể trả lời các câu hỏi về chính Gramps Web, chẳng hạn như "Làm cách nào để hợp nhất hai người?", bằng cách đọc tài liệu này. Trợ lý chỉ đọc các trang được liệt kê trong chỉ mục tại `LLM_DOCS_URL`, mặc định là [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt), và lưu vào bộ nhớ đệm từng trang trong 24 giờ.
Điều này có nghĩa là máy chủ sẽ gửi yêu cầu đến www.grampsweb.org. Chỉ địa chỉ của các trang tài liệu được yêu cầu; không có dữ liệu nào từ cây phả hệ của bạn hoặc từ câu hỏi được gửi đi.
Nếu máy chủ của bạn không thể truy cập internet hoặc bạn không muốn máy chủ truy cập internet, hãy đặt `LLM_DOCS_URL` thành một chuỗi rỗng để tắt tính năng này.

## Tính năng tùy chọn

### Hình ảnh trong câu hỏi

Nếu mô hình của bạn chấp nhận hình ảnh, hãy đặt `LLM_VISION` thành `True` để cho phép người dùng đính kèm hình ảnh vào câu hỏi, chẳng hạn như ảnh quét của các bản ghi (Gramps Web API 3.26 trở lên). Hình ảnh sẽ được thu nhỏ sao cho cạnh dài nhất không vượt quá 1568 pixel trước khi được gửi đến mô hình. Hãy kiểm tra để chắc chắn rằng mô hình thực sự hỗ trợ đầu vào hình ảnh: nhiều mô hình cục bộ nhỏ không hỗ trợ tính năng này và khi đó nhà cung cấp sẽ từ chối các câu hỏi có hình ảnh.

### Cho phép trợ lý đề xuất thay đổi

Khi `LLM_ALLOW_WRITE_PROPOSALS` được đặt thành `True` (Gramps Web API 3.26 trở lên), trợ lý có thể [đề xuất thay đổi cho cây phả hệ](../../user-guide/chat/#letting-the-assistant-change-your-tree), để người dùng áp dụng sau khi xem xét. Bản thân trợ lý không bao giờ ghi vào cơ sở dữ liệu. Các đề xuất chỉ được cung cấp cho những người dùng được phép thêm, chỉnh sửa và xóa đối tượng, tức là biên tập viên trở lên, đồng thời được phép sử dụng trò chuyện.

Việc tạo các đề xuất chính xác khó hơn đối với mô hình so với việc trả lời câu hỏi, vì vậy hãy kiểm thử với mô hình của bạn trước khi bật tính năng này cho người dùng. Các công cụ bổ sung cũng khiến mỗi yêu cầu gửi đến mô hình lớn hơn đôi chút.
