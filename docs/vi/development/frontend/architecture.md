---
title: Kiến trúc
description: 'Kiến trúc frontend của Gramps Web: web component, luồng dữ liệu và xác thực.'
---

## Các component

Frontend được xây dựng từ các web component. Chúng được định nghĩa trong các tệp Javascript trong thư mục `src`.

Thông thường, mỗi tệp định nghĩa một component, bắt đầu bằng
```javascript
class GrampsjsSomeElement extends LitElement
```
và kết thúc bằng
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
định nghĩa phần tử HTML mới `grampsjs-some-element`, có thể được sử dụng ở nơi khác.

Điểm vào chính, được bao gồm trong `index.html` , là phần tử `gramps-js` được định nghĩa trong `GrampsJs.js`. Phần tử này chứa định nghĩa của tất cả các trang riêng lẻ (tương ứng đơn giản với các phần tử được hiển thị hoặc ẩn dựa trên route/URL), menu và định tuyến.

Các component trong thư mục `src/views` thường tương ứng với các component toàn trang lấy dữ liệu từ backend (ví dụ: chế độ xem danh sách người), trong khi các component trong `src/components` thường là các khối dựng nhỏ hơn được sử dụng bên trong các chế độ xem và lấy dữ liệu từ các thuộc tính do phần tử cha cung cấp. Tuy nhiên, sự phân tách này không nghiêm ngặt.

## Luồng dữ liệu

Dữ liệu được trao đổi với Backend/API thông qua các phương thức `apiGet`, `apiPut` và `apiPost` trong `src/api.js`, các phương thức này tự động xử lý việc xác thực.

Dữ liệu được truyền từ các component cha đến các component con thông qua các thuộc tính (xem ví dụ [tài liệu Lit](https://lit.dev/docs/components/properties/)).

Khi cần truyền dữ liệu ngược từ một component con đến một component cha, các sự kiện tùy chỉnh được sử dụng. Bạn có thể kích hoạt chúng bằng hàm `fireEvent` trong `src/api.js` và lắng nghe bằng cú pháp `@` của Lit [(tài liệu)](https://lit.dev/docs/components/events/).

## Xác thực

Refresh token và token xác thực được lưu trữ trong bộ nhớ cục bộ của trình duyệt. Mỗi khi thực hiện một lệnh gọi API và token hết hạn, refresh token đã lưu trữ sẽ được sử dụng để lấy access token mới, sau đó lệnh gọi API được thực hiện lại.

Phạm vi ủy quyền của người dùng, được lưu trữ trong các claim của access token, được lấy bằng hàm `getPermissions` và được sử dụng trong phần tử cấp cao nhất `GrampsJs` để thiết lập các thuộc tính boolean `canAdd`, `canEdit`, `canManageUsers`. Các thuộc tính này được truyền xuống các phần tử con để triển khai chức năng dành riêng cho việc ủy quyền.
