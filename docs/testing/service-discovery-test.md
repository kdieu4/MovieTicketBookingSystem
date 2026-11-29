# Kiểm thử Service Discovery (2.3)

Thứ tự chạy: eureka-server (8761) → movie-service (8083) → user-service (8081) → booking-service (8082). RabbitMQ chạy ở localhost:5672 (không bắt buộc cho các test case này).

Dữ liệu mẫu: `showtimeId = 43010`, ghế A1 (`7543`), A2 (`7568`), B1 (`7575`), B2 (`7570`). Mỗi lần gọi dùng `requestId` mới.

| TC | Tên test case | Thao tác | Kết quả mong đợi | Minh chứng |
|----|---------------|----------|------------------|------------|
| TC1 | Đăng ký dịch vụ vào Registry | Mở http://localhost:8761 | `BOOKING-SERVICE`, `MOVIE-SERVICE`, `USER-SERVICE` ở trạng thái UP | Ảnh dashboard Eureka |
| TC2 | Gọi Provider bằng Service ID | `POST localhost:8083/api/holdSeats?showtimeId=43010` (body: `sessionId`, `seatIds`), sau đó `POST localhost:8082/api/bookings` cùng `sessionId` | `201 Created`, booking `PENDING` | Ảnh Postman |
| TC3 | Không hardcode IP và port | Mở `application.properties` và `MovieServiceClient.java` của booking-service | `base-url=http://movie-service`, `http://user-service`; không còn `localhost:8081/8083` | Ảnh code |
| TC4 | Provider dừng, trả 503 | Dừng movie-service (Ctrl+C), gọi lại `POST /api/bookings` với `requestId` mới | `503 SERVICE_UNAVAILABLE`, booking-service vẫn chạy | Ảnh Postman |
| TC5 | Registry gỡ instance đã dừng | Tải lại dashboard Eureka | `MOVIE-SERVICE` biến mất khỏi danh sách | Ảnh dashboard |
| TC6 | Provider tự đăng ký lại | Chạy lại movie-service, chờ khoảng 30 giây, tải lại dashboard | `MOVIE-SERVICE` UP trở lại | Ảnh dashboard |
| TC7 | Gọi lại thành công sau khi phục hồi | Giữ ghế mới (`holdSeats`), gọi lại `POST /api/bookings` với `sessionId` và `requestId` mới | `201 Created`, không restart booking-service | Ảnh Postman |

Ghi chú: Consumer lưu danh sách instance khoảng 30 giây, nên nếu TC4 vẫn ra `201` thì chờ vài giây rồi gửi lại; ở TC7 nếu còn `503` thì chờ thêm 20–30 giây.
