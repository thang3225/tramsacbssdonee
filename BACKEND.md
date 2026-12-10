# Backend triển khai

Dự án đã có backend Node.js dùng thư viện chuẩn, API lưu thông báo trong `data/notifications.json` và phục vụ luôn các trang web. Nền tảng hosting cần hỗ trợ chạy ứng dụng Node.js và lưu trữ tệp bền vững (persistent disk/volume); nếu hosting xóa ổ đĩa khi khởi động lại, hãy gắn volume cho thư mục `data`.

## Cấu hình trên hosting

1. Đưa toàn bộ dự án lên dịch vụ hosting Node.js có persistent disk.
2. Đặt lệnh khởi chạy theo script `start` trong `package.json` (`node server.js`). Hosting thường tự cung cấp biến `PORT`.
3. Tạo hai biến môi trường bí mật trên hosting: `ADMIN_USERNAME` và `ADMIN_PASSWORD`. Không ghi mật khẩu thật vào tệp JavaScript hoặc kho mã nguồn.
4. Mở URL của ứng dụng. Các trang Guest và Admin phải cùng domain để dùng chung API.

API đăng nhập Admin trả về token phiên có thời hạn 12 giờ. Guest gửi thông báo đến `POST /api/notifications`; Admin đọc/xóa thông báo tại `GET`/`DELETE /api/notifications` với token Bearer. Admin kiểm tra cập nhật định kỳ, nên không cần cấu hình dịch vụ push riêng.

Khi backend không khả dụng, trang vẫn giữ cơ chế lưu cục bộ để dùng thử trên một trình duyệt. Chỉ thông báo đã gửi thành công tới API mới được chia sẻ giữa các thiết bị. Để có đồng bộ đáng tin cậy, cần dùng hosting có lưu trữ bền vững cho `data/notifications.json`.
