---
title: Xác thực OIDC
description: Cách cho phép người dùng đăng nhập vào Gramps Web bằng các nhà cung cấp OpenID Connect như Google, Microsoft, Keycloak, Authentik hoặc Authelia, bao gồm ánh xạ vai trò.
---

Gramps Web hỗ trợ xác thực OpenID Connect (OIDC), cho phép người dùng đăng nhập bằng các nhà cung cấp danh tính bên ngoài. Các nhà cung cấp này bao gồm Google và Microsoft được tích hợp sẵn, cũng như các nhà cung cấp OIDC tùy chỉnh như Keycloak, Authentik và Authelia.

:::caution[GitHub không còn được hỗ trợ làm nhà cung cấp OIDC]
Nếu bạn đã thiết lập `OIDC_GITHUB_CLIENT_ID` / `OIDC_GITHUB_CLIENT_SECRET` từ phiên bản trước, hãy xóa chúng – hiện chúng bị bỏ qua và những người dùng trước đây đăng nhập qua GitHub không còn có thể đăng nhập theo cách đó. GitHub là nhà cung cấp OAuth 2.0, không phải nhà cung cấp OpenID Connect, và chưa bao giờ trả về claim mà Gramps Web dựa vào để xác định danh tính, vì vậy tính năng này chưa bao giờ hoàn toàn đáng tin cậy.
:::

## Tổng quan

Xác thực OIDC cho phép bạn:

- Sử dụng các nhà cung cấp danh tính bên ngoài để xác thực người dùng
- Hỗ trợ đồng thời nhiều nhà cung cấp xác thực
- Ánh xạ các nhóm/vai trò OIDC sang vai trò người dùng Gramps Web
- Triển khai Đăng nhập một lần (SSO) và Đăng xuất một lần
- Tùy chọn vô hiệu hóa xác thực tên người dùng/mật khẩu cục bộ

## Cấu hình

Để bật xác thực OIDC, bạn cần cấu hình các thiết lập phù hợp trong tệp cấu hình Gramps Web hoặc các biến môi trường. Xem trang [Cấu hình máy chủ](../configuration/#settings-for-oidc-authentication) để biết danh sách đầy đủ các thiết lập OIDC khả dụng.

:::note
Khi sử dụng biến môi trường, hãy nhớ thêm tiền tố `GRAMPSWEB_` vào tên của từng thiết lập (ví dụ: `GRAMPSWEB_OIDC_ENABLED`). Xem [Tệp cấu hình so với biến môi trường](../configuration/#configuration-file-vs-environment-variables) để biết thêm chi tiết.
:::

### Các nhà cung cấp tích hợp sẵn

Gramps Web tích hợp sẵn hỗ trợ các nhà cung cấp danh tính phổ biến. Để sử dụng chúng, bạn chỉ cần cung cấp client ID và client secret:

- **Google**: `OIDC_GOOGLE_CLIENT_ID` và `OIDC_GOOGLE_CLIENT_SECRET`
- **Microsoft**: `OIDC_MICROSOFT_CLIENT_ID` và `OIDC_MICROSOFT_CLIENT_SECRET`

Bạn có thể cấu hình đồng thời nhiều nhà cung cấp. Hệ thống sẽ tự động phát hiện các nhà cung cấp khả dụng dựa trên các giá trị cấu hình.

:::tip[Microsoft: triển khai một tenant]
Nhà cung cấp Microsoft tích hợp sẵn sử dụng endpoint đa tenant `/common` và được thiết kế để chấp nhận đăng nhập từ mọi tài khoản Microsoft. Nếu bạn chỉ muốn cho phép người dùng từ tenant của mình, hãy sử dụng [nhà cung cấp OIDC tùy chỉnh](#custom-oidc-providers) với URL issuer dành riêng cho tenant của bạn; cách này duy trì việc xác thực issuer và giới hạn đăng nhập trong tenant đó.
:::

### Nhà cung cấp OIDC tùy chỉnh

Đối với các nhà cung cấp OIDC tùy chỉnh (như Keycloak, Authentik, Authelia hoặc tenant Microsoft Entra một tenant), hãy sử dụng các thiết lập sau:

Key | Description
----|-------------
`OIDC_ENABLED` | Boolean, xác định có bật xác thực OIDC hay không. Đặt thành `True`.
`OIDC_ISSUER` | URL issuer của nhà cung cấp. Discovery được lấy từ `<issuer>/.well-known/openid-configuration`.
`OIDC_CLIENT_ID` | Client ID cho nhà cung cấp OIDC của bạn
`OIDC_CLIENT_SECRET` | Client secret cho nhà cung cấp OIDC của bạn
`OIDC_NAME` | Tên hiển thị tùy chỉnh (tùy chọn, mặc định là "OIDC")
`OIDC_SCOPES` | Các OAuth scope (tùy chọn, mặc định là "openid email profile")
`OIDC_USERNAME_CLAIM` | Claim được sử dụng để tạo tên người dùng (tùy chọn, mặc định là "preferred_username")
`OIDC_PKCE` | Có sử dụng PKCE hay không, xem [PKCE](#pkce) (tùy chọn, tự động bật nếu nhà cung cấp hỗ trợ)

### PKCE

Kể từ Gramps Web API 3.23, Gramps Web hỗ trợ [PKCE](https://datatracker.ietf.org/doc/html/rfc7636) (Proof Key for Code Exchange, phương thức `S256`) cho luồng mã ủy quyền. Một số nhà cung cấp danh tính, chẳng hạn như Pocket ID, có thể được cấu hình để *yêu cầu* PKCE cho một client và từ chối các lần đăng nhập không sử dụng nó. Các phiên bản Gramps Web API cũ hơn không bao giờ sử dụng PKCE, vì vậy đăng nhập bằng client như vậy sẽ thất bại.

PKCE được sử dụng hay không sẽ được quyết định tại thời điểm đăng nhập như sau:

- Nếu `OIDC_PKCE` được đặt thành `True`, PKCE được sử dụng.
- Nếu `OIDC_PKCE` được đặt thành `False`, PKCE không được sử dụng, ngay cả khi nhà cung cấp hỗ trợ.
- Nếu `OIDC_PKCE` chưa được đặt hoặc được đặt nhưng để trống, PKCE được sử dụng nếu tài liệu discovery của nhà cung cấp (`/.well-known/openid-configuration`) liệt kê `S256` trong `code_challenge_methods_supported`, và không được sử dụng trong các trường hợp khác.

Đối với hầu hết cấu hình, bạn không cần đặt gì cả. Hãy đặt `OIDC_PKCE` thành `True` nếu nhà cung cấp yêu cầu PKCE nhưng không công bố `S256` trong tài liệu discovery, và thành `False` nếu nhà cung cấp công bố `S256` nhưng xử lý không đúng. Khi sử dụng biến môi trường, boolean phải viết thường (`GRAMPSWEB_OIDC_PKCE=true`), xem [Cấu hình](../configuration/).

Đối với các nhà cung cấp tích hợp sẵn, các tùy chọn tương ứng là `OIDC_GOOGLE_PKCE` và `OIDC_MICROSOFT_PKCE`.

Trình xác minh mã PKCE được giữ trong phiên của người dùng giữa lần chuyển hướng đến nhà cung cấp và callback, vì vậy không cần thay đổi URI chuyển hướng.

### Cấu hình nhiều cây

Trên máy chủ nhiều cây, người dùng đăng nhập bằng một danh tính đã liên kết với tài khoản Gramps Web sẽ được đăng nhập vào cây của tài khoản đó, nên trang đăng nhập thông thường hoạt động với họ.

Để tạo *tài khoản mới* bằng danh tính OIDC, Gramps Web cần biết tài khoản đó phải thuộc cây nào. Vì vậy, người dùng mới phải bắt đầu từ liên kết đăng ký của cây (`/register/<tree_id>`, xem [Liên kết đăng ký](../../administration/users/#let-people-register-themselves)), hoặc từ trang đăng nhập của cây (`/login/<tree_id>`). Cả hai đều cung cấp các nhà cung cấp đã cấu hình. Đăng nhập bằng một danh tính chưa xác định từ trang đăng nhập thông thường sẽ bị từ chối kèm thông báo trỏ đến liên kết đăng ký. Tính năng này yêu cầu Gramps Web API 3.25.3 và Gramps Web 26.11.2 hoặc mới hơn.

Ở phía máy chủ, quá trình đăng nhập bắt đầu bằng:

```
GET /api/oidc/login/?provider=<id>&tree=<tree_id>
```

trong đó `tree` là tùy chọn trừ khi tài khoản mới được tạo. Truyền ID của một cây không tồn tại sẽ làm đăng nhập thất bại. Trên máy chủ một cây, `tree` là tùy chọn, nhưng nếu được cung cấp thì phải khớp với `TREE` đã cấu hình.

Một danh tính OIDC được liên kết chính xác với một tài khoản Gramps Web, và tài khoản đó lần lượt thuộc chính xác một cây – đăng nhập với một cây khác sẽ thất bại thay vì chuyển tài khoản sang cây đó. Không có cách nào liên kết một danh tính duy nhất tại nhà cung cấp với tài khoản trong nhiều cây; người dùng cần truy cập nhiều cây phải có các danh tính riêng biệt tại nhà cung cấp (ví dụ: tên người dùng hoặc tài khoản khác nhau).

:::caution
Không thể tạo tài khoản quản trị viên trang web không liên kết với cây nào (xem [tạo tài khoản quản trị viên](../../administration/owner/)) thông qua OIDC, vì tài khoản được tạo khi đăng nhập bằng OIDC luôn thuộc về một cây. Hãy tạo các tài khoản như vậy bằng tên người dùng và mật khẩu cục bộ.
:::

### Ứng dụng gốc

Các ứng dụng gốc, chẳng hạn như ứng dụng di động cho Gramps Web, có thể cho phép người dùng đăng nhập trong trình duyệt hệ thống và nhận kết quả tại một liên kết `https` của ứng dụng. Kể từ Gramps Web API 3.26, tính năng này hoạt động nếu liên kết được liệt kê trong `OIDC_ALLOWED_REDIRECT_URIS`, ví dụ:

```
GRAMPSWEB_OIDC_ALLOWED_REDIRECT_URIS='["https://app.example.com/oidc-callback"]'
```

Tài liệu của ứng dụng sẽ cho bạn biết cần thêm liên kết nào. Các URI chuyển hướng đã đăng ký tại nhà cung cấp danh tính vẫn giữ nguyên.

## URI chuyển hướng bắt buộc

Khi cấu hình nhà cung cấp OIDC, bạn phải đăng ký URI chuyển hướng sau:

**Đối với các nhà cung cấp OIDC hỗ trợ ký tự đại diện: (ví dụ: Authentik)**

- `https://your-gramps-backend.com/api/oidc/callback/*`

Trong đó `*` là ký tự đại diện regex. Tùy thuộc vào trình thông dịch regex của nhà cung cấp, ký tự này cũng có thể là `.*` hoặc tương tự.
Hãy đảm bảo regex được bật nếu nhà cung cấp yêu cầu (ví dụ: Authentik).

**Đối với các nhà cung cấp OIDC không hỗ trợ ký tự đại diện: (ví dụ: Authelia)**

- `https://your-gramps-backend.com/api/oidc/callback/custom`

Cây không bao giờ là một phần của URI chuyển hướng, kể cả trên máy chủ nhiều cây – thông tin này được truyền riêng trong phiên, vì các nhà cung cấp yêu cầu URI chuyển hướng khớp chính xác với URI đã đăng ký.

## Ánh xạ vai trò

Gramps Web có thể tự động ánh xạ các nhóm hoặc vai trò OIDC từ nhà cung cấp danh tính của bạn sang vai trò người dùng Gramps Web. Điều này cho phép bạn quản lý tập trung quyền người dùng trong nhà cung cấp danh tính. Ánh xạ vai trò hoạt động giống nhau với tất cả nhà cung cấp, dù tích hợp sẵn hay tùy chỉnh.

### Cấu hình

Sử dụng các thiết lập sau để cấu hình ánh xạ vai trò:

Key | Description
----|-------------
`OIDC_ROLE_CLAIM` | Tên claim trong token OIDC chứa các nhóm/vai trò của người dùng. Mặc định là "groups". Hỗ trợ đường dẫn có dấu chấm, ví dụ `realm_access.roles`.
`OIDC_GROUP_ADMIN` | Tên nhóm/vai trò từ nhà cung cấp OIDC được ánh xạ sang vai trò "Admin" của Gramps
`OIDC_GROUP_OWNER` | Tên nhóm/vai trò từ nhà cung cấp OIDC được ánh xạ sang vai trò "Owner" của Gramps
`OIDC_GROUP_EDITOR` | Tên nhóm/vai trò từ nhà cung cấp OIDC được ánh xạ sang vai trò "Editor" của Gramps
`OIDC_GROUP_CONTRIBUTOR` | Tên nhóm/vai trò từ nhà cung cấp OIDC được ánh xạ sang vai trò "Contributor" của Gramps
`OIDC_GROUP_MEMBER` | Tên nhóm/vai trò từ nhà cung cấp OIDC được ánh xạ sang vai trò "Member" của Gramps
`OIDC_GROUP_GUEST` | Tên nhóm/vai trò từ nhà cung cấp OIDC được ánh xạ sang vai trò "Guest" của Gramps

### Cách hoạt động của ánh xạ vai trò

Nếu hoàn toàn không cấu hình thiết lập `OIDC_GROUP_*`, ánh xạ vai trò sẽ bị tắt và các vai trò được quản lý thủ công trong Gramps Web; khi đó, tài khoản OIDC mới được tạo ở trạng thái vô hiệu hóa và cần được owner hoặc admin hiện tại phê duyệt (xem [Đăng nhập lần đầu và khởi tạo](#first-login-and-bootstrapping) bên dưới).

Sau khi cấu hình ánh xạ vai trò, trong mỗi lần đăng nhập:

- Nếu claim vai trò tồn tại và người dùng thuộc một nhóm đã ánh xạ, họ sẽ nhận vai trò tương ứng.
- Nếu claim vai trò tồn tại nhưng người dùng không thuộc nhóm nào đã ánh xạ, vai trò của họ được đặt thành vô hiệu hóa. Đây là mặc định đóng khi lỗi, không phải lỗi phần mềm – Gramps Web không thể suy ra vai trò cho một nhóm mà nó không nhận diện.
- Nếu claim vai trò hoàn toàn không có trong token, vai trò hiện tại được giữ nguyên; tài khoản mới vẫn mặc định ở trạng thái vô hiệu hóa.

:::caution[Google không gửi claim groups]
Token của Google không bao giờ chứa claim `groups`, vì vậy khi bật ánh xạ vai trò, các lần đăng nhập bằng Google thuộc trường hợp "claim không có" ở trên: người dùng hiện tại giữ nguyên vai trò, nhưng người dùng Google mới được tạo ở trạng thái vô hiệu hóa và cần được phê duyệt thủ công. Hãy lưu ý điều này trước khi chỉ bật ánh xạ vai trò cho một nhà cung cấp khác – bản thân việc đó không vô hiệu hóa người dùng Google hiện tại.
:::

Microsoft Entra chỉ trả về vai trò ứng dụng và thành viên nhóm trong ID token, không trả về từ endpoint userinfo. Gramps Web hợp nhất các claim của ID token vào phản hồi userinfo để `OIDC_ROLE_CLAIM` hoạt động giống như với các nhà cung cấp khác; nếu cả hai chứa cùng một claim, giá trị userinfo được ưu tiên.

## Đăng nhập lần đầu và khởi tạo

Các tài khoản mới được tạo thông qua OIDC ban đầu ở trạng thái vô hiệu hóa, trừ khi ánh xạ vai trò gán cho chúng một vai trò (xem ở trên). Trên một phiên bản mới hoàn toàn, không ai có thể phê duyệt tài khoản vô hiệu hóa, và nếu `OIDC_DISABLE_LOCAL_AUTH` cũng được bật thì không có đăng nhập bằng mật khẩu để dự phòng.

:::caution[Cấu hình nhóm owner/admin trước lần đăng nhập đầu tiên]
Trước khi bất kỳ ai đăng nhập qua OIDC lần đầu tiên, hãy đặt `OIDC_GROUP_OWNER` (hoặc `OIDC_GROUP_ADMIN`) và đảm bảo người dùng đầu tiên thuộc nhóm đó tại nhà cung cấp. Nếu không, hoàn toàn không thể khởi tạo phiên bản thông qua OIDC.
:::

## Tài khoản và tên người dùng

Các tài khoản được tạo thông qua OIDC nhận một tên người dùng được tạo tự động, được gán một lần khi tạo tài khoản và không bao giờ thay đổi trong các lần đăng nhập sau:

- Nhà cung cấp tích hợp sẵn: `<provider>_<claim value>`, ví dụ `microsoft_alice@contoso.com`
- Nhà cung cấp tùy chỉnh: giá trị claim thuần túy, ví dụ `alice`

Một hậu tố số được thêm vào khi xảy ra xung đột. Không có cách nào đổi tên người dùng của tài khoản được tạo bằng OIDC sau đó; ngược lại, họ tên và địa chỉ email được cập nhật trong mỗi lần đăng nhập.

Đăng nhập OIDC không bao giờ tự gắn vào tài khoản cục bộ hiện có chỉ vì tài khoản đó dùng cùng địa chỉ email – đây là chủ ý, vì liên kết tài khoản bằng email có thể dẫn đến chiếm đoạt tài khoản. Người dùng đã có tài khoản cục bộ sẽ nhận một tài khoản thứ hai, riêng biệt, trong lần đầu đăng nhập qua OIDC, trừ khi họ liên kết nhà cung cấp với tài khoản của mình trước.

Kể từ Gramps Web API 3.24, người dùng có thể liên kết danh tính OIDC với tài khoản hiện có, cũng như liệt kê và hủy liên kết chúng, trong [Cài đặt người dùng > Phương thức đăng nhập đã liên kết](../../user-guide/settings/#linked-sign-in-methods). Việc liên kết yêu cầu đăng nhập gần đây và được xác nhận bằng token của chính người dùng, nên vẫn hoạt động khi frontend nằm trên origin khác với API. Một danh tính chỉ có thể thuộc về một tài khoản; để liên kết một danh tính đã có tài khoản riêng, quản trị viên trước tiên phải xóa tài khoản đó (các chỉnh sửa của tài khoản vẫn còn, nhưng lịch sử sửa đổi không còn hiển thị tên của tài khoản). Danh tính được liên kết cuối cùng chỉ có thể được hủy liên kết bằng mật khẩu hiện tại của tài khoản, và hoàn toàn không thể hủy liên kết nếu `OIDC_DISABLE_LOCAL_AUTH` được đặt.

Địa chỉ email từ nhà cung cấp chỉ được lưu nếu nhà cung cấp đánh dấu chúng là đã xác minh (hoặc hoàn toàn bỏ qua claim `email_verified`); nếu không, quá trình đăng nhập vẫn tiếp tục nhưng không lưu địa chỉ email. Vì địa chỉ email không bắt buộc phải duy nhất (kể từ Gramps Web API 3.22), địa chỉ vẫn được lưu ngay cả khi một tài khoản khác đã sử dụng địa chỉ đó.

## Đăng xuất OIDC

Gramps Web hỗ trợ Đăng xuất một lần (SSO logout) cho các nhà cung cấp OIDC. `GET /api/oidc/logout/` tra cứu `end_session_endpoint` của nhà cung cấp và trả về endpoint này dưới dạng `logout_url` trong phản hồi; chính frontend Gramps Web sẽ điều hướng trình duyệt đến đó để thực sự kết thúc phiên tại nhà cung cấp danh tính. `logout_url` là `null` khi nhà cung cấp không có `end_session_endpoint`.

:::caution[Token không bị thu hồi khi đăng xuất]
Đăng xuất chỉ kết thúc phiên trình duyệt; hiện không có cách nào thu hồi token Gramps Web đã được cấp. Token vẫn hợp lệ cho đến khi hết hạn (`JWT_ACCESS_TOKEN_EXPIRES`, mặc định 15 phút đối với access token), bất kể người dùng đã đăng xuất khỏi Gramps Web hoặc nhà cung cấp danh tính hay chưa.
:::

## Khắc phục sự cố

Hãy bắt đầu tại điểm quá trình đăng nhập dừng lại và đi theo nhánh tương ứng. Gramps Web ghi nhật ký lý do callback thất bại (tìm `OIDC callback error for provider` trong nhật ký máy chủ), thường cụ thể hơn thông báo hiển thị trong trình duyệt.

**1. Nút đăng nhập có bị thiếu không?**

- Kiểm tra `<BASE_URL>/api/oidc/config/`. Nếu `enabled` là `false` hoặc `providers` trống, OIDC chưa được cấu hình: `OIDC_ENABLED` phải là `True`, và nhà cung cấp tùy chỉnh cần cả `OIDC_ISSUER` lẫn `OIDC_CLIENT_ID`.
- Nhà cung cấp tích hợp sẵn (Google, Microsoft) chỉ được đăng ký nếu cả client ID và client secret của nhà cung cấp đó đều được đặt.
- Kiểm tra nhật ký máy chủ lúc khởi động để tìm `Could not load discovery document`. Điều này có nghĩa là máy chủ không thể truy cập `<issuer>/.well-known/openid-configuration` (hoặc `OIDC_OPENID_CONFIG_URL`). Hệ thống sẽ thử lại khi sử dụng lần đầu, nhưng container Gramps Web phải tự phân giải và truy cập được URL issuer, không chỉ trình duyệt của bạn.

**2. Trình duyệt có nhận lỗi ngay sau khi được chuyển đến nhà cung cấp không?**

Lỗi được hiển thị bởi nhà cung cấp danh tính, trước khi bạn đăng nhập.

- *"redirect URI mismatch"* (hoặc tương tự): URI chuyển hướng đã đăng ký tại nhà cung cấp phải khớp chính xác, bao gồm scheme, host, port và ID nhà cung cấp. Xem [URI chuyển hướng bắt buộc](#required-redirect-uris). Lưu ý rằng URI này được tạo từ `BASE_URL`, nên `BASE_URL` sai sẽ tạo ra URI chuyển hướng sai.
- *Lỗi PKCE* (ví dụ `invalid_request`, "code challenge required", hoặc thiếu tham số `code_challenge`): nhà cung cấp yêu cầu PKCE nhưng Gramps Web không gửi. Chuyển đến [nhánh PKCE](#pkce-branch) bên dưới.

**3. Nhà cung cấp chấp nhận đăng nhập nhưng Gramps Web sau đó hiển thị lỗi?**

- *`mismatching_state`, hoặc lỗi đề cập đến session hoặc state*: trình duyệt không gửi lại cookie phiên mà Gramps Web đã đặt khi bắt đầu đăng nhập. Cookie này cũng chứa trình xác minh mã PKCE. Hãy đảm bảo địa chỉ trong trình duyệt khớp với `BASE_URL` (cùng scheme và host), proxy ngược chuyển tiếp cookie và host ban đầu, đồng thời quá trình đăng nhập được bắt đầu và hoàn tất trong cùng một tab hoặc cửa sổ trình duyệt.
- *`OIDC authentication failed for <provider>` (HTTP 401)*: kiểm tra nhật ký máy chủ để biết nguyên nhân bên dưới. Các nguyên nhân phổ biến là client secret sai, URL issuer không khớp với claim `iss` của token, và nhà cung cấp trả về lỗi cho callback (ví dụ PKCE, xem bên dưới).
- *Quá nhiều lần thử*: các endpoint đăng nhập và callback bị giới hạn tốc độ (5 yêu cầu mỗi phút). Hãy chờ một phút rồi thử lại.

**4. Đăng nhập thành công nhưng bạn thấy "Account Under Review" hoặc không thể làm gì?**

Tài khoản mới được tạo ở trạng thái vô hiệu hóa trừ khi ánh xạ vai trò gán cho tài khoản một vai trò. Xem [Đăng nhập lần đầu và khởi tạo](#first-login-and-bootstrapping) và [Cách hoạt động của ánh xạ vai trò](#role-mapping-behavior). Quản trị viên cũng có thể kích hoạt tài khoản trong Cài đặt > Quản trị > Quản lý người dùng.

### Nhánh PKCE

Gramps Web quyết định có sử dụng PKCE hay không khi bắt đầu đăng nhập (xem [PKCE](#pkce)). Để tìm hiểu điều gì đã xảy ra với cấu hình của bạn, hãy lần lượt trả lời các câu hỏi sau:

1. **`OIDC_PKCE` có được đặt không?** (Đối với các nhà cung cấp tích hợp sẵn, là `OIDC_GOOGLE_PKCE` hoặc `OIDC_MICROSOFT_PKCE`.)
    - `True`: PKCE được sử dụng. Bỏ qua đến câu hỏi 3.
    - `False`: PKCE được chủ ý tắt và tài liệu discovery của nhà cung cấp bị bỏ qua. Nếu nhà cung cấp yêu cầu PKCE, hãy xóa thiết lập này hoặc đặt thành `True`.
    - Chưa đặt hoặc để trống: tiếp tục với câu hỏi 2.
2. **Tài liệu discovery có liệt kê `S256` không?** Mở `<issuer>/.well-known/openid-configuration` và tìm `S256` trong `code_challenge_methods_supported`.
    - Có: PKCE được tự động sử dụng. Tiếp tục với câu hỏi 3.
    - Không hoặc thiếu trường này: PKCE **không** được sử dụng. Đặt `OIDC_PKCE` thành `True` nếu nhà cung cấp yêu cầu. Đồng thời kiểm tra nhật ký máy chủ để tìm `Could not check the provider for PKCE support`, nghĩa là không thể lấy tài liệu discovery và do đó PKCE được giữ ở trạng thái tắt.
3. **PKCE có thực sự được gửi không?** Bắt đầu đăng nhập và xem địa chỉ của trang đăng nhập nhà cung cấp (hoặc lần chuyển hướng đầu tiên trong tab network của trình duyệt). Địa chỉ này phải chứa `code_challenge=` và `code_challenge_method=S256`.
    - Có, nhưng đăng nhập vẫn thất bại tại callback: nhà cung cấp đã từ chối trình xác minh mã. Cookie phiên có thể đã bị mất giữa lần chuyển hướng và callback (xem nhánh 3 ở trên), hoặc nhà cung cấp không hỗ trợ `S256`; trong trường hợp đó, hãy đặt `OIDC_PKCE` thành `False` nếu nhà cung cấp không yêu cầu PKCE.
    - Không có: các thiết lập ở trên chưa được áp dụng. Kiểm tra biến môi trường có đúng tiền tố và giá trị viết thường hay không (ví dụ `GRAMPSWEB_OIDC_PKCE=true` trong Docker; `True` không được đọc như một boolean), khởi động lại máy chủ và xem lại cấu hình.

:::note
Khi PKCE được bật tại nhà cung cấp ở chế độ *tùy chọn*, hoặc hoàn toàn không được bật, đăng nhập vẫn hoạt động bất kể Gramps Web có gửi challenge hay không. Chỉ các nhà cung cấp (hoặc client) được cấu hình để *bắt buộc* PKCE mới khiến thiết lập này trở nên quan trọng.
:::

## Cấu hình mẫu

### Nhà cung cấp OIDC tùy chỉnh (Keycloak)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom OIDC Configuration
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Family SSO"
OIDC_SCOPES="openid email profile"
OIDC_AUTO_REDIRECT=True  # Optional: automatically redirect to SSO login
OIDC_DISABLE_LOCAL_AUTH=True  # Optional: disable username/password login

# Optional: Role mapping from OIDC groups to Gramps roles
OIDC_ROLE_CLAIM="groups"  # or "roles" depending on your provider
OIDC_GROUP_ADMIN="gramps-admins"
OIDC_GROUP_EDITOR="gramps-editors"
OIDC_GROUP_MEMBER="gramps-members"

EMAIL_HOST="mail.example.com"
EMAIL_PORT=465
EMAIL_USE_SSL=True  # Use implicit SSL for port 465
EMAIL_HOST_USER="gramps@example.com"
EMAIL_HOST_PASSWORD="..." # your SMTP password
DEFAULT_FROM_EMAIL="gramps@example.com"
```

### Nhà cung cấp tích hợp sẵn (Google)

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Nhiều nhà cung cấp

Bạn có thể bật đồng thời nhiều nhà cung cấp OIDC:

```python
TREE="My Family Tree"
BASE_URL="https://mytree.example.com"
SECRET_KEY="..."  # your secret key
USER_DB_URI="sqlite:////path/to/users.sqlite"

# Custom provider
OIDC_ENABLED=True
OIDC_ISSUER="https://auth.example.com/realms/myrealm"
OIDC_CLIENT_ID="gramps-web"
OIDC_CLIENT_SECRET="your-client-secret"
OIDC_NAME="Company SSO"

# Google OAuth
OIDC_GOOGLE_CLIENT_ID="your-google-client-id"
OIDC_GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Microsoft OAuth
OIDC_MICROSOFT_CLIENT_ID="your-microsoft-client-id"
OIDC_MICROSOFT_CLIENT_SECRET="your-microsoft-client-secret"
```

### Pocket ID

Tạo một client OIDC trong Pocket ID với URI chuyển hướng `<BASE_URL>/api/oidc/callback/custom` (xem [URI chuyển hướng bắt buộc](#required-redirect-uris)). Nếu bạn bật "Require PKCE" cho client, không cần cấu hình bổ sung cho Gramps Web, vì Pocket ID công bố hỗ trợ PKCE trong tài liệu discovery của mình. Sau đó cấu hình:

```
GRAMPSWEB_OIDC_ENABLED=True
GRAMPSWEB_OIDC_ISSUER=https://id.example.com
GRAMPSWEB_OIDC_CLIENT_ID=<client id>
GRAMPSWEB_OIDC_CLIENT_SECRET=<client secret>
GRAMPSWEB_OIDC_NAME=Pocket ID
```

### Authelia

Hướng dẫn thiết lập OIDC do cộng đồng biên soạn cho Gramps Web có sẵn trên [trang web tài liệu chính thức của Authelia](https://www.authelia.com/integration/openid-connect/clients/gramps/).

### Keycloak

Phần lớn cấu hình cho Keycloak có thể giữ nguyên mặc định (*Client → Create client → Client authentication ON*).
Có một vài ngoại lệ:

1. **OpenID scope** – Scope `openid` không được bao gồm mặc định trong mọi phiên bản Keycloak. Để tránh sự cố, hãy thêm thủ công: *Client → [Gramps client] → Client scopes → Add scope → Name: `openid` → Set as default.*
2. **Vai trò** – Vai trò có thể được gán ở cấp client hoặc trên toàn cục theo realm.

    * Nếu bạn sử dụng vai trò client, hãy đặt tùy chọn cấu hình `OIDC_ROLE_CLAIM` thành: `resource_access.[gramps-client-name].roles`
    * Để Gramps thấy các vai trò, hãy điều hướng đến *Client Scopes* (phần cấp cao nhất, không nằm dưới client cụ thể), sau đó: *Roles → Mappers → client roles → Add to userinfo → ON.*
