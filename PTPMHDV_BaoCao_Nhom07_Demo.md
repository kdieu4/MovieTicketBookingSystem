# ĐẠI HỌC CÔNG NGHIỆP HÀ NỘI

## TRƯỜNG CÔNG NGHỆ THÔNG TIN VÀ TRUYỀN THÔNG

&nbsp;

**BÁO CÁO BÀI TẬP LỚN HỌC PHẦN PHÁT TRIỂN PHẦN MỀM HƯỚNG DỊCH VỤ**

&nbsp;

# XÂY DỰNG ỨNG DỤNG QUẢN LÝ ĐẶT VÉ XEM PHIM

&nbsp;

| | |
| --- | --- |
| **Giảng viên hướng dẫn** | ThS. Hoàng Quang Huy |
| **Nhóm** | 07 |
| **Sinh viên thực hiện** | Hoàng Thanh Diệu |
| | Lường Thị Linh Đan |
| | Đào Gia Huy |
| | Lê Quang Hiếu |
| **Lớp** | 20261IT6151005 |
| **Khóa** | 19 |

&nbsp;

**Hà Nội, tháng 10 năm 2026**

---

# LỜI NÓI ĐẦU

Đặt vé xem phim là việc quen thuộc: chọn phim, chọn rạp, chọn giờ, chọn ghế, trả tiền. Làm được tất cả trên web trong vài phút thì tiện hơn nhiều so với xếp hàng ở quầy. Phần khó nằm ở phía sau. Ghế phải được giữ cho đúng người, đúng thời hạn. Thanh toán có thể đến muộn hoặc lặp lại. Một dịch vụ hỏng không được kéo cả hệ thống xuống.

Nhóm chúng em chọn đề tài “Xây dựng ứng dụng quản lý đặt vé xem phim” theo kiến trúc Microservices. Hệ thống gồm các dịch vụ xác thực, người dùng, phim và lịch chiếu, đặt vé, thanh toán; phía trước có API Gateway và Service Discovery. Các dịch vụ gọi nhau bằng REST khi cần trả lời ngay, và gửi sự kiện qua RabbitMQ khi không cần chờ. Báo cáo đi từ mã nguồn có trong repository: đọc cấu hình, entity, controller, service rồi mới viết yêu cầu, thiết kế và phần kiểm thử.

Chỗ nào chưa có minh chứng, báo cáo ghi rõ là chưa có. Chức năng mới dừng ở thiết kế cũng được đánh dấu như vậy, để người đọc không nhầm giữa phần đã chạy và phần còn nằm trên giấy.

Thời gian và kinh nghiệm còn hạn chế nên báo cáo khó tránh thiếu sót. Nhóm chúng em mong nhận được góp ý của thầy và các bạn để tiếp tục hoàn thiện sản phẩm.

Nhóm chúng em xin chân thành cảm ơn.

---

# MỤC LỤC

- [DANH MỤC TỪ VIẾT TẮT](#danh-mục-từ-viết-tắt)
- [DANH MỤC HÌNH VẼ](#danh-mục-hình-vẽ)
- [DANH MỤC BẢNG BIỂU](#danh-mục-bảng-biểu)
- [CHƯƠNG 1. TỔNG QUAN VÀ CƠ SỞ LÝ THUYẾT](#chương-1-tổng-quan-và-cơ-sở-lý-thuyết)
  - [1.1. Đặt vấn đề và tổng quan dự án](#11-đặt-vấn-đề-và-tổng-quan-dự-án)
  - [1.2. Mục tiêu của dự án](#12-mục-tiêu-của-dự-án)
  - [1.3. Ý nghĩa thực tiễn](#13-ý-nghĩa-thực-tiễn)
  - [1.4. Đối tượng và phạm vi nghiên cứu](#14-đối-tượng-và-phạm-vi-nghiên-cứu)
  - [1.5. Cơ sở lý thuyết và công nghệ áp dụng](#15-cơ-sở-lý-thuyết-và-công-nghệ-áp-dụng)
  - [1.6. Phương pháp thực hiện](#16-phương-pháp-thực-hiện)
  - [1.7. Mức độ hoàn thiện của hệ thống](#17-mức-độ-hoàn-thiện-của-hệ-thống)
  - [1.8. Cấu trúc báo cáo](#18-cấu-trúc-báo-cáo)
- [CHƯƠNG 2. PHÂN TÍCH VÀ ĐẶC TẢ YÊU CẦU](#chương-2-phân-tích-và-đặc-tả-yêu-cầu)
  - [2.1. Mô tả bài toán](#21-mô-tả-bài-toán)
  - [2.2. Đặc tả yêu cầu chức năng](#22-đặc-tả-yêu-cầu-chức-năng)
  - [2.3. Đặc tả yêu cầu dữ liệu](#23-đặc-tả-yêu-cầu-dữ-liệu)
  - [2.4. Yêu cầu phi chức năng](#24-yêu-cầu-phi-chức-năng)
  - [2.5. Mô hình hóa chức năng](#25-mô-hình-hóa-chức-năng)
- [CHƯƠNG 3. THIẾT KẾ HỆ THỐNG](#chương-3-thiết-kế-hệ-thống)
  - [3.1. Thiết kế cơ sở dữ liệu](#31-thiết-kế-cơ-sở-dữ-liệu)
  - [3.2. Thiết kế Backend](#32-thiết-kế-backend)
  - [3.3. Thiết kế Frontend](#33-thiết-kế-frontend)
- [CHƯƠNG 4. CÀI ĐẶT VÀ KIỂM THỬ](#chương-4-cài-đặt-và-kiểm-thử)
  - [4.1. Cài đặt](#41-cài-đặt)
  - [4.2. Kiểm thử chức năng](#42-kiểm-thử-chức-năng)
  - [4.3. Kiểm thử hiệu năng](#43-kiểm-thử-hiệu-năng)
- [KẾT LUẬN VÀ KIẾN NGHỊ](#kết-luận-và-kiến-nghị)
- [TÀI LIỆU THAM KHẢO](#tài-liệu-tham-khảo)

---

# DANH MỤC TỪ VIẾT TẮT

| Viết tắt | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| API | Application Programming Interface | Giao diện lập trình ứng dụng |
| BFF | Backend for Frontend | Lớp trung gian phía máy chủ cho giao diện |
| CORS | Cross-Origin Resource Sharing | Chia sẻ tài nguyên giữa các nguồn khác nhau |
| DB | Database | Cơ sở dữ liệu |
| ERD | Entity Relationship Diagram | Sơ đồ thực thể liên kết |
| HTTP | Hypertext Transfer Protocol | Giao thức truyền tải siêu văn bản |
| IPN | Instant Payment Notification | Thông báo thanh toán tức thời |
| JWT | JSON Web Token | Mã thông báo JSON |
| RBAC | Role-Based Access Control | Kiểm soát truy cập theo vai trò |
| REST | Representational State Transfer | Kiến trúc truyền trạng thái đại diện |
| SRS | Software Requirements Specification | Đặc tả yêu cầu phần mềm |
| TMDB | The Movie Database | Cơ sở dữ liệu phim trực tuyến |
| UI | User Interface | Giao diện người dùng |
| UC | Use Case | Ca sử dụng |
| VNPay | Vietnam Payment | Cổng thanh toán VNPay |
| QR | Quick Response | Mã phản hồi nhanh |

---

# DANH MỤC HÌNH VẼ

| Hình | Tên hình |
| --- | --- |
| Hình 1.1 | Kiến trúc tổng thể của hệ thống |
| Hình 2.1 | Biểu đồ use case tổng quan |
| Hình 2.2 | Biểu đồ use case phân rã phía khách hàng |
| Hình 2.3 | Biểu đồ use case phân rã phía quản trị |
| Hình 3.1 | Sơ đồ thực thể liên kết logic |
| Hình 3.2 | Luồng đặt vé và thanh toán giữa các dịch vụ |
| Hình 3.3 | Sơ đồ triển khai bằng Docker Compose |

---

# DANH MỤC BẢNG BIỂU

| Bảng | Tên bảng |
| --- | --- |
| Bảng 1.1 | Thành phần công nghệ của hệ thống |
| Bảng 1.2 | Mức độ hoàn thiện của các nhóm chức năng |
| Bảng 2.1 | Tác nhân và quyền hạn trong mã nguồn |
| Bảng 2.2 | Tổng hợp use case phía khách hàng |
| Bảng 2.3 | Tổng hợp use case phía quản trị |
| Bảng 2.4 | Tổng hợp mức độ triển khai chức năng |
| Bảng 2.5 | Danh sách bảng dữ liệu theo dịch vụ |
| Bảng 2.6 | Yêu cầu phi chức năng |
| Bảng 3.1 | Các bảng và khóa chính |
| Bảng 3.2 | Cột của bảng `movies` |
| Bảng 3.3 | Cột của bảng `showtimes` |
| Bảng 3.4 | Cột của bảng `showtime_seats` |
| Bảng 3.5 | Cột của bảng `bookings` |
| Bảng 3.6 | Cột của bảng `booking_details` |
| Bảng 3.7 | Cột của bảng `payments` |
| Bảng 3.8 | Cột của bảng `users` (schema `mtbs_auth`) |
| Bảng 3.9 | Cột của bảng `users` (schema `public`) |
| Bảng 3.10 | Tuyến định tuyến của API Gateway |
| Bảng 3.11 | API của `auth-service` |
| Bảng 3.12 | API của `user-service` |
| Bảng 3.13 | API tra cứu của `movie-service` |
| Bảng 3.14 | API quản trị của `movie-service` |
| Bảng 3.15 | API nội bộ của `movie-service` |
| Bảng 3.16 | API của `booking-service` |
| Bảng 3.17 | API của `payment-service` |
| Bảng 3.18 | Sự kiện RabbitMQ giữa các dịch vụ |
| Bảng 3.19 | Danh sách màn hình frontend |
| Bảng 3.20 | Tuyến BFF trong Next.js |
| Bảng 4.1 | Biến môi trường chính |
| Bảng 4.2 | Cổng dịch vụ khi chạy local |
| Bảng 4.3 | Các lớp kiểm thử tự động |
| Bảng 4.4 | Kết quả kiểm thử tích hợp phần 2.2 |
| Bảng 4.5 | Kịch bản kiểm thử chức năng |
| Bảng 4.6 | Kế hoạch kiểm thử hiệu năng |

---

# CHƯƠNG 1. TỔNG QUAN VÀ CƠ SỞ LÝ THUYẾT

## 1.1. Đặt vấn đề và tổng quan dự án

Một rạp có ba việc phải lo cùng lúc: lịch chiếu thay đổi, trạng thái ghế phải đúng ở từng giây, và tiền phải vào đúng đơn. Gộp cả ba vào một ứng dụng nguyên khối thì lúc đầu nhanh, về sau mỗi lần sửa thanh toán lại phải kiểm tra cả phần tra cứu phim. Muốn chịu tải cao hơn cũng chỉ có cách nhân bản toàn bộ ứng dụng.

Dự án tách hệ thống theo miền nghiệp vụ. Mỗi miền có một dịch vụ Spring Boot riêng, giữ dữ liệu của mình và chỉ mở ra một bộ API. Trình duyệt chỉ nói chuyện với API Gateway. Gateway hỏi Eureka để tìm dịch vụ, Redis giữ token đã thu hồi, RabbitMQ chuyển sự kiện giữa đặt vé, thanh toán và phòng vé. Ứng dụng khách là website Next.js, gọi dịch vụ qua Gateway hoặc qua các tuyến BFF nội bộ để token nằm trong cookie `httpOnly`.

Phạm vi nghiệp vụ gồm xem phim đang chiếu và sắp chiếu, xem chi tiết phim kèm điểm và đánh giá từ TMDB, chọn rạp, chọn suất, chọn ghế, giữ ghế tạm thời, tạo đơn, thanh toán qua VNPay hoặc QR, xem lại vé và sửa hồ sơ. Phía quản trị có API cho phim, thể loại, rạp, phòng, ghế, suất chiếu và người dùng. Giao diện quản trị chưa làm.

## 1.2. Mục tiêu của dự án

Mục tiêu chung: một hệ thống đặt vé chạy được từ đầu đến cuối theo kiến trúc hướng dịch vụ, có đủ những thành phần hạ tầng mà kiến trúc Microservices thường cần.

Các mục tiêu cụ thể:

1. Tách miền nghiệp vụ thành năm dịch vụ độc lập: xác thực, người dùng, phim và lịch chiếu, đặt vé, thanh toán.
2. Trình duyệt chỉ làm việc với một địa chỉ duy nhất qua API Gateway.
3. Bảo vệ API bằng JWT, phân quyền theo vai trò và theo quyền sở hữu dữ liệu.
4. Giữ ghế có thời hạn, chống đặt trùng, tự nhả ghế khi hết hạn.
5. Xử lý thanh toán bất đồng bộ: thành công thì đơn sang `PAID`, ghế sang `BOOKED`; thất bại thì đơn sang `PAYMENT_FAILED` và ghế được trả lại.
6. Có giao diện web tiếng Việt dùng được trên máy tính và điện thoại.
7. Đóng gói bằng Docker Compose để chạy lại trên máy khác.

## 1.3. Ý nghĩa thực tiễn

Với học phần, dự án chạm gần đủ các nội dung chính: phân rã miền nghiệp vụ, hợp đồng API, service discovery, API Gateway, xác thực tập trung, giao tiếp đồng bộ và bất đồng bộ, xử lý lỗi phân tán, triển khai bằng container.

Với nghiệp vụ, hệ thống mô phỏng quy trình bán vé thật. Ghế được giữ 10 phút. Đơn quá hạn chuyển sang `EXPIRED`. Giao dịch thanh toán có trạng thái riêng. Khi thanh toán thất bại, hệ thống trả ghế thay vì để ghế bị khóa. Đây đều là những chỗ một hệ thống bán vé thương mại buộc phải xử lý.

Với kỹ thuật, tách dịch vụ giúp sửa một miền mà không phải biên dịch lại tất cả. Đổi cách tính giá ghế chỉ đụng `movie-service`. Thêm cổng thanh toán mới chỉ đụng `payment-service`. Hai instance `movie-service` trong Docker Compose cho thấy hệ thống có thể mở rộng theo chiều ngang.

## 1.4. Đối tượng và phạm vi nghiên cứu

### 1.4.1. Đối tượng sử dụng

| Tác nhân | Mô tả | Minh chứng trong mã nguồn |
| --- | --- | --- |
| Khách vãng lai | Xem phim, rạp, suất chiếu, sơ đồ ghế; đăng ký, đăng nhập | Các API `GET /api/get*`, `POST /auth/register`, `POST /auth/login` |
| Khách hàng đã đăng nhập | Đặt vé, thanh toán, xem vé của mình, sửa hồ sơ | `POST /api/bookings`, `GET /api/bookings/user/{userId}`, `PUT /api/users/{id}` |
| Quản trị viên (`ROLE_ADMIN`) | Quản lý phim, thể loại, rạp, phòng, ghế, người dùng | `SecurityConfig` của `movie-service` và `user-service` |
| Nhân viên (`ROLE_STAFF`) | Quản lý suất chiếu | `SecurityConfig` của `movie-service`; chưa có giao diện |

Bảng 2.1 ở chương sau ghi rõ quyền của từng tác nhân.

### 1.4.2. Phạm vi chức năng

**Phần đã làm được:**

- Đăng ký, đăng nhập, làm mới token, đăng xuất, đổi mật khẩu.
- Tra cứu phim, thể loại, rạp, phòng, ghế, suất chiếu.
- Xem chi tiết phim, điểm đánh giá và review từ TMDB.
- Giữ ghế, nhả ghế, xác nhận ghế; tạo, xem, cập nhật, hủy đơn.
- Thanh toán VNPay (tạo URL, return, IPN), tạo QR MoMo, tạo QR VietQR, endpoint mô phỏng thanh toán.
- Quản lý hồ sơ; quản trị phim, rạp, phòng, ghế, suất chiếu qua API.
- Giao diện khách hàng: trang chủ, chi tiết phim, rạp chiếu, vé của tôi, thông tin cá nhân, đăng nhập, thanh toán và các trang tĩnh.

**Phần chưa có hoặc nằm ngoài phạm vi:**

- Bắp nước, combo, khuyến mãi, mã giảm giá.
- Người dùng tự viết đánh giá phim. Review hiện lấy từ TMDB.
- Hoàn tiền, đối soát giao dịch, xuất hóa đơn.
- Giao diện quản trị và giao diện nhân viên.
- Email xác nhận đặt vé hoặc email khôi phục mật khẩu.
- Callback xác nhận của MoMo và VietQR.

## 1.5. Cơ sở lý thuyết và công nghệ áp dụng

### 1.5.1. Kiến trúc Microservices

Microservices chia hệ thống thành nhiều dịch vụ nhỏ, triển khai riêng, nói chuyện với nhau qua mạng. Mỗi dịch vụ giữ dữ liệu của mình và chỉ để lộ phần cần thiết qua API. Cách làm này cho phép mở rộng từng phần, cô lập lỗi và để nhiều nhóm làm việc song song. Đổi lại, vận hành phức tạp hơn: phải có cơ chế tìm dịch vụ, phải xử lý giao dịch trải qua nhiều dịch vụ, và phải theo dõi log tập trung.

Dự án chọn ranh giới theo miền nghiệp vụ, không theo tầng kỹ thuật:

- `auth-service` giữ tài khoản, mật khẩu, vai trò và token.
- `user-service` giữ hồ sơ công khai của người dùng.
- `movie-service` giữ phim, rạp, phòng, ghế, suất chiếu và trạng thái ghế.
- `booking-service` giữ đơn đặt vé và ghế của từng đơn.
- `payment-service` giữ giao dịch và làm việc với cổng thanh toán.

Hình 1.1. Kiến trúc tổng thể của hệ thống

```mermaid
flowchart TB
    FE[Next.js Frontend :3000]
    GW[API Gateway :8080]
    EU[Eureka Server :8761]
    AU[auth-service :8085]
    US[user-service :8081]
    MO[movie-service :8083 / :8093]
    BO[booking-service :8082]
    PA[payment-service :8084]
    DB[(Supabase PostgreSQL)]
    RD[(Redis)]
    MQ[(RabbitMQ)]
    EX[VNPay / MoMo / VietQR / TMDB]

    FE --> GW
    GW -. tra cứu .-> EU
    GW --> AU
    GW --> US
    GW --> MO
    GW --> BO
    GW --> PA
    AU --> DB
    US --> DB
    MO --> DB
    BO --> DB
    PA --> DB
    AU --> RD
    GW --> RD
    MO --> MQ
    BO --> MQ
    PA --> MQ
    PA --> EX
    MO --> EX
```

### 1.5.2. API Gateway và Service Discovery

Gateway nhận mọi request từ trình duyệt, định tuyến theo đường dẫn, thêm CORS và chặn các đường dẫn nội bộ. Dự án dùng Spring Cloud Gateway chạy WebFlux. Gateway đăng ký với Eureka và chuyển tiếp bằng `lb://<service-name>`.

Eureka là nơi giữ danh sách dịch vụ. Mỗi dịch vụ tự đăng ký lúc khởi động rồi gửi nhịp tim đều đặn. Gateway và các dịch vụ khác hỏi Eureka để lấy địa chỉ, không cần cấu hình cứng. Khi có hai instance `movie-service`, Gateway chia request theo tên dịch vụ.

### 1.5.3. Giao tiếp bất đồng bộ với Message Broker

Việc gì cần trả lời ngay thì đi REST. Việc gì đã xảy ra rồi thì gửi qua RabbitMQ, để bên gửi không phải chờ bên nhận. Dự án dùng một `DirectExchange` tên `booking.exchange` với ba routing key:

- `booking.created`: `booking-service` phát khi đơn được tạo; `payment-service` nhận để tạo giao dịch.
- `payment.completed`: `payment-service` phát khi có kết quả thanh toán; `booking-service` nhận để cập nhật đơn.
- `booking.paid`: `booking-service` phát sau khi đơn sang `PAID`; `movie-service` nhận để chuyển ghế sang `BOOKED`.

Nhờ vậy `movie-service` không phải gọi ngược `booking-service`, còn `booking-service` không phải chờ `payment-service` xử lý xong mới trả kết quả cho người dùng.

### 1.5.4. Công nghệ triển khai

Bảng 1.1. Thành phần công nghệ của hệ thống

| Thành phần | Công nghệ | Phiên bản / ghi chú |
| --- | --- | --- |
| Ngôn ngữ backend | Java | 17 (riêng `auth-service`, `payment-service` dùng 21) |
| Framework backend | Spring Boot | 4.1.1; `auth-service` 4.1.2 |
| Hệ sinh thái Cloud | Spring Cloud | 2025.1.4 |
| API Gateway | Spring Cloud Gateway WebFlux | Định tuyến theo `Path` |
| Service Discovery | Netflix Eureka | `eureka-server` cổng 8761 |
| Bảo mật | Spring Security OAuth2 Resource Server | JWT HS256 |
| Thư viện JWT | `jjwt` | 0.11.5, chỉ dùng trong `auth-service` |
| Cơ sở dữ liệu | PostgreSQL trên Supabase | Dùng chung một database |
| ORM | Spring Data JPA / Hibernate | `ddl-auto=none` |
| Cache / token | Redis | Lưu token thu hồi và refresh token |
| Message Broker | RabbitMQ | `DirectExchange` |
| Frontend | Next.js | 15.5.29, App Router |
| Thư viện UI | React | 19 |
| Ngôn ngữ frontend | TypeScript / JavaScript | Thành phần chính viết `.jsx` |
| CSS | Tailwind CSS | 4 |
| Triển khai | Docker Compose | 11 container |
| Kiểm thử tích hợp | Postman Collection | Kịch bản phần 2.2 |

## 1.6. Phương pháp thực hiện

Nhóm thực hiện theo bốn bước:

1. **Khảo sát mã nguồn.** Đọc cấu hình, entity, controller, service, repository, thành phần messaging và frontend để xác định hành vi thật. Mã nguồn và cấu hình được ưu tiên hơn tài liệu mô tả.
2. **Đặc tả yêu cầu.** Từ hành vi đã xác minh, viết lại use case, dữ liệu vào/ra, tiền điều kiện và luồng lỗi. Chức năng không có mã nguồn được đánh dấu “mới ở mức thiết kế”.
3. **Thiết kế.** Mô tả kiến trúc, cơ sở dữ liệu, hợp đồng API và giao diện. Các sơ đồ trong báo cáo được dựng lại từ mã nguồn, không sao chép từ hệ thống khác.
4. **Kiểm thử.** Tổng hợp các test tự động có trong repository và kết quả chạy Postman đã lưu trong `docs/testing/`. Phần chưa có kết quả được ghi rõ là chưa kiểm thử.

## 1.7. Mức độ hoàn thiện của hệ thống

Bảng 1.2. Mức độ hoàn thiện của các nhóm chức năng

| Nhóm chức năng | Mức độ | Minh chứng |
| --- | --- | --- |
| Đăng ký, đăng nhập, làm mới token, đăng xuất | Đã triển khai | `AuthenticationController`, `AuthenticationServiceImpl`, `JwtServiceImpl` |
| Phân quyền theo vai trò | Triển khai một phần | Có `ROLE_ADMIN`, `ROLE_STAFF` trong `SecurityConfig`; đăng ký không gán vai trò; chưa có giao diện quản trị |
| Quản lý hồ sơ người dùng | Đã triển khai | `UserController`, `UserServiceImpl` |
| Tra cứu phim, thể loại, rạp, suất chiếu | Đã triển khai | `MovieController`, `CinemaController`, `ShowtimeController`, `GenreController` |
| Xem review và điểm TMDB | Đã triển khai | `TmdbClient`, `TmdbService`, `GET /api/getMovieReviews` |
| Chọn và giữ ghế | Đã triển khai | `ShowtimeServiceImpl`, `ShowtimeSeatRepository`, job dọn ghế |
| Tạo đơn đặt vé, chống trùng | Đã triển khai | `BookingServiceImpl`, `client_request_id` |
| Hủy đơn chưa thanh toán | Đã triển khai | `DELETE /api/bookings/{id}`, trả ghế qua API nội bộ |
| Tự động hết hạn đơn | Đã triển khai | `BookingExpiryScheduler` |
| Thanh toán VNPay | Đã triển khai | `VNPayService`, `/vnpay`, `/vnpay/return`, `/vnpay/ipn` |
| Thanh toán MoMo | Triển khai một phần | Chỉ sinh QR, chưa có callback xác nhận |
| Thanh toán VietQR | Triển khai một phần | Chỉ sinh QR, chưa có callback xác nhận |
| Mô phỏng thanh toán để kiểm thử | Đã triển khai | `POST /api/v1/payments/mock` |
| Quản lý phim/rạp/phòng/ghế/suất chiếu | Đã triển khai ở tầng API | Các endpoint `create/update/delete` trong `movie-service` |
| Giao diện quản trị | Không tìm thấy minh chứng | Không có route quản trị trong `frontend/app` |
| Bắp nước, combo, khuyến mãi | Không tìm thấy minh chứng | Không có entity, bảng hoặc endpoint |
| Đánh giá phim do người dùng tạo | Không tìm thấy minh chứng | Review lấy từ TMDB, không lưu vào DB nội bộ |
| Gửi email xác nhận/khôi phục | Không tìm thấy minh chứng | `forgotPassword` chỉ ghi log liên kết chứa token |

## 1.8. Cấu trúc báo cáo

Báo cáo gồm bốn chương:

- **Chương 1** trình bày bối cảnh, mục tiêu, phạm vi, cơ sở lý thuyết và mức độ hoàn thiện.
- **Chương 2** phân tích bài toán, đặc tả use case, dữ liệu và yêu cầu phi chức năng.
- **Chương 3** trình bày thiết kế cơ sở dữ liệu, backend từng dịch vụ và frontend.
- **Chương 4** hướng dẫn cài đặt, tổng hợp kiểm thử chức năng và kế hoạch kiểm thử hiệu năng.

---

# CHƯƠNG 2. PHÂN TÍCH VÀ ĐẶC TẢ YÊU CẦU

## 2.1. Mô tả bài toán

Khách cần một luồng ngắn: tìm phim, chọn rạp và suất, chọn ghế, trả tiền, nhận vé. Trong suốt luồng đó, một ghế của một suất chỉ được thuộc về một đơn. Khách bỏ dở thanh toán thì ghế phải trả lại cho người khác.

Quản trị viên cập nhật danh mục phim, rạp, phòng, ghế và lịch chiếu. Nhân viên tạo và chỉnh suất chiếu. Khách hàng thường không được làm những việc này.

Phía kỹ thuật có bốn điểm đáng chú ý:

- Phim và lịch chiếu được đọc nhiều, ghi ít. Ghế thì ngược lại: ghi liên tục trong thời gian ngắn.
- Trạng thái ghế phải kiểm tra và cập nhật trong cùng một bước, nếu không hai người có thể giữ cùng một ghế.
- Thanh toán nằm ở hệ thống bên ngoài. Kết quả về muộn, có khi về lặp.
- Người dùng có thể tải lại trang hoặc bấm thanh toán nhiều lần, nên yêu cầu tạo đơn cần một khóa chống trùng.

## 2.2. Đặc tả yêu cầu chức năng

### 2.2.1. Tác nhân và chức năng phía khách hàng

Bảng 2.1. Tác nhân và quyền hạn trong mã nguồn

| Tác nhân | Quyền | Cách xác thực |
| --- | --- | --- |
| Khách vãng lai | Đọc danh mục phim, rạp, suất chiếu, ghế; giữ/nhả ghế tạm thời | Không cần token |
| Khách hàng | Tạo đơn, xem đơn của mình, hủy đơn chưa thanh toán, sửa hồ sơ của mình | JWT, claim `userId` |
| `ROLE_STAFF` | Tạo, sửa, xóa suất chiếu | JWT, claim `roles` |
| `ROLE_ADMIN` | Toàn bộ thao tác của STAFF; quản lý phim, thể loại, rạp, phòng, ghế; xem/xóa người dùng | JWT, claim `roles` |

Bảng 2.2. Tổng hợp use case phía khách hàng

| Mã | Use case | Mức độ |
| --- | --- | --- |
| UC-01 | Đăng ký tài khoản | Đã triển khai |
| UC-02 | Đăng nhập | Đã triển khai |
| UC-03 | Tìm kiếm và xem danh sách phim | Đã triển khai |
| UC-04 | Xem chi tiết phim | Đã triển khai |
| UC-05 | Chọn rạp và suất chiếu | Đã triển khai |
| UC-06 | Chọn và giữ ghế | Đã triển khai |
| UC-07 | Tạo đơn đặt vé | Đã triển khai |
| UC-08 | Thanh toán trực tuyến | Đã triển khai một phần |
| UC-09 | Xem và hủy vé của tôi | Đã triển khai |
| UC-10 | Quản lý hồ sơ và mật khẩu | Đã triển khai một phần |

#### 2.2.1.1. UC-01. Đăng ký tài khoản

1. **Tên use case:** Đăng ký tài khoản.
2. **Tác nhân:** Khách vãng lai.
3. **Mô tả:** Khách tạo tài khoản bằng họ tên, email, số điện thoại và mật khẩu. Hệ thống lưu tài khoản xác thực và tạo hồ sơ người dùng tương ứng.
4. **Tiền điều kiện:** Email chưa tồn tại trong `mtbs_auth.users`.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản:
     1. Khách mở biểu mẫu đăng ký và nhập thông tin.
     2. Giao diện kiểm tra định dạng và yêu cầu mật khẩu xác nhận trùng khớp.
     3. Giao diện gửi `POST /auth/register`.
     4. `auth-service` kiểm tra mật khẩu xác nhận, kiểm tra email trùng, mã hóa mật khẩu và lưu tài khoản.
     5. `auth-service` gọi nội bộ `POST /api/users/internal/profiles` để tạo hồ sơ trong `user-service`.
     6. Hệ thống trả về mã tài khoản mới.
   - 5.2. Luồng rẽ nhánh:
     - Mật khẩu xác nhận không khớp: trả lỗi 400.
     - Email đã tồn tại: trả lỗi trùng dữ liệu.
     - `user-service` không tạo được hồ sơ: `auth-service` ghi log lỗi; tài khoản xác thực vẫn có thể đã được lưu.
6. **Hậu điều kiện:** Tài khoản được tạo trong schema `mtbs_auth`; hồ sơ được tạo trong `public.users` nếu bước đồng bộ thành công. Tài khoản chưa được gán vai trò nào.
7. **Điểm mở rộng:** Gán vai trò mặc định `CUSTOMER`; gửi email xác nhận; xác thực số điện thoại.

#### 2.2.1.2. UC-02. Đăng nhập

1. **Tên use case:** Đăng nhập.
2. **Tác nhân:** Khách hàng, quản trị viên, nhân viên.
3. **Mô tả:** Người dùng xác thực bằng email và mật khẩu, nhận access token và refresh token.
4. **Tiền điều kiện:** Tài khoản tồn tại và đang ở trạng thái hoạt động.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản:
     1. Người dùng nhập email và mật khẩu.
     2. Giao diện gửi `POST /auth/login`.
     3. `auth-service` tìm tài khoản, so khớp mật khẩu đã băm.
     4. Hệ thống sinh access token 24 giờ và refresh token 14 ngày; lưu refresh token vào Redis.
     5. Access token chứa các claim `sub`, `userId`, `roles`, `jti`.
     6. Giao diện lưu token vào cookie `httpOnly` và chuyển vào trang chủ.
   - 5.2. Luồng rẽ nhánh:
     - Sai email hoặc mật khẩu: trả lỗi xác thực.
     - Tài khoản bị khóa: từ chối đăng nhập.
6. **Hậu điều kiện:** Phiên đăng nhập được thiết lập; refresh token có trong Redis.
7. **Điểm mở rộng:** Đăng nhập bằng Google, xác thực hai lớp, giới hạn số lần thử.

#### 2.2.1.3. UC-03. Tìm kiếm và xem danh sách phim

1. **Tên use case:** Tìm kiếm và xem danh sách phim.
2. **Tác nhân:** Khách vãng lai, khách hàng.
3. **Mô tả:** Người dùng xem phim đang chiếu, sắp chiếu, lọc theo thể loại hoặc tìm theo tên.
4. **Tiền điều kiện:** Không.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản:
     1. Trang chủ gọi `GET /api/getMovies?status=SHOWING&page=0&size=12`.
     2. `movie-service` trả về một trang gồm nội dung, tổng số bản ghi, tổng số trang và thống kê thể loại.
     3. Người dùng chọn thể loại hoặc nhập từ khóa.
     4. Giao diện gọi lại API với `genreIds` hoặc `GET /api/searchMovies?keyword=...`.
   - 5.2. Luồng rẽ nhánh:
     - Không có kết quả: trả danh sách rỗng, giao diện hiển thị thông báo.
     - Tham số phân trang không hợp lệ: API dùng giá trị mặc định.
6. **Hậu điều kiện:** Danh sách phim được hiển thị.
7. **Điểm mở rộng:** Tìm theo rạp, theo ngày chiếu, gợi ý phim theo lịch sử xem.

#### 2.2.1.4. UC-04. Xem chi tiết phim

1. **Tên use case:** Xem chi tiết phim.
2. **Tác nhân:** Khách vãng lai, khách hàng.
3. **Mô tả:** Người dùng xem thông tin phim, trailer, điểm TMDB và đánh giá từ TMDB.
4. **Tiền điều kiện:** Phim tồn tại.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản:
     1. Người dùng chọn một phim.
     2. Giao diện gọi `GET /api/getMovieById?id={id}`.
     3. Giao diện gọi `GET /api/getMovieReviews?movieId={id}`.
     4. `movie-service` gọi TMDB nếu phim có `tmdb_id`; nếu không có cấu hình TMDB, trả danh sách rỗng.
     5. Giao diện hiển thị thông tin phim, trailer và review.
   - 5.2. Luồng rẽ nhánh:
     - Không tìm thấy phim: trả 404.
     - TMDB lỗi hoặc thiếu token: trang vẫn hiển thị thông tin nội bộ, phần review để trống.
6. **Hậu điều kiện:** Trang chi tiết được hiển thị.
7. **Điểm mở rộng:** Người dùng tự viết đánh giá; lưu lịch sử xem trailer.

#### 2.2.1.5. UC-05. Chọn rạp và suất chiếu

1. **Tên use case:** Chọn rạp và suất chiếu.
2. **Tác nhân:** Khách vãng lai, khách hàng.
3. **Mô tả:** Người dùng chọn thành phố, rạp, ngày và suất chiếu còn hiệu lực.
4. **Tiền điều kiện:** Có rạp và suất chiếu trong hệ thống.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản:
     1. Giao diện gọi `GET /api/getCities` và `GET /api/getCinemasByCity?city=...`.
     2. Người dùng chọn rạp; giao diện gọi `GET /api/getShowtimes` kèm bộ lọc.
     3. Hệ thống trả danh sách suất chiếu kèm phim, phòng, thời gian và giá cơ bản.
     4. Giao diện loại bỏ hoặc vô hiệu hóa suất đã qua giờ.
   - 5.2. Luồng rẽ nhánh:
     - Thành phố không có rạp: danh sách rỗng.
     - Suất chiếu đã bắt đầu: không cho chọn.
6. **Hậu điều kiện:** Suất chiếu được chọn, chuyển sang bước chọn ghế.
7. **Điểm mở rộng:** Lọc theo định dạng phòng, theo giá, theo khung giờ.

#### 2.2.1.6. UC-06. Chọn và giữ ghế

1. **Tên use case:** Chọn và giữ ghế.
2. **Tác nhân:** Khách vãng lai, khách hàng.
3. **Mô tả:** Người dùng chọn ghế trên sơ đồ và hệ thống giữ ghế tạm thời trong 10 phút.
4. **Tiền điều kiện:** Suất chiếu chưa bắt đầu; ghế đang `AVAILABLE`.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản:
     1. Giao diện gọi `GET /api/getSeatsByShowtime?showtimeId=...&sessionId=...`.
     2. Người dùng chọn một hoặc nhiều ghế.
     3. Giao diện gọi `POST /api/holdSeats` kèm `sessionId` và `seatIds`.
     4. `movie-service` cập nhật nguyên tử từng ghế từ `AVAILABLE` sang `HOLDING`, gán `hold_by` và `hold_until`.
     5. Hệ thống trả danh sách ghế đã giữ và thời điểm hết hạn.
   - 5.2. Luồng rẽ nhánh:
     - Ghế đã bị người khác giữ hoặc đã bán: trả 409, giao diện tải lại sơ đồ.
     - Ghế đang do chính phiên này giữ và chưa hết hạn: cho phép giữ tiếp.
     - Hết 10 phút: job dọn ghế đưa ghế về `AVAILABLE`.
6. **Hậu điều kiện:** Ghế ở trạng thái `HOLDING` với hạn giữ.
7. **Điểm mở rộng:** Giữ ghế theo tài khoản thay vì phiên trình duyệt; chọn ghế đôi theo cặp bắt buộc.

#### 2.2.1.7. UC-07. Tạo đơn đặt vé

1. **Tên use case:** Tạo đơn đặt vé.
2. **Tác nhân:** Khách hàng đã đăng nhập.
3. **Mô tả:** Hệ thống tạo đơn `PENDING`, gắn ghế đã giữ và tính tổng tiền.
4. **Tiền điều kiện:** Người dùng đã đăng nhập; ghế đang được giữ bởi phiên hiện tại.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản:
     1. Giao diện gửi `POST /api/bookings` với `showtimeId`, `seatIds`, `sessionId`, `requestId`.
     2. Tuyến BFF lấy `userId` từ cookie, không tin giá trị do trình duyệt gửi.
     3. `booking-service` kiểm tra hồ sơ người dùng qua `user-service`.
     4. `booking-service` kiểm tra suất chiếu và ghế qua `movie-service`.
     5. `booking-service` gọi API nội bộ để giữ ghế cho đơn và lấy số tiền do `movie-service` tính.
     6. Hệ thống lưu đơn `PENDING`, sinh `booking_code`, đặt `payment_expires_at` và lưu chi tiết ghế.
     7. Hệ thống phát sự kiện `booking.created`.
     8. Trả về `bookingId`, trạng thái và hạn thanh toán.
   - 5.2. Luồng rẽ nhánh:
     - `requestId` đã tồn tại: trả lại đơn cũ, không tạo đơn mới.
     - Ghế không còn giữ được: trả 409 và giải phóng các ghế đã giữ.
     - `movie-service` hoặc `user-service` lỗi: đơn không được tạo; ghế đã giữ được nhả.
6. **Hậu điều kiện:** Đơn `PENDING` và chi tiết ghế được lưu; sự kiện được phát.
7. **Điểm mở rộng:** Áp mã giảm giá, bắp nước, chọn nhiều suất trong một đơn.

#### 2.2.1.8. UC-08. Thanh toán trực tuyến

1. **Tên use case:** Thanh toán trực tuyến.
2. **Tác nhân:** Khách hàng, cổng thanh toán.
3. **Mô tả:** Người dùng thanh toán đơn qua VNPay hoặc quét QR; hệ thống ghi nhận kết quả và cập nhật đơn, ghế.
4. **Tiền điều kiện:** Đơn tồn tại ở trạng thái `PENDING` và chưa quá hạn.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản với VNPay:
     1. Giao diện gọi `POST /api/v1/vnpay` với `bookingId`.
     2. `payment-service` tạo URL thanh toán có chữ ký và trả về `payUrl`.
     3. Người dùng thanh toán trên cổng VNPay.
     4. VNPay chuyển trình duyệt về `/payment/return` và gọi IPN.
     5. `payment-service` xác minh chữ ký, cập nhật giao dịch và phát `payment.completed`.
     6. `booking-service` chuyển đơn sang `PAID` và phát `booking.paid`.
     7. `movie-service` chuyển ghế từ `HOLDING` sang `BOOKED`.
     8. Giao diện hiển thị kết quả và chuyển sang “Vé của tôi”.
   - 5.2. Luồng rẽ nhánh:
     - Chữ ký sai: từ chối cập nhật.
     - Thanh toán thất bại: đơn sang `PAYMENT_FAILED`, ghế được trả lại.
     - IPN đến lặp: bỏ qua nếu đơn đã `PAID`.
     - MoMo và VietQR: hiện chỉ sinh mã QR, chưa có callback xác nhận trong mã nguồn.
6. **Hậu điều kiện:** Giao dịch có trạng thái `SUCCESS` hoặc `FAILED`; đơn và ghế được cập nhật tương ứng.
7. **Điểm mở rộng:** Hoàn tiền, đối soát, thanh toán bằng thẻ nội địa, ví điện tử.

#### 2.2.1.9. UC-09. Xem và hủy vé của tôi

1. **Tên use case:** Xem và hủy vé của tôi.
2. **Tác nhân:** Khách hàng.
3. **Mô tả:** Người dùng xem danh sách đơn của mình và hủy đơn chưa thanh toán.
4. **Tiền điều kiện:** Đã đăng nhập.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản:
     1. Giao diện gọi `GET /api/bookings` qua tuyến BFF.
     2. BFF lấy hồ sơ theo `authUserId`, gọi `booking-service` và ghép thêm suất chiếu, phim, ghế, giao dịch.
     3. Giao diện hiển thị vé theo trạng thái.
     4. Người dùng chọn hủy một đơn `PENDING`.
     5. Hệ thống gọi `DELETE /api/bookings/{id}`; `booking-service` kiểm tra quyền sở hữu, đổi trạng thái và nhả ghế.
   - 5.2. Luồng rẽ nhánh:
     - Đơn đã `PAID`: trả 409, không cho hủy.
     - Đơn của người khác: trả 403.
     - Đơn đã `EXPIRED` hoặc `CANCELLED`: không xử lý lại.
6. **Hậu điều kiện:** Danh sách vé phản ánh trạng thái mới; ghế của đơn bị hủy được trả lại.
7. **Điểm mở rộng:** Đổi suất chiếu, hoàn tiền, gửi vé qua email.

#### 2.2.1.10. UC-10. Quản lý hồ sơ và mật khẩu

1. **Tên use case:** Quản lý hồ sơ và mật khẩu.
2. **Tác nhân:** Khách hàng.
3. **Mô tả:** Người dùng xem, sửa hồ sơ; đổi mật khẩu; yêu cầu khôi phục mật khẩu.
4. **Tiền điều kiện:** Đã đăng nhập (với đổi mật khẩu) hoặc biết email (với quên mật khẩu).
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản:
     1. Giao diện gọi `GET /api/users/{id}` để tải hồ sơ.
     2. Người dùng sửa họ tên, email, số điện thoại và gửi `PUT /api/users/{id}`.
     3. `user-service` kiểm tra quyền sở hữu, kiểm tra trùng email/số điện thoại và lưu.
     4. Với đổi mật khẩu, giao diện gửi `POST /auth/change-password` kèm token đặt lại và mật khẩu mới.
   - 5.2. Luồng rẽ nhánh:
     - Sửa hồ sơ người khác: trả 403.
     - Email hoặc số điện thoại đã thuộc người khác: trả 409.
     - Quên mật khẩu: `POST /auth/forgot-password` sinh reset token và ghi log liên kết; chưa gửi email.
6. **Hậu điều kiện:** Hồ sơ hoặc mật khẩu được cập nhật.
7. **Điểm mở rộng:** Gửi email thật, xác thực số điện thoại, đăng xuất mọi thiết bị.

### 2.2.2. Tác nhân và chức năng phía quản trị

Bảng 2.3. Tổng hợp use case phía quản trị

| Mã | Use case | Tác nhân | Mức độ |
| --- | --- | --- | --- |
| UC-11 | Quản lý phim và thể loại | ADMIN | Đã triển khai ở tầng API |
| UC-12 | Quản lý rạp, phòng, ghế | ADMIN | Đã triển khai ở tầng API |
| UC-13 | Quản lý suất chiếu | STAFF, ADMIN | Đã triển khai ở tầng API |
| UC-14 | Quản lý người dùng | ADMIN | Đã triển khai ở tầng API |

#### 2.2.2.1. UC-11. Quản lý phim và thể loại

1. **Tên use case:** Quản lý phim và thể loại.
2. **Tác nhân:** Quản trị viên.
3. **Mô tả:** Thêm, sửa, xóa phim và thể loại.
4. **Tiền điều kiện:** JWT có `ROLE_ADMIN`.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản: gọi `POST /api/createMovie`, `PUT /api/updateMovie`, `DELETE /api/deleteMovie`; tương tự với `/createGenre`, `/updateGenre`, `/deleteGenre`.
   - 5.2. Luồng rẽ nhánh: thiếu quyền trả 403; dữ liệu không hợp lệ trả 400; phim đang có suất chiếu có thể bị ràng buộc khóa ngoại.
6. **Hậu điều kiện:** Danh mục phim được cập nhật.
7. **Điểm mở rộng:** Giao diện quản trị, nhập phim từ TMDB, duyệt nội dung.

#### 2.2.2.2. UC-12. Quản lý rạp, phòng, ghế

1. **Tên use case:** Quản lý rạp, phòng, ghế.
2. **Tác nhân:** Quản trị viên.
3. **Mô tả:** Quản lý cấu trúc rạp và sơ đồ ghế.
4. **Tiền điều kiện:** JWT có `ROLE_ADMIN`.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản: CRUD qua `/api/createCinema`, `/api/createRoom`, `/api/createSeat` và các endpoint `update`, `delete` tương ứng.
   - 5.2. Luồng rẽ nhánh: xóa rạp còn phòng hoặc phòng còn ghế bị chặn bởi ràng buộc dữ liệu.
6. **Hậu điều kiện:** Cấu trúc rạp và ghế được cập nhật.
7. **Điểm mở rộng:** Sơ đồ ghế kéo thả, đổi loại ghế hàng loạt.

#### 2.2.2.3. UC-13. Quản lý suất chiếu

1. **Tên use case:** Quản lý suất chiếu.
2. **Tác nhân:** Nhân viên, quản trị viên.
3. **Mô tả:** Tạo, sửa, xóa suất chiếu; hệ thống tự sinh bản ghi ghế cho suất mới.
4. **Tiền điều kiện:** JWT có `ROLE_STAFF` hoặc `ROLE_ADMIN`; phim và phòng tồn tại.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản: gọi `POST /api/createShowtime`; `movie-service` lưu suất chiếu và chèn các ghế còn thiếu của phòng vào `showtime_seats`.
   - 5.2. Luồng rẽ nhánh: trùng giờ trong cùng phòng, thiếu quyền, dữ liệu sai.
6. **Hậu điều kiện:** Suất chiếu và sơ đồ ghế tương ứng được tạo.
7. **Điểm mở rộng:** Kiểm tra xung đột lịch tự động, gợi ý khung giờ.

#### 2.2.2.4. UC-14. Quản lý người dùng

1. **Tên use case:** Quản lý người dùng.
2. **Tác nhân:** Quản trị viên.
3. **Mô tả:** Xem danh sách, xem chi tiết và xóa hồ sơ người dùng.
4. **Tiền điều kiện:** JWT có `ROLE_ADMIN`.
5. **Luồng sự kiện:**
   - 5.1. Luồng cơ bản: `GET /api/users?page=&size=`, `GET /api/users/{id}`, `DELETE /api/users/{id}`.
   - 5.2. Luồng rẽ nhánh: người dùng thường gọi danh sách hoặc xóa bị 403.
6. **Hậu điều kiện:** Danh sách hoặc hồ sơ được cập nhật.
7. **Điểm mở rộng:** Khóa/mở tài khoản, gán vai trò, xem lịch sử đặt vé.

### 2.2.3. Chức năng phía nhân viên

`movie-service` có `ROLE_STAFF` cho ba thao tác `createShowtime`, `updateShowtime`, `deleteShowtime`. Repository có script `docs/sql/2026-11-17-seed-role-staff.sql` để thêm vai trò và gán cho một tài khoản. Nhưng phần này mới dừng ở đó:

- `frontend/app` không có giao diện nhân viên.
- Đăng ký không gán vai trò mặc định, nên tài khoản mới không có `ROLE_*`.
- Chưa có minh chứng script đã chạy trên môi trường thật.

Chức năng nhân viên vì thế chỉ ở mức **triển khai một phần**.

### 2.2.4. Tổng hợp mức độ triển khai

Bảng 2.4. Tổng hợp mức độ triển khai chức năng

| Chức năng | Đã triển khai | Một phần | Mới ở mức thiết kế | Không tìm thấy |
| --- | --- | --- | --- | --- |
| Xác thực | Đăng ký, đăng nhập, refresh, logout | Quên mật khẩu chưa gửi email | Xác thực hai lớp | — |
| Phân quyền | ADMIN, STAFF ở backend | Chưa gán vai trò khi đăng ký | Giao diện phân quyền | — |
| Phim | CRUD, tìm kiếm, phân trang, TMDB | — | Yêu thích phim | Đánh giá nội bộ |
| Rạp và lịch chiếu | CRUD, tra cứu | — | Sơ đồ ghế động | — |
| Đặt vé | Giữ ghế, tạo đơn, chống trùng, hủy | — | Đổi vé | — |
| Thanh toán | VNPay, mock | MoMo, VietQR chưa có callback | Hoàn tiền, đối soát | Ví điện tử |
| Bắp nước, khuyến mãi | — | — | — | Không có mã nguồn |
| Giao diện | Khách hàng | — | Quản trị, nhân viên | — |

## 2.3. Đặc tả yêu cầu dữ liệu

Cả hệ thống dùng một database PostgreSQL trên Supabase. `auth-service` nằm ở schema `mtbs_auth`, các dịch vụ còn lại dùng schema `public`. Vì dùng chung database, quan hệ giữa các bảng chủ yếu là quan hệ logic. Không phải khóa ngoại nào giữa các miền cũng được khai báo ở tầng cơ sở dữ liệu.

### 2.3.1. Xác thực và phân quyền

- `users` (schema `mtbs_auth`): tài khoản đăng nhập, mật khẩu băm, trạng thái.
- `roles`: danh sách vai trò.
- `permissions`: danh sách quyền.
- `user_has_role`: gán vai trò cho tài khoản.
- `role_has_permission`: gán quyền cho vai trò.
- `invalidate_token`: lưu token đã thu hồi.
- Redis: refresh token và blacklist theo `jti`.

### 2.3.2. Quản lý người dùng

- `users` (schema `public`): hồ sơ người dùng, liên kết với tài khoản qua `auth_user_id`.

### 2.3.3. Quản lý rạp, phim và lịch chiếu

- `movies`: thông tin phim, thời lượng, độ tuổi, trạng thái, dữ liệu TMDB.
- `genres`: thể loại.
- `movie_genres`: liên kết nhiều-nhiều giữa phim và thể loại.
- `cinemas`: rạp.
- `rooms`: phòng chiếu thuộc rạp.
- `seats`: ghế thuộc phòng.
- `showtimes`: suất chiếu của phim trong phòng.
- `showtime_seats`: trạng thái từng ghế của từng suất chiếu.

### 2.3.4. Bắp nước, khuyến mãi và đánh giá

Trong mã nguồn không có bảng hay entity nào cho bắp nước, combo, khuyến mãi. Đánh giá phim thì lấy từ TMDB qua `TmdbService`, không lưu vào database nội bộ. Nhóm dữ liệu này vì thế nằm ngoài phạm vi triển khai.

### 2.3.5. Quản lý đặt vé

- `bookings`: đơn đặt vé.
- `booking_details`: ghế của đơn, mỗi cặp `(booking_id, showtime_seat_id)` là duy nhất.

### 2.3.6. Quản lý thanh toán

- `payments`: giao dịch thanh toán.

Bảng 2.5. Danh sách bảng dữ liệu theo dịch vụ

| Dịch vụ | Schema | Bảng |
| --- | --- | --- |
| `auth-service` | `mtbs_auth` | `users`, `roles`, `permissions`, `user_has_role`, `role_has_permission`, `invalidate_token` |
| `user-service` | `public` | `users` |
| `movie-service` | `public` | `movies`, `genres`, `movie_genres`, `cinemas`, `rooms`, `seats`, `showtimes`, `showtime_seats` |
| `booking-service` | `public` | `bookings`, `booking_details` |
| `payment-service` | `public` | `payments` |

## 2.4. Yêu cầu phi chức năng

Bảng 2.6. Yêu cầu phi chức năng

| Mã | Yêu cầu | Cách đáp ứng trong mã nguồn | Trạng thái |
| --- | --- | --- | --- |
| NFR-01 | Bảo mật đường dẫn nội bộ | Gateway chặn `/api/internal/**` và `/api/users/internal/**`; dịch vụ kiểm tra `X-Internal-Api-Key` | Đã triển khai |
| NFR-02 | Xác thực không trạng thái | JWT HS256, không lưu session phía server | Đã triển khai |
| NFR-03 | Thu hồi token | Redis blacklist theo `jti` | Đã triển khai |
| NFR-04 | Chống đặt trùng | `client_request_id` duy nhất; kiểm tra ghế nguyên tử | Đã triển khai |
| NFR-05 | Nhất quán khi lỗi | Bù trừ nhả ghế khi tạo đơn hoặc thanh toán thất bại | Đã triển khai |
| NFR-06 | Tự phục hồi | Job dọn ghế quá hạn, job hết hạn đơn | Đã triển khai |
| NFR-07 | Hiệu năng đọc | Phân trang, cache ghế 10 giây ở frontend, gọi song song ở BFF | Đã triển khai |
| NFR-08 | Khả năng mở rộng | Hai instance `movie-service`, Gateway cân bằng tải | Đã triển khai |
| NFR-09 | Cấu hình qua môi trường | `.env`, biến môi trường trong Docker Compose | Đã triển khai |
| NFR-10 | Kiểm thử tự động | 11 lớp test JUnit; Postman cho phần 2.2 | Một phần |
| NFR-11 | Kiểm thử hiệu năng | Chưa có script hoặc kết quả | Chưa triển khai |
| NFR-12 | Nhật ký và giám sát | Actuator `health`, `info`; log ứng dụng | Một phần |
| NFR-13 | Trải nghiệm di động | Tailwind CSS, bố cục responsive | Đã triển khai |
| NFR-14 | Khả năng truy cập | Có `aria-label`, `alt`, focus state ở nhiều thành phần | Một phần |

## 2.5. Mô hình hóa chức năng

### 2.5.1. Biểu đồ use case tổng quan

Hình 2.1. Biểu đồ use case tổng quan

```mermaid
flowchart LR
    KH([Khách hàng])
    QTV([Quản trị viên])
    NV([Nhân viên])

    KH --> UC01[Đăng ký / Đăng nhập]
    KH --> UC02[Xem phim và lịch chiếu]
    KH --> UC03[Chọn và giữ ghế]
    KH --> UC04[Đặt vé]
    KH --> UC05[Thanh toán]
    KH --> UC06[Xem vé của tôi]
    KH --> UC07[Quản lý hồ sơ]

    NV --> UC08[Quản lý suất chiếu]
    QTV --> UC08
    QTV --> UC09[Quản lý phim và thể loại]
    QTV --> UC10[Quản lý rạp, phòng, ghế]
    QTV --> UC11[Quản lý người dùng]
```

### 2.5.2. Biểu đồ use case phân rã phía khách hàng

Hình 2.2. Biểu đồ use case phân rã phía khách hàng

```mermaid
flowchart LR
    KH([Khách hàng])
    KH --> A[Đăng ký]
    KH --> B[Đăng nhập]
    KH --> C[Tìm phim]
    KH --> D[Xem chi tiết phim]
    KH --> E[Chọn rạp]
    KH --> F[Chọn suất chiếu]
    KH --> G[Chọn ghế]
    KH --> H[Giữ ghế]
    KH --> I[Tạo đơn]
    KH --> J[Thanh toán]
    KH --> K[Xem vé]
    KH --> L[Hủy vé chưa thanh toán]
    KH --> M[Sửa hồ sơ]
    KH --> N[Đổi mật khẩu]

    G --> H
    H --> I
    I --> J
    J --> K
```

### 2.5.3. Biểu đồ use case phân rã phía quản trị

Hình 2.3. Biểu đồ use case phân rã phía quản trị

```mermaid
flowchart LR
    QTV([Quản trị viên])
    NV([Nhân viên])

    QTV --> P1[Quản lý phim]
    QTV --> P2[Quản lý thể loại]
    QTV --> P3[Quản lý rạp]
    QTV --> P4[Quản lý phòng]
    QTV --> P5[Quản lý ghế]
    QTV --> P6[Quản lý người dùng]
    QTV --> S1[Quản lý suất chiếu]
    NV --> S1
```

### 2.5.4. Biểu đồ use case phía nhân viên

Chưa có giao diện nhân viên và chưa có minh chứng chạy script gán vai trò. Use case phía nhân viên chỉ tồn tại ở mức thiết kế: quản lý suất chiếu, tra cứu đơn, hỗ trợ khách tại quầy. Không vẽ biểu đồ chi tiết cho phần chưa triển khai.

---

# CHƯƠNG 3. THIẾT KẾ HỆ THỐNG

## 3.1. Thiết kế cơ sở dữ liệu

### 3.1.1. Nguyên tắc thiết kế

1. **Tách theo miền nghiệp vụ.** Mỗi dịch vụ sở hữu một nhóm bảng; dịch vụ khác không đọc trực tiếp mà gọi API.
2. **Khóa chính dạng số tự tăng.** Các bảng dùng `*_id` kiểu `BIGINT` hoặc `INT` tự sinh.
3. **Kiểu enum ở tầng cơ sở dữ liệu.** Trạng thái ghế, trạng thái phim, độ tuổi, trạng thái suất chiếu, trạng thái đơn và trạng thái thanh toán dùng enum PostgreSQL.
4. **Thời gian có múi giờ.** Các mốc thời gian nghiệp vụ dùng `OffsetDateTime`; thời gian tạo/cập nhật dùng `Instant` hoặc `LocalDateTime` tùy dịch vụ.
5. **Ràng buộc duy nhất.** Email, số điện thoại, mã đơn và `client_request_id` được đánh unique để chống trùng.
6. **Không dùng khóa ngoại xuyên miền.** `bookings` lưu `showtime_id` và `user_id` dạng số, không khai báo FK sang bảng của dịch vụ khác.

### 3.1.2. Danh sách bảng

Bảng 3.1. Các bảng và khóa chính

| STT | Bảng | Khóa chính | Thuộc dịch vụ |
| --- | --- | --- | --- |
| 1 | `users` (`mtbs_auth`) | `user_id` | `auth-service` |
| 2 | `roles` | `id` | `auth-service` |
| 3 | `permissions` | `id` | `auth-service` |
| 4 | `user_has_role` | `id` | `auth-service` |
| 5 | `role_has_permission` | `id` | `auth-service` |
| 6 | `invalidate_token` | `id` | `auth-service` |
| 7 | `users` (`public`) | `user_id` | `user-service` |
| 8 | `movies` | `movie_id` | `movie-service` |
| 9 | `genres` | `genre_id` | `movie-service` |
| 10 | `movie_genres` | `(movie_id, genre_id)` | `movie-service` |
| 11 | `cinemas` | `cinema_id` | `movie-service` |
| 12 | `rooms` | `room_id` | `movie-service` |
| 13 | `seats` | `seat_id` | `movie-service` |
| 14 | `showtimes` | `showtime_id` | `movie-service` |
| 15 | `showtime_seats` | `showtime_seat_id` | `movie-service` |
| 16 | `bookings` | `booking_id` | `booking-service` |
| 17 | `booking_details` | `booking_detail_id` | `booking-service` |
| 18 | `payments` | `id` | `payment-service` |

### 3.1.3. Chi tiết các bảng

Bảng 3.2. Cột của bảng `movies`

| Cột | Kiểu | Ghi chú |
| --- | --- | --- |
| `movie_id` | BIGINT | Khóa chính |
| `title` | VARCHAR | Bắt buộc |
| `description` | TEXT | Mô tả |
| `duration_minutes` | SMALLINT | Thời lượng |
| `language` | VARCHAR | Ngôn ngữ |
| `release_date` | DATE | Ngày khởi chiếu |
| `poster_url` | VARCHAR | Ảnh poster |
| `trailer_url` | VARCHAR | Trailer |
| `age_restriction` | `age_restriction_enum` | `P`, `K`, `T13`, `T16`, `T18` |
| `status` | `movie_status_enum` | `UPCOMING`, `SHOWING`, `ENDED` |
| `director` | VARCHAR | Đạo diễn |
| `actors` | TEXT | Diễn viên |
| `tmdb_id` | BIGINT | ID trên TMDB |
| `tmdb_rating` | DOUBLE | Điểm TMDB |
| `tmdb_vote_count` | INT | Số lượt đánh giá |
| `created_at` | TIMESTAMPTZ | Thời điểm tạo |
| `updated_at` | TIMESTAMPTZ | Thời điểm cập nhật |

Bảng 3.3. Cột của bảng `showtimes`

| Cột | Kiểu | Ghi chú |
| --- | --- | --- |
| `showtime_id` | BIGINT | Khóa chính |
| `room_id` | BIGINT | Phòng chiếu |
| `movie_id` | BIGINT | Phim |
| `start_time` | TIMESTAMPTZ | Bắt đầu |
| `end_time` | TIMESTAMPTZ | Kết thúc |
| `base_price` | NUMERIC(10,2) | Giá cơ bản |
| `status` | `showtime_status_enum` | `SCHEDULED`, `ONGOING`, `ENDED`, `CANCELLED` |
| `created_at` | TIMESTAMPTZ | Thời điểm tạo |
| `updated_at` | TIMESTAMPTZ | Thời điểm cập nhật |

Bảng 3.4. Cột của bảng `showtime_seats`

| Cột | Kiểu | Ghi chú |
| --- | --- | --- |
| `showtime_seat_id` | BIGINT | Khóa chính |
| `showtime_id` | BIGINT | Suất chiếu |
| `seat_id` | BIGINT | Ghế vật lý |
| `status` | `seat_status_enum` | `AVAILABLE`, `BOOKED`, `HOLDING` |
| `hold_until` | TIMESTAMPTZ | Hạn giữ ghế |
| `hold_by` | VARCHAR | Phiên hoặc mã đơn đang giữ |
| `updated_at` | TIMESTAMPTZ | Thời điểm cập nhật |

Bảng 3.5. Cột của bảng `bookings`

| Cột | Kiểu | Ghi chú |
| --- | --- | --- |
| `booking_id` | BIGINT | Khóa chính |
| `user_id` | BIGINT | ID hồ sơ hoặc ID tài khoản tùy dữ liệu cũ |
| `showtime_id` | BIGINT | Suất chiếu |
| `total_amount` | DOUBLE | Tổng tiền |
| `status` | `booking_status_enum` | `PENDING`, `PAID`, `CANCELLED`, `EXPIRED`, `PAYMENT_FAILED` |
| `booking_code` | VARCHAR | Mã đơn, duy nhất |
| `client_request_id` | VARCHAR | Khóa chống trùng, duy nhất |
| `payment_expires_at` | TIMESTAMPTZ | Hạn thanh toán |

Bảng 3.6. Cột của bảng `booking_details`

| Cột | Kiểu | Ghi chú |
| --- | --- | --- |
| `booking_detail_id` | BIGINT | Khóa chính |
| `booking_id` | BIGINT | Đơn |
| `showtime_seat_id` | BIGINT | Ghế của suất chiếu |
| `price` | NUMERIC | Giá tại thời điểm đặt |
| `created_at` | TIMESTAMP | Thời điểm tạo |

Ràng buộc duy nhất: `(booking_id, showtime_seat_id)`.

Bảng 3.7. Cột của bảng `payments`

| Cột | Kiểu | Ghi chú |
| --- | --- | --- |
| `id` | BIGINT | Khóa chính |
| `booking_id` | BIGINT | Đơn được thanh toán |
| `amount` | NUMERIC | Số tiền |
| `status` | `payment_status_enum` | `PENDING`, `SUCCESS`, `FAILED` |
| `created_at` | TIMESTAMPTZ | Thời điểm tạo |
| `updated_at` | TIMESTAMPTZ | Thời điểm cập nhật |

Bảng không có cột `method` hay `idempotency_key`.

Bảng 3.8. Cột của bảng `users` (schema `mtbs_auth`)

| Cột | Kiểu | Ghi chú |
| --- | --- | --- |
| `user_id` | BIGINT | Khóa chính |
| `full_name` | VARCHAR | Họ tên |
| `email` | VARCHAR | Duy nhất, dùng đăng nhập |
| `password` | VARCHAR | Mật khẩu đã băm |
| `phone_number` | VARCHAR | Số điện thoại |
| `status` | `user_status_enum` | Trạng thái tài khoản |
| `created_at` | TIMESTAMPTZ | Thời điểm tạo |
| `updated_at` | TIMESTAMPTZ | Thời điểm cập nhật |

Bảng 3.9. Cột của bảng `users` (schema `public`)

| Cột | Kiểu | Ghi chú |
| --- | --- | --- |
| `user_id` | BIGINT | Khóa chính |
| `auth_user_id` | BIGINT | Duy nhất, liên kết tài khoản xác thực |
| `full_name` | VARCHAR(100) | Họ tên |
| `email` | VARCHAR(150) | Email |
| `phone_number` | VARCHAR(15) | Số điện thoại |
| `created_at` | TIMESTAMP | Thời điểm tạo |
| `updated_at` | TIMESTAMP | Thời điểm cập nhật |

### 3.1.4. Quan hệ và ERD

Hình 3.1. Sơ đồ thực thể liên kết logic

```mermaid
erDiagram
    MOVIES ||--o{ MOVIE_GENRES : has
    GENRES ||--o{ MOVIE_GENRES : has
    CINEMAS ||--o{ ROOMS : contains
    ROOMS ||--o{ SEATS : contains
    ROOMS ||--o{ SHOWTIMES : hosts
    MOVIES ||--o{ SHOWTIMES : scheduled
    SHOWTIMES ||--o{ SHOWTIME_SEATS : has
    SEATS ||--o{ SHOWTIME_SEATS : appears
    USERS ||--o{ BOOKINGS : places
    SHOWTIMES ||--o{ BOOKINGS : booked
    BOOKINGS ||--o{ BOOKING_DETAILS : includes
    SHOWTIME_SEATS ||--o{ BOOKING_DETAILS : reserved
    BOOKINGS ||--o{ PAYMENTS : paid_by

    MOVIES {
        bigint movie_id PK
        string title
        string status
    }
    SHOWTIMES {
        bigint showtime_id PK
        bigint movie_id FK
        bigint room_id FK
        decimal base_price
    }
    SHOWTIME_SEATS {
        bigint showtime_seat_id PK
        bigint showtime_id FK
        bigint seat_id FK
        string status
    }
    BOOKINGS {
        bigint booking_id PK
        bigint user_id FK
        bigint showtime_id FK
        string status
        string client_request_id
    }
    BOOKING_DETAILS {
        bigint booking_detail_id PK
        bigint booking_id FK
        bigint showtime_seat_id FK
        decimal price
    }
    PAYMENTS {
        bigint id PK
        bigint booking_id FK
        decimal amount
        string status
    }
```

## 3.2. Thiết kế Backend

### 3.2.1. Tổng quan các dịch vụ

Sơ đồ ở Hình 1.1 cho thấy kiến trúc tổng thể. Phần dưới đi qua từng dịch vụ, mô tả đúng những gì có trong mã nguồn.

### 3.2.2. `eureka-server`

- Cổng: 8761.
- Vai trò: service registry.
- Cấu hình: không tự đăng ký chính nó, không tải registry.
- Healthcheck trong Docker Compose gọi `/actuator/health`.

### 3.2.3. `api-gateway`

- Cổng: 8080.
- Công nghệ: Spring Cloud Gateway WebFlux.
- Chức năng:
  - Định tuyến theo đường dẫn tới các dịch vụ qua `lb://`.
  - Cấu hình CORS cho các origin `localhost:3000`, `localhost:3001`, `localhost:3100`.
  - Loại bỏ header CORS trùng bằng `DedupeResponseHeader`.
  - Chặn `/api/internal/**` và `/api/users/internal/**` từ bên ngoài bằng `InternalPathBlockFilter` (trả 403).
  - Kiểm tra token đã thu hồi bằng `RevokedTokenFilter`: đọc `jti` trong payload và tra Redis.

Bảng 3.10. Tuyến định tuyến của API Gateway

| Thứ tự | ID | Đường dẫn | Đích |
| --- | --- | --- | --- |
| 1 | `auth-service` | `/auth/**`, `/ticket/**`, `/users/**` | `lb://auth-service` |
| 2 | `user-service` | `/api/users/**` | `lb://user-service` |
| 3 | `booking-service` | `/api/bookings/**` | `lb://booking-service` |
| 4 | `payment-service` | `/api/v1/**` | `lb://payment-service` |
| 5 | `movie-service` | `/api/**` | `lb://movie-service`, order 100 |

Tuyến `movie-service` phải đứng cuối vì có tiền tố rộng nhất.

### 3.2.4. `auth-service`

- Cổng: 8085.
- Schema: `mtbs_auth`.
- Chức năng: đăng ký, đăng nhập, refresh token, logout, quên mật khẩu, đặt lại mật khẩu, đổi mật khẩu; đồng bộ hồ sơ sang `user-service`.
- JWT:
  - Thuật toán HS256, khóa lấy từ `JWT_SECRET`.
  - Access token 24 giờ.
  - Refresh token 14 ngày.
  - Reset token 1 giờ.
  - Claim: `sub` (email), `userId`, `roles`, `jti`.
- Logout: đưa `jti` vào blacklist Redis với khóa `jwt:blacklist:{jti}`.
- Đăng ký: không gán vai trò; chỉ tạo tài khoản và hồ sơ.

Bảng 3.11. API của `auth-service`

| Phương thức | Đường dẫn | Xác thực | Chức năng |
| --- | --- | --- | --- |
| POST | `/auth/register` | Công khai | Đăng ký tài khoản |
| POST | `/auth/login` | Công khai | Đăng nhập |
| POST | `/auth/refresh-token` | Refresh token | Làm mới access token |
| POST | `/auth/logout` | Access token | Thu hồi token |
| POST | `/auth/forgot-password` | Công khai | Sinh reset token |
| POST | `/auth/confirm-reset` | Reset token | Kiểm tra reset token |
| POST | `/auth/change-password` | Reset token | Đặt mật khẩu mới |
| GET | `/users/{userId}` | Nội bộ | Lấy thông tin tài khoản |
| GET/POST | `/ticket` | Có xác thực | Thành phần phụ, không thuộc luồng đặt vé |

### 3.2.5. `user-service`

- Cổng: 8081.
- Chức năng: quản lý hồ sơ người dùng; cung cấp API nội bộ để `auth-service` và `booking-service` tra cứu.
- Phân quyền:
  - `GET /api/users` và `DELETE /api/users/**`: `ROLE_ADMIN`.
  - `GET`, `PUT /api/users/{id}`: chủ sở hữu hoặc ADMIN.
  - `/api/users/internal/**`: xác thực bằng `X-Internal-Api-Key`.

Bảng 3.12. API của `user-service`

| Phương thức | Đường dẫn | Xác thực | Chức năng |
| --- | --- | --- | --- |
| GET | `/api/users/{id}` | JWT, chủ sở hữu/ADMIN | Lấy hồ sơ |
| GET | `/api/users?page=&size=&sort=` | JWT, ADMIN | Danh sách phân trang |
| PUT | `/api/users/{id}` | JWT, chủ sở hữu/ADMIN | Cập nhật hồ sơ |
| DELETE | `/api/users/{id}` | JWT, ADMIN | Xóa hồ sơ |
| POST | `/api/users/internal/profiles` | `X-Internal-Api-Key` | Tạo hồ sơ từ tài khoản |
| GET | `/api/users/internal/profiles/by-auth-user/{authUserId}` | `X-Internal-Api-Key` | Tìm hồ sơ theo tài khoản |

### 3.2.6. `movie-service`

- Cổng: 8083; instance thứ hai 8093.
- Chức năng: phim, thể loại, rạp, phòng, ghế, suất chiếu, trạng thái ghế, review TMDB.
- Quy tắc giá ghế:
  - `NORMAL`: giá cơ bản.
  - `VIP`: nhân 1,25.
  - `COUPLE`, `DOUBLE`, `SWEETBOX`: nhân 2.
- Giữ ghế:
  - Thời hạn 10 phút.
  - Cập nhật nguyên tử bằng câu `UPDATE ... WHERE status = AVAILABLE OR (status = HOLDING AND hết hạn)`.
  - `hold_by` là `sessionId` của người dùng hoặc `booking:{bookingId}` khi giữ cho đơn.
- Xác nhận ghế: chuyển `HOLDING` sang `BOOKED`.
- Job dọn ghế: mỗi 60 giây, đưa ghế `HOLDING` quá hạn về `AVAILABLE`.
- Review: gọi TMDB nếu có `TMDB_TOKEN`; thiếu token trả danh sách rỗng.

Bảng 3.13. API tra cứu của `movie-service`

| Phương thức | Đường dẫn | Chức năng |
| --- | --- | --- |
| GET | `/api/getMovies` | Danh sách phim, lọc `status`, `genreIds`, `title`, phân trang |
| GET | `/api/getMovieTitles` | Danh sách tên phim |
| GET | `/api/searchMovies?keyword=&limit=` | Tìm phim theo từ khóa |
| GET | `/api/getMovieById?id=` | Chi tiết phim |
| GET | `/api/getMovieReviews?movieId=` | Review từ TMDB |
| GET | `/api/getGenres` | Danh sách thể loại |
| GET | `/api/getGenreById?id=` | Chi tiết thể loại |
| GET | `/api/getCinemas` | Danh sách rạp |
| GET | `/api/getCinemaById?id=` | Chi tiết rạp |
| GET | `/api/getCities` | Danh sách thành phố |
| GET | `/api/getCinemasByCity?city=` | Rạp theo thành phố |
| GET | `/api/getRooms?cinemaId=` | Phòng theo rạp |
| GET | `/api/getRoomById?id=` | Chi tiết phòng |
| GET | `/api/getSeatsByRoomId?roomId=` | Ghế theo phòng |
| GET | `/api/getSeatById?id=` | Chi tiết ghế |
| GET | `/api/getShowtimes` | Danh sách suất chiếu |
| GET | `/api/getShowtimeById?id=` | Chi tiết suất chiếu |
| GET | `/api/showtimes/{id}` | Chi tiết suất chiếu theo path |
| GET | `/api/searchShowtimes` | Tìm suất chiếu |
| GET | `/api/getSeatsByShowtime?showtimeId=&sessionId=` | Sơ đồ ghế |
| POST | `/api/holdSeats` | Giữ ghế tạm thời |
| POST | `/api/releaseSeats` | Nhả ghế |
| POST | `/api/confirmSeats` | Xác nhận ghế đã bán |

Bảng 3.14. API quản trị của `movie-service`

| Phương thức | Đường dẫn | Quyền |
| --- | --- | --- |
| POST/PUT/DELETE | `/api/createMovie`, `/api/updateMovie`, `/api/deleteMovie` | ADMIN |
| POST/PUT/DELETE | `/api/createGenre`, `/api/updateGenre`, `/api/deleteGenre` | ADMIN |
| POST/PUT/DELETE | `/api/createCinema`, `/api/updateCinema`, `/api/deleteCinema` | ADMIN |
| POST/PUT/DELETE | `/api/createRoom`, `/api/updateRoom`, `/api/deleteRoom` | ADMIN |
| POST/PUT/DELETE | `/api/createSeat`, `/api/updateSeat`, `/api/deleteSeat` | ADMIN |
| POST/PUT/DELETE | `/api/createShowtime`, `/api/updateShowtime`, `/api/deleteShowtime` | STAFF, ADMIN |

Bảng 3.15. API nội bộ của `movie-service`

| Phương thức | Đường dẫn | Xác thực | Chức năng |
| --- | --- | --- | --- |
| POST | `/api/internal/showtimes/{showtimeId}/seat-claims` | `X-Internal-Api-Key` | Giữ ghế cho một đơn |
| DELETE | `/api/internal/showtimes/{showtimeId}/seat-claims/{bookingId}` | `X-Internal-Api-Key` | Nhả ghế của một đơn |

### 3.2.7. `booking-service`

- Cổng: 8082.
- Chức năng: tạo, đọc, cập nhật, hủy đơn; giữ ghế qua `movie-service`; kiểm tra hồ sơ qua `user-service`; phát và tiêu thụ sự kiện.
- Trạng thái đơn: `PENDING`, `PAID`, `CANCELLED`, `EXPIRED`, `PAYMENT_FAILED`.
- Chống trùng: `client_request_id` duy nhất; nếu trùng, trả lại đơn đã tạo.
- Quyền sở hữu:
  - JWT mang `userId` của tài khoản xác thực.
  - Đơn lưu `userId` của hồ sơ.
  - Service chấp nhận cả hai cách đánh số để đọc dữ liệu cũ.
  - ADMIN xem được mọi đơn.
- Hủy đơn: chỉ cho phép khi chưa `PAID`; nhả ghế qua API nội bộ.
- Hết hạn: `BookingExpiryScheduler` quét mỗi 60 giây, chuyển `PENDING` quá hạn sang `EXPIRED` và nhả ghế.
- Tiêu thụ `payment.completed`:
  - `SUCCESS`: đơn sang `PAID`, phát `booking.paid`.
  - Khác: đơn sang `PAYMENT_FAILED`, nhả ghế.
  - Sự kiện lặp: bỏ qua hoặc phát lại `booking.paid` nếu đơn đã `PAID`.

Bảng 3.16. API của `booking-service`

| Phương thức | Đường dẫn | Xác thực | Chức năng |
| --- | --- | --- | --- |
| POST | `/api/bookings` | JWT | Tạo đơn |
| GET | `/api/bookings` | JWT | Danh sách đơn (ADMIN thấy tất cả) |
| GET | `/api/bookings/user/{userId}` | JWT, chủ sở hữu/ADMIN | Đơn của một người |
| GET | `/api/bookings/{id}` | JWT, chủ sở hữu/ADMIN | Chi tiết đơn |
| PUT | `/api/bookings/{id}` | JWT, chủ sở hữu/ADMIN | Cập nhật đơn |
| DELETE | `/api/bookings/{id}` | JWT, chủ sở hữu/ADMIN | Hủy đơn |

### 3.2.8. `payment-service`

- Cổng: 8084.
- Chức năng: tạo giao dịch, tích hợp VNPay, MoMo, VietQR, endpoint mô phỏng.
- Trạng thái giao dịch: `PENDING`, `SUCCESS`, `FAILED`.
- VNPay:
  - Tạo URL thanh toán có chữ ký HMAC.
  - Return URL chuyển trình duyệt về frontend.
  - IPN xác minh chữ ký, cập nhật giao dịch và phát `payment.completed`.
- MoMo: sinh QR qua API MoMo sandbox; chưa có callback xác nhận.
- VietQR: sinh chuỗi QR từ cấu hình ngân hàng; chưa có callback xác nhận.
- Mock: nhận `bookingId` và `result` (`SUCCESS` hoặc `FAILED`), cập nhật giao dịch và phát sự kiện. Dùng cho kiểm thử.

Bảng 3.17. API của `payment-service`

| Phương thức | Đường dẫn | Xác thực | Chức năng |
| --- | --- | --- | --- |
| GET | `/api/v1/payments/{paymentId}` | JWT | Lấy giao dịch |
| GET | `/api/v1/payments/booking/{bookingId}` | JWT | Giao dịch theo đơn |
| POST | `/api/v1/payments/mock` | JWT | Mô phỏng kết quả thanh toán |
| POST | `/api/v1/momo/create` | JWT | Tạo QR MoMo |
| GET | `/api/v1/vietqr` | JWT | Tạo QR VietQR |
| POST | `/api/v1/vnpay` | JWT | Tạo URL VNPay |
| GET | `/api/v1/vnpay/return` | Công khai | Nhận kết quả từ VNPay |
| GET | `/api/v1/vnpay/ipn` | Công khai | Nhận IPN từ VNPay |

### 3.2.9. Luồng tích hợp giữa các dịch vụ

Hình 3.2. Luồng đặt vé và thanh toán giữa các dịch vụ

```mermaid
sequenceDiagram
    autonumber
    participant FE as Next.js
    participant GW as API Gateway
    participant BO as booking-service
    participant MO as movie-service
    participant US as user-service
    participant PA as payment-service
    participant MQ as RabbitMQ

    FE->>GW: POST /api/bookings
    GW->>BO: Chuyển tiếp kèm JWT
    BO->>US: Lấy hồ sơ theo authUserId
    US-->>BO: Hồ sơ
    BO->>MO: Lấy suất chiếu và giữ ghế nội bộ
    MO-->>BO: Giá và hạn giữ
    BO->>BO: Lưu đơn PENDING
    BO->>MQ: booking.created
    MQ->>PA: Tiêu thụ booking.created
    PA->>PA: Tạo giao dịch PENDING
    FE->>PA: POST /api/v1/vnpay
    PA-->>FE: payUrl
    FE->>PA: Người dùng quay lại /vnpay/return
    PA->>MQ: payment.completed
    MQ->>BO: Tiêu thụ payment.completed
    BO->>BO: Đơn chuyển PAID
    BO->>MQ: booking.paid
    MQ->>MO: Tiêu thụ booking.paid
    MO->>MO: Ghế chuyển BOOKED
```

Bảng 3.18. Sự kiện RabbitMQ giữa các dịch vụ

| Sự kiện | Exchange | Routing key | Producer | Consumer |
| --- | --- | --- | --- | --- |
| `booking.created` | `booking.exchange` | `booking.created` | `booking-service` | `payment-service` |
| `payment.completed` | `payment.exchange` | `payment.completed` | `payment-service` | `booking-service` |
| `booking.paid` | `booking.exchange` | `booking.paid` | `booking-service` | `movie-service` |

## 3.3. Thiết kế Frontend

### 3.3.1. Kiến trúc frontend

- Next.js 15.5.29 dùng App Router, React 19.
- Trang công khai render phía máy chủ khi cần dữ liệu ban đầu. Phần tương tác là client component.
- Token nằm trong cookie `httpOnly` do tuyến BFF đặt, nên trình duyệt không đọc được.
- Tuyến BFF trong `frontend/app/api/**` làm ba việc: kiểm tra origin, lấy token từ cookie, gọi dịch vụ nội bộ.
- API công khai như danh sách phim, rạp, suất chiếu, ghế thì gọi thẳng Gateway.
- Giao diện dùng Tailwind CSS 4 và các component tự viết.

### 3.3.2. Danh sách màn hình

Bảng 3.19. Danh sách màn hình frontend

| STT | Route | Tên màn hình | Dữ liệu chính |
| --- | --- | --- | --- |
| 1 | `/` | Trang chủ | Phim đang chiếu, tìm kiếm nhanh, luồng đặt vé |
| 2 | `/phim/[id]` | Chi tiết phim | Thông tin phim, trailer, review TMDB, chọn suất |
| 3 | `/rap-chieu` | Rạp chiếu | Danh sách rạp theo thành phố |
| 4 | `/dang-nhap` | Đăng nhập / Đăng ký | Biểu mẫu xác thực |
| 5 | `/ve-cua-toi` | Vé của tôi | Danh sách đơn, trạng thái, chi tiết ghế |
| 6 | `/thong-tin-ca-nhan` | Thông tin cá nhân | Hồ sơ, cập nhật thông tin |
| 7 | `/cai-dat` | Quản lý tài khoản | Đổi mật khẩu, tùy chọn tài khoản |
| 8 | `/payment/return` | Kết quả thanh toán | Xác nhận giao dịch, chuyển về vé |
| 9 | `/uu-dai` | Ưu đãi | Nội dung tĩnh |
| 10 | `/huong-dan-dat-ve` | Hướng dẫn đặt vé | Nội dung tĩnh |
| 11 | `/faq` | Câu hỏi thường gặp | Nội dung tĩnh |
| 12 | `/ho-tro` | Hỗ trợ | Biểu mẫu liên hệ |
| 13 | `/dieu-khoan` | Điều khoản | Nội dung tĩnh |

### 3.3.3. Chi tiết các màn hình chính

**Trang chủ.** Server component gọi `getMoviePage('SHOWING')` và `getMovieTitles()`. Nếu backend lỗi, trang vẫn render với danh sách rỗng và cờ lỗi. Client component hiển thị phim nổi bật, danh sách phim, tìm kiếm nhanh và mở luồng đặt vé.

**Chi tiết phim.** Hiển thị poster, thời lượng, độ tuổi, điểm TMDB, trailer và review. Nút “Đặt vé” mở luồng chọn rạp, suất chiếu, ghế.

**Luồng đặt vé.** Gồm năm bước: thành phố, rạp, suất chiếu, chọn ghế, xác nhận và thanh toán. Ghế được tải qua `seatApi`, cache 10 giây, làm mới mỗi 15 giây. Khi chuyển bước, ghế đang giữ được nhả. `requestId` được giữ cố định để backend chống tạo trùng.

**Vé của tôi.** Tuyến BFF `GET /api/bookings` lấy hồ sơ, gọi `booking-service`, ghép thông tin suất chiếu, phim, ghế và giao dịch. Kết quả phân trang tối đa 20 vé mỗi lần.

**Thanh toán.** Modal hiển thị QR và đếm ngược. Với VNPay, trình duyệt được chuyển tới `payUrl`; trang `/payment/return` đọc tham số, xác nhận giao dịch và chuyển về “Vé của tôi”.

### 3.3.4. Các tuyến BFF

Bảng 3.20. Tuyến BFF trong Next.js

| Tuyến | Phương thức | Dịch vụ đích | Ghi chú |
| --- | --- | --- | --- |
| `/api/auth/login` | POST | `auth-service` | Kiểm tra origin, đặt cookie |
| `/api/auth/logout` | POST | `auth-service` | Xóa cookie, thu hồi token |
| `/api/auth/session` | GET | Cookie | Kiểm tra phiên |
| `/api/profile` | GET/PUT | `user-service` | Hồ sơ người dùng hiện tại |
| `/api/bookings` | POST/GET | `booking-service` | Tạo đơn, tổng hợp vé |
| `/api/payments/booking/[bookingId]` | GET | `payment-service` | Trạng thái giao dịch |
| `/api/payments/[paymentId]` | GET | `payment-service` | Chi tiết giao dịch |
| `/api/payments/vnpay/create` | POST | `payment-service` | Tạo URL VNPay |
| `/api/support` | POST | — | Ghi nhận yêu cầu hỗ trợ |

### 3.3.5. Thành phần dùng chung

- `Header`, `Footer`: điều hướng và thông tin liên hệ.
- `BookingFlow`: điều phối năm bước đặt vé.
- `SeatPicker`: sơ đồ ghế, trạng thái chọn, giữ, bán.
- `PaymentQrModal`: QR, đếm ngược, trạng thái thanh toán.
- `Reveal`, `Skeleton`: hiệu ứng xuất hiện và trạng thái tải.
- `BrandGlassButton`, `GlassButton`: nút theo phong cách kính mờ.
- `TmdbReviews`: danh sách review từ TMDB.

### 3.3.6. Ghi chú về phần quản trị

Không có route quản trị trong `frontend/app`. API quản trị thì có, nhưng chưa có giao diện. Vì thế báo cáo không mô tả màn hình quản trị như một sản phẩm đã hoàn thiện.

---

# CHƯƠNG 4. CÀI ĐẶT VÀ KIỂM THỬ

## 4.1. Cài đặt

### 4.1.1. Yêu cầu môi trường

- Docker và Docker Compose.
- JDK 17 trở lên nếu chạy service ngoài container.
- Node.js 20 trở lên nếu chạy frontend ngoài container.
- Tài khoản Supabase PostgreSQL hoặc một PostgreSQL tương thích.
- Redis và RabbitMQ (Docker Compose đã bao gồm).
- Tài khoản VNPay sandbox nếu muốn thử thanh toán thật.
- TMDB token nếu muốn có review và điểm phim.

### 4.1.2. Biến môi trường

Bảng 4.1. Biến môi trường chính

| Biến | Bắt buộc | Mô tả |
| --- | --- | --- |
| `DB_URL` | Không | Chuỗi kết nối PostgreSQL; mặc định trỏ Supabase |
| `DB_USERNAME` | Có | Tên đăng nhập database |
| `DB_PASSWORD` | Có | Mật khẩu database |
| `JWT_SECRET` | Có | Khóa Base64 32 byte, dùng chung giữa các dịch vụ |
| `USER_SERVICE_INTERNAL_API_KEY` | Có | Khóa gọi API nội bộ |
| `MOMO_ACCESS_KEY`, `MOMO_SECRET_KEY` | Không | Thông tin MoMo sandbox |
| `VNP_TMN_CODE`, `VNP_HASH_SECRET` | Không | Thông tin VNPay sandbox |
| `BANK_ID`, `ACCOUNT_NO`, `ACCOUNT_NAME` | Không | Thông tin VietQR |
| `TMDB_TOKEN` | Không | Token TMDB |
| `EUREKA_URL` | Không | Mặc định `http://eureka-server:8761/eureka/` |
| `REDIS_HOST` | Không | Mặc định `redis` trong Docker |
| `RABBITMQ_HOST` | Không | Mặc định `rabbitmq` trong Docker |

Sao chép `.env.example` thành `.env` và điền giá trị thật. Không commit `.env`.

### 4.1.3. Các bước chạy

**Cách 1: Docker Compose**

```bash
cp .env.example .env
# Điền DB_USERNAME, DB_PASSWORD, JWT_SECRET, USER_SERVICE_INTERNAL_API_KEY

for s in eureka-server api-gateway auth-service user-service \
         movie-service booking-service payment-service; do
  (cd "$s" && mvn -q -DskipTests package)
done

docker compose up -d --build
```

**Cách 2: Chạy hạ tầng bằng Docker, service bằng IDE**

```bash
docker compose up -d redis rabbitmq
```

Sau đó chạy lần lượt `eureka-server`, các service và frontend với biến môi trường trỏ về `localhost`.

### 4.1.4. Kiểm tra sau khi chạy

Bảng 4.2. Cổng dịch vụ khi chạy local

| Thành phần | Cổng | Địa chỉ kiểm tra |
| --- | --- | --- |
| Frontend | 3000 | `http://localhost:3000` |
| API Gateway | 8080 | `http://localhost:8080/actuator/health` |
| Eureka | 8761 | `http://localhost:8761` |
| User Service | 8081 | `http://localhost:8081/actuator/health` |
| Booking Service | 8082 | `http://localhost:8082/actuator/health` |
| Movie Service | 8083, 8093 | `http://localhost:8083/actuator/health` |
| Payment Service | 8084 | `http://localhost:8084/actuator/health` |
| Auth Service | 8085 | `http://localhost:8085/actuator/health` |
| RabbitMQ UI | 15672 | `http://localhost:15672` |

Kiểm tra nhanh:

```bash
curl http://localhost:8080/api/getMovies?status=SHOWING
curl http://localhost:8080/api/getCities
```

### 4.1.5. Sơ đồ triển khai

Hình 3.3. Sơ đồ triển khai bằng Docker Compose

```mermaid
flowchart TB
    subgraph Host["Máy chạy Docker"]
        FE["frontend :3000"]
        GW["api-gateway :8080"]
        EU["eureka-server :8761"]
        AU["auth-service :8085"]
        US["user-service :8081"]
        MO1["movie-service-1 :8083"]
        MO2["movie-service-2 :8093"]
        BO["booking-service :8082"]
        PA["payment-service :8084"]
        RD["redis :6379"]
        MQ["rabbitmq :5672 / :15672"]
    end
    DB[("Supabase PostgreSQL")]
    FE --> GW
    GW --> AU
    GW --> US
    GW --> MO1
    GW --> MO2
    GW --> BO
    GW --> PA
    AU --> DB
    US --> DB
    MO1 --> DB
    MO2 --> DB
    BO --> DB
    PA --> DB
    AU --> RD
    GW --> RD
    MO1 --> MQ
    MO2 --> MQ
    BO --> MQ
    PA --> MQ
```

## 4.2. Kiểm thử chức năng

### 4.2.1. Hiện trạng kiểm thử

Repository có 11 lớp test JUnit:

Bảng 4.3. Các lớp kiểm thử tự động

| Lớp test | Nội dung |
| --- | --- |
| `ApiGatewayApplicationTests` | Khởi động ngữ cảnh ứng dụng |
| `InternalPathBlockFilterTests` | Chặn `/api/internal/**`, cho qua đường dẫn công khai |
| `RevokedTokenFilterTests` | Đọc `jti`, bỏ qua token sai định dạng |
| `AuthServiceApplicationTests` | Khởi động ngữ cảnh ứng dụng |
| `BookingServiceApplicationTests` | Khởi động ngữ cảnh ứng dụng |
| `BookingServiceImplSecurityTest` | Quyền sở hữu đơn, ADMIN, hủy đơn đã thanh toán, lỗi `user-service` |
| `SecurityConfigTest` | Claim `roles` trở thành quyền `ROLE_*` |
| `MovieServiceApplicationTests` | Khởi động ngữ cảnh ứng dụng |
| `PaymentServiceApplicationTests` | Khởi động ngữ cảnh ứng dụng |
| `UserControllerTest` | HTTP GET/PUT/DELETE người dùng, phân trang, lỗi 400/404/409 |
| `UserServiceImplTest` | Nghiệp vụ người dùng, trùng dữ liệu, xóa |

Hai lớp test về người dùng còn nhắc tới dữ liệu mẫu và MySQL, trong khi cấu hình hiện tại chạy PostgreSQL trên Supabase và repository không có `data.sql`. Không thể coi chúng là bằng chứng đã chạy đúng trên môi trường hiện tại. Vì thế báo cáo không ghi nhận kết quả chạy cho các lớp test JUnit.

### 4.2.2. Kết quả kiểm thử tích hợp phần 2.2

Tài liệu `docs/testing/integration-test.md` ghi lại lần chạy ngày 22/11/2026 trên Docker Compose: 10 container khỏe mạnh, dùng Postman Collection “MTBS - Kiem tra 2.2 Tich hop va tieu thu dich vu”.

Bảng 4.4. Kết quả kiểm thử tích hợp phần 2.2

| Lần chạy | Điều kiện | Request | Assertion | Lỗi |
| --- | --- | --- | --- | --- |
| Đầy đủ | `movie-service` đang chạy | 13 | 35 | 0 |
| Lỗi hạ tầng | `movie-service` đã dừng, chạy `SETUP-01` và `E-03` | 2 | 5 | 0 |

Nội dung đã kiểm:

- Provider trả danh sách suất chiếu, trạng thái ghế.
- Provider trả 404 khi suất chiếu không tồn tại.
- API nội bộ từ chối khi thiếu `X-Internal-Api-Key`.
- Consumer giữ ghế, tạo đơn, xử lý lỗi khi Provider dừng.

Kết quả chi tiết nằm trong `docs/testing/kt2-2.2-full-run.txt` và `docs/testing/kt2-2.2-provider-down.txt`.

### 4.2.3. Bảng kiểm thử chức năng

Bảng 4.5. Kịch bản kiểm thử chức năng

| Mã | Chức năng | Kịch bản | Kết quả trong repository |
| --- | --- | --- | --- |
| TC-01 | Đăng ký | Nhập đủ dữ liệu hợp lệ | Chưa có kết quả kiểm thử trong repository |
| TC-02 | Đăng ký | Email đã tồn tại | Chưa có kết quả kiểm thử trong repository |
| TC-03 | Đăng nhập | Đúng email, mật khẩu | Chưa có kết quả kiểm thử trong repository |
| TC-04 | Đăng nhập | Sai mật khẩu | Chưa có kết quả kiểm thử trong repository |
| TC-05 | Phân quyền | Khách gọi API quản trị | Chưa có kết quả kiểm thử trong repository |
| TC-06 | Danh sách phim | Lọc theo trạng thái, thể loại | Có trong Postman 2.2 (gián tiếp qua suất chiếu) |
| TC-07 | Chi tiết phim | Phim tồn tại / không tồn tại | Chưa có kết quả kiểm thử trong repository |
| TC-08 | Giữ ghế | Ghế trống | Có trong Postman 2.2 |
| TC-09 | Giữ ghế | Ghế đã bị giữ | Chưa có kết quả kiểm thử trong repository |
| TC-10 | Tạo đơn | Dữ liệu hợp lệ | Có trong Postman 2.2 |
| TC-11 | Tạo đơn | Gửi lặp cùng `requestId` | Chưa có kết quả kiểm thử trong repository |
| TC-12 | Hủy đơn | Đơn `PENDING` | Có trong `BookingServiceImplSecurityTest` (kiểm tra quyền và trạng thái) |
| TC-13 | Hủy đơn | Đơn `PAID` | Có trong `BookingServiceImplSecurityTest` |
| TC-14 | Thanh toán | VNPay thành công | Chưa có kết quả kiểm thử trong repository |
| TC-15 | Thanh toán | VNPay thất bại | Chưa có kết quả kiểm thử trong repository |
| TC-16 | Thanh toán | IPN lặp | Chưa có kết quả kiểm thử trong repository |
| TC-17 | Hết hạn | Đơn quá hạn | Chưa có kết quả kiểm thử trong repository |
| TC-18 | Hết hạn | Ghế quá hạn giữ | Chưa có kết quả kiểm thử trong repository |
| TC-19 | Hồ sơ | Cập nhật hồ sơ của mình | Có trong `UserControllerTest`, `UserServiceImplTest` |
| TC-20 | Hồ sơ | Sửa hồ sơ người khác | Chưa có kết quả kiểm thử trong repository |

## 4.3. Kiểm thử hiệu năng

### 4.3.1. Hiện trạng

Repository không có script kiểm thử hiệu năng nào (k6, JMeter, Gatling, Locust) và cũng không có báo cáo đo tải. Chương này vì thế chỉ là kế hoạch, chưa có số liệu.

### 4.3.2. Kế hoạch kiểm thử

Bảng 4.6. Kế hoạch kiểm thử hiệu năng

| Mã | Kịch bản | Mục tiêu | Cách đo |
| --- | --- | --- | --- |
| PT-01 | 100 người xem danh sách phim trong 5 phút | Đo thời gian phản hồi trung bình và p95 | k6, chỉ số `http_req_duration` |
| PT-02 | 50 người liên tục tải sơ đồ ghế | Đo tải đọc trên `movie-service` | k6, số request/giây |
| PT-03 | 20 người cùng giữ ghế một suất | Kiểm tra không có hai đơn giữ cùng ghế | k6 + kiểm tra dữ liệu sau chạy |
| PT-04 | 20 người tạo đơn đồng thời | Đo tỷ lệ lỗi 409, thời gian tạo đơn | k6 |
| PT-05 | Thanh toán mock đồng thời | Đo độ trễ từ sự kiện đến khi đơn `PAID` | k6 + log RabbitMQ |
| PT-06 | Dừng `movie-service` khi đang đặt vé | Kiểm tra cơ chế bù trừ, không mất ghế | k6 + kiểm tra DB |

Tiêu chí đánh giá đề xuất:

- Tỷ lệ lỗi 5xx dưới 1%.
- p95 của API đọc dưới 500 ms trong mạng nội bộ.
- Không có ghế bị giữ bởi hai đơn `PENDING` cùng lúc.
- Sau khi chạy, số ghế `HOLDING` quá hạn phải về 0.

Các tiêu chí này là đề xuất, chưa được đo trong repository.

---

# KẾT LUẬN VÀ KIẾN NGHỊ

## Kết quả đạt được

Hệ thống đã có một luồng đặt vé hoàn chỉnh ở tầng backend và giao diện khách hàng:

- Tách được năm miền nghiệp vụ thành dịch vụ độc lập, có API Gateway và Eureka.
- Xác thực JWT, phân quyền theo vai trò và theo quyền sở hữu dữ liệu.
- Giữ ghế 10 phút, chống đặt trùng bằng `client_request_id`, tự động hết hạn và trả ghế.
- Thanh toán VNPay có return và IPN; MoMo và VietQR sinh được QR; có endpoint mô phỏng để kiểm thử.
- Giao tiếp bất đồng bộ qua RabbitMQ với ba sự kiện chính.
- Frontend tiếng Việt gồm 13 màn hình, có luồng đặt vé nhiều bước và trang vé của tôi.
- Đóng gói bằng Docker Compose, có healthcheck và hai instance `movie-service`.

## Hạn chế

- Chưa có giao diện quản trị và giao diện nhân viên.
- Đăng ký không gán vai trò mặc định; tài khoản mới không có `ROLE_*`.
- Chưa có bắp nước, combo, khuyến mãi, mã giảm giá.
- Chưa có đánh giá phim do người dùng tạo; review lấy từ TMDB.
- MoMo và VietQR chưa có callback xác nhận trong mã nguồn.
- Quên mật khẩu chưa gửi email; chỉ ghi log liên kết chứa token.
- Chưa có kết quả kiểm thử hiệu năng.
- Một số test JUnit tham chiếu dữ liệu mẫu và MySQL không còn khớp cấu hình hiện tại.

## Hướng phát triển

1. Xây dựng giao diện quản trị và nhân viên; gán vai trò mặc định khi đăng ký.
2. Hoàn thiện callback MoMo, VietQR và cơ chế hoàn tiền.
3. Thêm bắp nước, combo, mã giảm giá vào luồng đặt vé.
4. Gửi email xác nhận vé và email khôi phục mật khẩu.
5. Bổ sung kiểm thử hiệu năng, kiểm thử tải và giám sát tập trung.
6. Đồng bộ tên dự án trong Docker Compose (`ptpmhdv-nhom8-movie_system`) với tên nhóm trong báo cáo (`Nhóm 07`).

---

# TÀI LIỆU THAM KHẢO

1. Spring Boot Reference Documentation. https://docs.spring.io/spring-boot/
2. Spring Cloud Gateway Documentation. https://docs.spring.io/spring-cloud-gateway/
3. Spring Cloud Netflix Eureka Documentation. https://docs.spring.io/spring-cloud-netflix/
4. Spring Security Reference. https://docs.spring.io/spring-security/
5. Spring Data JPA Reference. https://docs.spring.io/spring-data/jpa/
6. RabbitMQ Documentation. https://www.rabbitmq.com/documentation.html
7. Redis Documentation. https://redis.io/docs/
8. Next.js Documentation. https://nextjs.org/docs
9. React Documentation. https://react.dev/
10. Tailwind CSS Documentation. https://tailwindcss.com/docs
11. PostgreSQL Documentation. https://www.postgresql.org/docs/
12. Docker Compose Documentation. https://docs.docker.com/compose/
13. JSON Web Token (JWT) RFC 7519. https://www.rfc-editor.org/rfc/rfc7519
14. VNPay Sandbox Documentation. https://sandbox.vnpayment.vn/apis/
15. MoMo Open API Documentation. https://developers.momo.vn/
16. The Movie Database (TMDB) API Documentation. https://developer.themoviedb.org/docs
17. Tài liệu nội bộ dự án: `README.md`, `docs/SystemDesignDocument.md`, `docs/api/api-contract.md`, `docs/van-hanh.md`, `docs/testing/integration-test.md`.
