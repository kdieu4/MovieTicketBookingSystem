# Chuyển API movie-service sang RESTful — bảng mapping và kế hoạch

Trạng thái: **Giai đoạn 0 hoàn tất** (chưa sửa code, chưa commit).
Branch: `feature/movie-service-restful`.

## 0. Quy tắc áp dụng

| Quy tắc | Nội dung |
| --- | --- |
| Base path | Giữ `/api`. **Không** dùng `/api/v1` — api-gateway đang route `/api/v1/**` cho `payment-service`. |
| Đặt tên | Danh từ số nhiều, không động từ trong path. Ví dụ `/api/movies`, không `/api/getMovies`. |
| ID | Nằm trong path: `/api/movies/{id}`. |
| Filter / phân trang | Nằm trong query: `?status=&page=&size=`. |
| Status code | `POST` tạo mới → `201` + header `Location`; `DELETE` → `204`; ghế đã bị giữ/bán → `409`. |
| Tương thích | Giai đoạn 1–4 giữ endpoint cũ trong controller legacy, `@Deprecated`, trả header `Deprecation: true`. Chỉ xoá ở giai đoạn 5. |
| Phạm vi | Không đổi business logic, DTO, format lỗi. Chỉ đổi URL, HTTP method, cách truyền tham số, status code. |

## 1. Movie

| # | Hiện tại (RPC) | Mới (RESTful) | Quyền | Tác dụng |
| --- | --- | --- | --- | --- |
| 1 | `GET /api/getMovies?status&genreIds&title&page&size` | `GET /api/movies?status=&genreIds=&title=&page=&size=` | công khai | Danh sách/lọc phim; không có `page/size` trả mảng thô (giữ nguyên đến giai đoạn 5) |
| 2 | `GET /api/getMovieTitles?status` | `GET /api/movies/titles?status=` | công khai | Mảng tên phim theo trạng thái |
| 3 | `GET /api/searchMovies?keyword&limit` | `GET /api/movies/search?q=&limit=` | công khai | Tìm phim theo từ khoá (nguồn TMDB) |
| 4 | `GET /api/getMovieById?id` | `GET /api/movies/{id}` | công khai | Chi tiết phim |
| 5 | `GET /api/getMovieReviews?movieId` | `GET /api/movies/{id}/reviews` | công khai | Review của phim (TMDB) |
| 6 | `POST /api/createMovie` | `POST /api/movies` → 201 + `Location` | ADMIN | Tạo phim |
| 7 | `PUT /api/updateMovie?id` | `PUT /api/movies/{id}` | ADMIN | Cập nhật phim |
| 8 | `DELETE /api/deleteMovie?id` | `DELETE /api/movies/{id}` → 204 | ADMIN | Xoá phim |

## 2. Genre

| # | Hiện tại | Mới | Quyền | Tác dụng |
| --- | --- | --- | --- | --- |
| 9 | `GET /api/getGenres` | `GET /api/genres` | công khai | Danh sách thể loại |
| 10 | `GET /api/getGenreById?id` | `GET /api/genres/{id}` | công khai | Chi tiết thể loại |
| 11 | `POST /api/createGenre` | `POST /api/genres` → 201 + `Location` | ADMIN | Tạo thể loại |
| 12 | `PUT /api/updateGenre?id` | `PUT /api/genres/{id}` | ADMIN | Cập nhật thể loại |
| 13 | `DELETE /api/deleteGenre?id` | `DELETE /api/genres/{id}` → 204 | ADMIN | Xoá thể loại |

## 3. Cinema

| # | Hiện tại | Mới | Quyền | Tác dụng |
| --- | --- | --- | --- | --- |
| 14 | `GET /api/getCinemas?page&size` | `GET /api/cinemas?page=&size=` | công khai | Danh sách rạp; không có `page/size` trả mảng thô (giữ nguyên đến giai đoạn 5) |
| 15 | `GET /api/getCinemaById?id` | `GET /api/cinemas/{id}` | công khai | Chi tiết rạp |
| 16 | `GET /api/getCities` | `GET /api/cinemas/cities` | công khai | Danh sách tỉnh/thành có rạp |
| 17 | `GET /api/getCinemasByCity?city&movieTitle&page&size` | `GET /api/cinemas?city=&movieTitle=&page=&size=` | công khai | Rạp theo thành phố, lọc theo phim |
| 18 | `POST /api/createCinema` | `POST /api/cinemas` → 201 + `Location` | ADMIN | Tạo rạp |
| 19 | `PUT /api/updateCinema?id` | `PUT /api/cinemas/{id}` | ADMIN | Cập nhật rạp |
| 20 | `DELETE /api/deleteCinema?id` | `DELETE /api/cinemas/{id}` → 204 | ADMIN | Xoá rạp |

## 4. Room

| # | Hiện tại | Mới | Quyền | Tác dụng |
| --- | --- | --- | --- | --- |
| 21 | `GET /api/getRooms?cinemaId` | `GET /api/rooms?cinemaId=` | công khai | Danh sách phòng, lọc theo rạp |
| 22 | `GET /api/getRoomById?id` | `GET /api/rooms/{id}` | công khai | Chi tiết phòng |
| 23 | `POST /api/createRoom` | `POST /api/rooms` → 201 + `Location` | ADMIN | Tạo phòng |
| 24 | `PUT /api/updateRoom?id` | `PUT /api/rooms/{id}` | ADMIN | Cập nhật phòng |
| 25 | `DELETE /api/deleteRoom?id` | `DELETE /api/rooms/{id}` → 204 | ADMIN | Xoá phòng |

## 5. Seat

| # | Hiện tại | Mới | Quyền | Tác dụng |
| --- | --- | --- | --- | --- |
| 26 | `GET /api/getSeatsByRoomId?roomId` | `GET /api/rooms/{roomId}/seats` | công khai | Sơ đồ ghế của phòng |
| 27 | `GET /api/getSeatById?id` | `GET /api/seats/{id}` | công khai | Chi tiết ghế |
| 28 | `POST /api/createSeat` | `POST /api/rooms/{roomId}/seats` → 201 + `Location` | ADMIN | Tạo ghế trong phòng (`roomId` lấy từ path; body giữ `SeatRequest`, bỏ qua `roomId` trong body) |
| 29 | `PUT /api/updateSeat?id` | `PUT /api/seats/{id}` | ADMIN | Cập nhật ghế |
| 30 | `DELETE /api/deleteSeat?id` | `DELETE /api/seats/{id}` → 204 | ADMIN | Xoá ghế |

## 6. Showtime

| # | Hiện tại | Mới | Quyền | Tác dụng |
| --- | --- | --- | --- | --- |
| 31 | `GET /api/getShowtimes?movieId` | `GET /api/showtimes?movieId=` | công khai | Danh sách suất chiếu, lọc theo phim |
| 32 | `GET /api/getShowtimeById?id` | `GET /api/showtimes/{id}` | công khai | Chi tiết suất chiếu (path `{id}` đã tồn tại sẵn; chỉ giữ 1 endpoint, luật cũ giữ tạm) |
| 33 | `GET /api/searchShowtimes?city&cinema&date&movieTitle` | `GET /api/showtimes?city=&cinema=&date=&movieTitle=` | công khai | Tìm suất chiếu; `date` định dạng `yyyy-MM-dd`; hợp nhất với danh sách |
| 34 | `GET /api/getSeatsByShowtime?showtimeId&sessionId` | `GET /api/showtimes/{showtimeId}/seats?sessionId=` | công khai | Trạng thái ghế của suất chiếu |
| 35 | `POST /api/holdSeats?showtimeId` | `POST /api/showtimes/{showtimeId}/seat-holds` (body `{seatIds, sessionId}`) → 201 + `expiresAt`, 409 khi ghế đã bị giữ/bán | công khai | Giữ ghế tạm thời |
| 36 | `POST /api/releaseSeats?showtimeId` | `DELETE /api/showtimes/{showtimeId}/seat-holds?seatIds=1,2,3&sessionId=` → 204 (không dùng body) | công khai | Nhả ghế đang giữ |
| 37 | `POST /api/confirmSeats?showtimeId` (**đã xoá ở giai đoạn 2**) | `POST /api/internal/showtimes/{showtimeId}/seat-confirmations` + `X-Internal-Api-Key` (phương án A) | booking-service | Chốt ghế đã thanh toán (HOLDING → BOOKED); 409 khi hết hạn giữ chỗ |
| 38 | `POST /api/createShowtime` | `POST /api/showtimes` → 201 + `Location` | STAFF/ADMIN | Tạo suất chiếu |
| 39 | `PUT /api/updateShowtime?id` | `PUT /api/showtimes/{id}` | STAFF/ADMIN | Cập nhật suất chiếu |
| 40 | `DELETE /api/deleteShowtime?id` | `DELETE /api/showtimes/{id}` → 204 | STAFF/ADMIN | Xoá suất chiếu |

## 7. Internal và hạ tầng (giữ nguyên)

| # | Endpoint | Ghi chú |
| --- | --- | --- |
| 41 | `POST /api/internal/showtimes/{showtimeId}/seat-claims` + `X-Internal-Api-Key` | booking-service xác nhận giữ ghế; đã đúng chuẩn REST |
| 42 | `DELETE /api/internal/showtimes/{showtimeId}/seat-claims/{bookingId}` + `X-Internal-Api-Key` | Nhả ghế theo booking |
| 43 | `GET /api/instance-info` | Endpoint demo LoadBalancer, giữ nguyên |

## 8. Giai đoạn 0 — kết quả điều tra

### 8.1 Baseline test (nhánh `LQH/test/dont-touch`, chưa sửa gì)

| Service | Lệnh | Kết quả | Ghi chú |
| --- | --- | --- | --- |
| movie-service | `./mvnw -f movie-service/pom.xml test` | **1 pass / 1 error** (`EXIT=1`) | `SecurityConfigTest` pass; `MovieServiceApplicationTests.contextLoads` fail |
| booking-service | `./mvnw -f booking-service/pom.xml test` | **9 pass / 1 error** (`EXIT=1`) | `BookingServiceImplSecurityTest` pass; `BookingServiceApplicationTests.contextLoads` fail |
| api-gateway | `mvn -f api-gateway/pom.xml test` (không có `mvnw`) | **5 pass / 0 error** (`EXIT=0`) | `ApiGatewayApplicationTests` 1, `InternalPathBlockFilterTests` 2, `RevokedTokenFilterTests` 2 |

Nguyên nhân chung của 2 lỗi `contextLoads`:

```
org.postgresql.util.PSQLException: FATAL: (ENOTFOUND)
tenant/user postgres.hwynoqfihdjjxhotmbie not found
```

Database là Supabase managed (khai báo trong `movie-service/src/main/resources/application.properties`
qua `${DB_URL:...supabase...}`), hiện **không kết nối được** vì project Supabase đã bị xoá/không còn tồn tại.
`@SpringBootTest` cần DB thật nên `contextLoads` fail sẵn từ trước, không liên quan thay đổi của nhánh này.

Hệ quả cho các giai đoạn sau: test mới của giai đoạn 1 phải là **MockMvc test độc lập**
(`@WebMvcTest` hoặc `MockMvcBuilders.standaloneSetup` + mock service), không dùng DB, để
chạy được trong môi trường hiện tại. `contextLoads` vẫn được ghi nhận là fail trước và sau.

### 8.2 Ai gọi `confirmSeats`

Grep toàn repo (`--exclude-dir=.next,node_modules,target,graphify-out`):

| Nơi | Kết quả |
| --- | --- |
| `frontend/**` | **không có** |
| `booking-service/**` | **không có** |
| `postman/**` | **không có** request nào |
| `movie-service` (nội bộ) | `ShowtimeController` (endpoint), `ShowtimeService`/`ShowtimeServiceImpl`, `ShowtimeSeatRepository.confirmSeats` |
| `docs/`, báo cáo | chỉ có trong bảng API (`PTPMHDV_BaoCao_Nhom07_Demo.md`) và `SecurityConfig` |

Kết luận: `POST /api/confirmSeats` hiện là **endpoint không có caller**. Việc chuyển ghế sang
`BOOKED` trên thực tế đang đi qua RabbitMQ: `booking.paid` → `BookingPaidListener` →
`showtimeSeatRepository.confirmBookingClaim(...)`.

Hai lựa chọn, **chờ chọn**:

| Phương án | Endpoint | Ưu | Nhược |
| --- | --- | --- | --- |
| **A. Internal (đề xuất)** | `POST /api/internal/showtimes/{showtimeId}/seat-confirmations` + `X-Internal-Api-Key`, body `{seatIds, sessionId}` → 200 `SeatActionResponse`, 409 khi hết hạn giữ chỗ | Đúng bản chất: đây là bước nghiệp vụ của booking-service, không phải thao tác của khách; dọn luôn một endpoint công khai không dùng; khớp cặp `seat-claims` sẵn có | Nếu sau này POS/quầy vé muốn chốt tay thì phải gọi qua service, không gọi thẳng được |
| **B. Public REST** | `PUT /api/showtimes/{showtimeId}/seat-holds` (body `{seatIds, sessionId}`) → 200, 409 khi xung đột; giữ `permitAll` như cũ | Giữ nguyên khả năng gọi công khai như tài liệu/Postman cũ | Mở một thao tác ghi trạng thái ghế cho ẩn danh, đúng ra chỉ booking-service được gọi |

Không chọn phương án nào trong giai đoạn 0. Giai đoạn 1 sẽ làm theo lựa chọn được duyệt.

### 8.3 Phân quyền theo path ngoài `SecurityConfig` của movie-service

| Vị trí | Loại luật | Nội dung | Ảnh hưởng khi đổi path |
| --- | --- | --- | --- |
| `api-gateway/src/main/java/.../filter/InternalPathBlockFilter.java` | GlobalFilter, order `-1` | Chặn `403` mọi path bắt đầu bằng `/api/internal/` và `/api/users/internal/` | `/api/internal/showtimes/{id}/seat-claims` (giữ nguyên) vẫn bị chặn đúng. Endpoint internal mới (nếu chọn phương án A) tự động được bảo vệ. Path công khai mới **không** bị ảnh hưởng |
| `api-gateway/src/main/java/.../filter/RevokedTokenFilter.java` | GlobalFilter | Đọc blacklist `jwt:blacklist:{jti}` trên Redis, không phân biệt path | Không ảnh hưởng |
| `api-gateway/src/main/resources/application.yml` | Route predicate | `movie-service` = `Path=/api/**`, `order: 100` (đứng cuối). Các route đứng trước: `/auth/**,/ticket/**,/users/**`, `/api/users/**`, `/api/bookings/**`, `/api/v1/**` | Không ảnh hưởng vì path mới vẫn nằm dưới `/api/`. **Không được** đặt movie-service dưới `/api/v1` |
| `movie-service/src/main/java/.../config/WebConfig.java` | CORS | `registry.addMapping("/api/**")` | Không ảnh hưởng |
| `movie-service/.../SecurityConfig.java` | Spring Security | Xem mục 8.4 | **Phải viết lại** ở giai đoạn 1 |
| `booking-service/.../SecurityConfig.java`, `user-service`, `payment-service`, `auth-service` | — | Không có rule nào nhắc tới path của movie-service | Không ảnh hưởng |
| `frontend/` | — | Không có `middleware.ts`; không có kiểm tra role nào theo path movie-service (frontend không gọi API ADMIN nào) | Không ảnh hưởng |

Gateway hiện **không** có `GatewayJwtFilter` phân quyền theo role — mọi kiểm tra role nằm ở
`SecurityConfig` của từng service.

### 8.4 Ma trận quyền hiện tại (cần giữ nguyên, chỉ đổi path)

| Method | Path cũ | Path mới | Quyền |
| --- | --- | --- | --- |
| GET | `/api/get*`, `/api/search*`, `/api/showtimes/**`, `/api/instance-info` | `/api/movies/**`, `/api/movies/titles`, `/api/movies/search`, `/api/genres/**`, `/api/cinemas/**`, `/api/rooms/**`, `/api/seats/**`, `/api/showtimes/**`, `/api/instance-info` | permitAll |
| POST | `/api/holdSeats`, `/api/releaseSeats`, `/api/confirmSeats` | `/api/showtimes/*/seat-holds` (+ phương án confirm đã chọn) | permitAll |
| POST/PUT/DELETE | `/api/*Showtime` | `/api/showtimes`, `/api/showtimes/{id}` | STAFF hoặc ADMIN |
| POST/PUT/DELETE | `/api/*Movie`, `/api/*Genre`, `/api/*Cinema`, `/api/*Room`, `/api/*Seat` | `/api/movies`, `/api/genres`, `/api/cinemas`, `/api/rooms`, `/api/seats` | ADMIN |
| ALL | `/api/internal/**` | giữ nguyên | permitAll + `X-Internal-Api-Key` kiểm tra trong controller |
| ALL | `/actuator/**`, `/v3/api-docs/**`, `/swagger-ui/**`, `/error` | giữ nguyên | permitAll |
| — | mọi path khác | — | authenticated |

Lưu ý thay đổi hành vi cần chấp nhận (theo đúng đặc tả "chuẩn REST"): trước đây mọi `POST`
không khớp luật nào rơi vào `authenticated()`; sau khi đổi, `POST /api/showtimes/{id}/seat-holds`
là `permitAll` (tương đương `holdSeats` cũ). Không có thay đổi quyền nào khác.

## 9. Kế hoạch các giai đoạn

| Giai đoạn | Nội dung | Trạng thái |
| --- | --- | --- |
| 0 | Baseline test, grep `confirmSeats`, rà phân quyền theo path, viết tài liệu này | **xong** |
| 1 | movie-service: thêm endpoint RESTful + controller legacy `@Deprecated` + `Deprecation: true`, viết lại `SecurityConfig`, MockMvc test ma trận quyền | **xong** (xem mục 10) |
| 2 | booking-service (`MovieServiceClient`, `BookingServiceImpl`), rule gateway nếu cần | **xong** (xem mục 11) |
| 3 | frontend (`movieApi.js`, `movieApi.server.js`, `seatApi.js`, `app/api/bookings/route.js`, `BookingFlow.jsx`, `ShowtimeFlow.jsx`, `HeroSection.jsx`) + đề xuất chuẩn hoá phân trang | chờ |
| 4 | Postman collections, `docs/api/api-contract.md`, `docs/van-hanh.md`, `docs/testing/*` | **xong** (xem mục 12) |
| 5 | Grep sạch URL cũ, xoá controller legacy + luật bảo mật cũ, chạy lại toàn bộ test | chờ duyệt riêng |

## 10. Giai đoạn 1 — đã làm

### 10.1 File thay đổi

| File | Thay đổi |
| --- | --- |
| `controller/MovieController.java` | viết lại thành `/api/movies` (+ `/titles`, `/search?q=`, `/{id}`, `/{id}/reviews`) |
| `controller/GenreController.java` | `/api/genres` |
| `controller/CinemaController.java` | `/api/cinemas`, gộp `getCinemas` + `getCinemasByCity` thành `?city=&movieTitle=` |
| `controller/RoomController.java` | `/api/rooms` |
| `controller/SeatController.java` | `/api/rooms/{roomId}/seats` (GET, POST) + `/api/seats/{id}` (GET, PUT, DELETE) |
| `controller/ShowtimeController.java` | `/api/showtimes`, `/{id}`, `/{id}/seats`, `POST|DELETE /{id}/seat-holds` |
| `controller/InternalSeatClaimController.java` | thêm `POST /{showtimeId}/seat-confirmations` (phương án A) |
| `controller/legacy/Legacy*Controller.java` (6 file) | giữ URL cũ, forward sang controller RESTful, `@Deprecated` + `Deprecation: true` + `Link rel="successor-version"` |
| `controller/legacy/DeprecationSupport.java` | gắn header deprecation, giữ nguyên status/body |
| `configuration/SecurityConfig.java` | thêm luật theo `HttpMethod` + path mới, giữ toàn bộ luật path cũ |
| `test/.../controller/RestfulApiSecurityTest.java` | MockMvc + JWT thật, ma trận 4 quyền cho 39 endpoint + test legacy |

### 10.2 Quyết định đã chốt

- **`confirmSeats` → phương án A**: `POST /api/internal/showtimes/{id}/seat-confirmations` với `X-Internal-Api-Key`. Endpoint công khai `/api/confirmSeats` chỉ còn ở controller legacy và sẽ xoá ở giai đoạn 5. Frontend và booking-service không gọi endpoint này nên không phải sửa gì.
- **`POST /api/rooms/{roomId}/seats`**: `roomId` trong path được dùng để dựng lại `SeatRequest` (ghi đè `roomId` trong body) — không phải tạo DTO mới. Body vẫn phải qua bean validation như cũ, nghĩa là client gửi `roomId` (trùng path) hoặc body thiếu `roomId` sẽ bị 400.
- **`DELETE /api/showtimes/{id}/seat-holds`**: `seatIds` nhận dạng `1,2,3` qua `@RequestParam List<Long>`, không dùng body. Validate `sessionId`/`seatIds` được dựng lại y như `@Valid` cũ (thông điệp lỗi giữ nguyên) nên vẫn trả 400.
- **Legacy giữ nguyên status code**: `/api/holdSeats` vẫn trả **200** (không phải 201) nên legacy controller gọi thẳng service thay vì controller RESTful; `/api/holdSeats` không có header `Location`.

### 10.3 Kết quả test

| Lệnh | Kết quả |
| --- | --- |
| `mvn test -Dtest=RestfulApiSecurityTest` | **6/6 pass** (39 endpoint × 4 quyền = 156 assertion, cộng test internal key, legacy deprecation, legacy showtime, legacy create) |
| `mvn test` (toàn bộ movie-service) | **8 test: 7 pass, 1 error** — error duy nhất là `MovieServiceApplicationTests.contextLoads` do DB Supabase không tồn tại, giống baseline ở mục 8.1 |

Ma trận quyền thực tế kiểm chứng: endpoint đọc = 200 cho cả 4 trạng thái; endpoint danh mục = 401 (ẩn danh), 403 (USER), 403 (STAFF), 201/200/204 (ADMIN); endpoint suất chiếu = 401/403/201-200-204/201-200-204; `seat-holds` = 201 và 204 cho cả ẩn danh.

## 11. Giai đoạn 2 — đã làm

### 11.1 Xoá endpoint công khai `POST /api/confirmSeats`

- Xoá method `confirmSeats` khỏi `LegacyShowtimeController` và xoá `/api/confirmSeats` khỏi danh sách `permitAll` trong `SecurityConfig` (thay bằng ghi chú lý do).
- `ShowtimeService.confirmSeats` vẫn còn: `POST /api/internal/showtimes/{id}/seat-confirmations` dùng nó.
- Kiểm chứng: ẩn danh gọi `POST /api/confirmSeats` → **401** (không còn `permitAll`); ADMIN gọi → **>= 400** (không còn handler). Không còn đường công khai nào chốt ghế không cần thanh toán.

### 11.2 Caller backend

| File | Thay đổi |
| --- | --- |
| `booking-service/.../client/MovieServiceClient.java` | `/api/getShowtimeById?id={id}` → `/api/showtimes/{id}`; `/api/getSeatsByShowtime?showtimeId={id}` → `/api/showtimes/{id}/seats` |
| `booking-service/.../service/impl/BookingServiceImpl.java` | **không cần sửa** — chỉ gọi qua `movieServiceClient.getShowtimeById(...)` / `getSeatsByShowtime(...)`, tên method giữ nguyên |
| `booking-service/.../client/MovieSeatClaimClient.java` | **không sửa** — vẫn gọi `/api/internal/showtimes/{id}/seat-claims` và `.../{bookingId}` |
| `booking-service/.../client/UserServiceClient.java` | không liên quan, giữ nguyên |

Lưu ý: booking-service **không** có lời gọi `/api/getMovieById` (không có `movies/{id}`), nên phạm vi sửa chỉ là 2 URL ở trên.

### 11.3 Grep URL cũ còn sót ngoài movie-service

Quét `user-service`, `payment-service`, `auth-service`, `api-gateway`, `eureka-server`, `docker-compose*.yml`, `.github/`, `.env.example`, `README.md` bằng bộ pattern tên endpoint cũ:

| Nơi | Kết quả |
| --- | --- |
| `user-service`, `payment-service`, `auth-service`, `eureka-server` | không có |
| `api-gateway` (main) | không có — gateway không có rule theo path nghiệp vụ, chỉ `Path=/api/**` |
| `api-gateway` (test) | `InternalPathBlockFilterTests` dùng chuỗi `/api/getMovies` làm ví dụ "path công khai đi qua" — chỉ là tên path, không gọi thật; đổi sang `/api/movies` tuỳ ý ở giai đoạn 4/5 |
| `docker-compose*.yml`, `.github/`, `.env.example`, `README.md` | không có |
| Còn lại (dự kiến, thuộc giai đoạn 3–4) | `frontend/services/*`, `frontend/app/api/bookings/route.js`, `frontend/components/booking/*`, `frontend/components/home/HeroSection.jsx`, `docs/api/api-contract.md`, `docs/van-hanh.md`, `docs/testing/*`, `postman/collections/**` |

### 11.4 Test

| Lệnh | Kết quả |
| --- | --- |
| `mvn -Dtest=MovieServiceClientTest` (booking-service) | **5/5 pass** — server HTTP nhỏ trong JDK, kiểm cả method + path `/api/showtimes/{id}`, `/api/showtimes/{id}/seats`, 404 → `ShowtimeNotFoundException` / `InvalidSeatException`, 500 → `ServiceUnavailableException` |
| `mvn test` (booking-service) | **15 test: 14 pass, 1 error** — baseline là 10 (9 pass + 1 error); error duy nhất vẫn là `BookingServiceApplicationTests.contextLoads` (Supabase) |
| `mvn test -Dtest=RestfulApiSecurityTest` (movie-service) | **7/7 pass** (thêm test `publicConfirmSeatsIsGone`) |
| `mvn test` (movie-service) | **9 test: 8 pass, 1 error** — baseline là 2 (1 pass + 1 error); error duy nhất vẫn là `MovieServiceApplicationTests.contextLoads` (Supabase) |
| api-gateway | không chạy lại — không có thay đổi nào trong module |

Ghi chú kỹ thuật: `MovieServiceClient` tự set `requestFactory` để có timeout nên `MockRestServiceServer.bindTo(builder)` không chèn được vào chuỗi request; test dùng `com.sun.net.httpserver.HttpServer` trên cổng ngẫu nhiên thay thế.

### 11.5 `NoResourceFoundException` trả 404 thay vì 500

- `GlobalExceptionHandler` của movie-service có `@ExceptionHandler(Exception.class)` bắt tất cả,
  nên đường dẫn không tồn tại (ví dụ `POST /api/confirmSeats` sau khi xoá, hay `/api/khong-ton-tai`)
  bị biến thành **500**. Đã thêm `@ExceptionHandler(NoResourceFoundException.class)` trả
  **404** + `ErrorResponse` chuẩn (`{timestamp, status:404, error:"Not Found", message, path}`).
- Test: `unknownPathReturnsNotFoundWithErrorBody` (404 + body) và `publicConfirmSeatsIsGone`
  (ADMIN gọi `/api/confirmSeats` → 404; ẩn danh → 401).
- Rà các service khác cùng mẫu handler (chỉ báo cáo, không sửa):

| Service | Có `@ExceptionHandler(Exception.class)`? | Có handler `NoResourceFoundException`? | Ảnh hưởng |
| --- | --- | --- | --- |
| `user-service` | có | **có sẵn** | không bị |
| `booking-service` | không | không | Spring trả 404 mặc định, không bị |
| `payment-service` (`GlobalExceptionHandler`, `ApiExceptionHandler`) | không | không | không bị |
| `auth-service` | không | không | không bị |

- Quan sát thêm (chưa làm, cần quyết định sau): movie-service cũng chưa có handler cho
  `HttpRequestMethodNotSupportedException`, nên gọi sai method (ví dụ `PATCH /api/movies/1`)
  cũng đang rơi vào `Exception.class` → 500 thay vì 405.

### 11.6 Bổ sung handler 4xx (commit `fix(movie-service): map routing/validation errors to 4xx`)

Kết quả rà handler trước khi viết:

| Exception | Đã có? | Xử lý |
| --- | --- | --- |
| `MethodArgumentTypeMismatchException` | **có** (`BadRequestExceptionHandler`, ưu tiên cao nhất, message chi tiết) | không viết trùng |
| `MissingServletRequestParameterException` | **có** (`GlobalExceptionHandler.handleBadParameter`) | không viết trùng |
| `HttpRequestMethodNotSupportedException` | chưa | thêm: **405** + header `Allow` |
| `HttpMediaTypeNotSupportedException` | chưa | thêm: **415** |

Test mới trong `RestfulApiSecurityTest`: `wrongMethodReturns405WithAllowHeader`
(`PATCH /api/movies/1` → 405, Allow có GET/PUT/DELETE; `PATCH /api/showtimes/1/seat-holds`
→ 405, Allow có POST/DELETE), `invalidPathIdAndMissingQueryReturn400`
(`/api/movies/abc` → 400, thiếu `sessionId` → 400, thiếu `q` → 400),
`unsupportedMediaTypeReturns415`. Tổng `RestfulApiSecurityTest`: **11/11 pass**;
toàn bộ movie-service: **13 test, 12 pass, 1 error** (`contextLoads` do Supabase).

## 12. Giai đoạn 4 — đã làm

| Hạng mục | Kết quả |
| --- | --- |
| `DeprecationSupport` | thêm `HttpServletRequest`: ghi log `WARN` mỗi lần endpoint legacy bị gọi theo mẫu `Goi endpoint legacy movie-service: <METHOD> <path cu> -> dung <path moi> thay the`. Không log `Authorization`, không log body. Bảng `SUCCESSORS` trong class là nguồn duy nhất cho cả header `Link` và log |
| Postman | 33 request đổi URL sang RESTful (`/api/showtimes`, `/api/showtimes/{id}`, `/api/showtimes/{id}/seats`, `/api/showtimes/{id}/seat-holds`), 12 script `SETUP-FIX-*` đổi URL ghép trong `pm.sendRequest`; 10 request hold ghế đổi kỳ vọng `200` → `201` và đổi tên file `- 200` → `- 201`; thêm request internal `POST /api/internal/showtimes/{id}/seat-confirmations` + `X-Internal-Api-Key`. Giữ nguyên tên folder và biến môi trường. (Sau đó tách thành chuỗi P-09a giữ ghế → P-09b sessionId sai 409 → P-09c chốt ghế 200, và thêm P-10..P-13 kiểm tra nhả ghế công khai `DELETE` 204 — xem commit `test(postman): cover public seat release and make P-09 deterministic`) |
| Postman – không có để sửa | **không có** request `releaseSeats` công khai và **không có** request `confirmSeats` cũ trong repo này, nên không xoá gì và cũng không tự thêm request nhả ghế công khai (nhả ghế đang được kiểm qua request internal `P-07 ... seat-claims/{bookingId} - 204`) |
| `docs/api/api-contract.md` | mục 3 cập nhật URL/status mới, thêm 3.4b nhả ghế (`DELETE`), 3.6b `seat-confirmations` (kèm ghi chú chưa có caller, chốt ghế thực tế qua RabbitMQ `booking.paid`), 3.7 bảng đầy đủ alias legacy còn hoạt động + hạn chế `sessionId` của hold/release công khai |
| `docs/van-hanh.md` | smoke test `GET /api/showtimes`, thêm mẫu log `Goi endpoint legacy movie-service` vào bảng theo dõi log |
| `docs/testing/integration-test.md` | URL/status mới cho P-01..P-03, SETUP-FIX-01, C-01 (201); ghi chú rõ hai file log `.txt` là output newman của lần chạy 22/11/2026 trước khi chuyển RESTful nên được giữ nguyên làm bằng chứng lịch sử |
| `api-gateway` test | `InternalPathBlockFilterTests`: `/api/getMovies` → `/api/movies` |
| Kiểm chứng | `postman collection lint` 4 collection: 0 error, 0 warning (13 + 61 + 12 + 44 request). `mvn test` api-gateway: **5/5 pass** |

## 13. Việc để làm sau

Ghi nhận trong lúc rà soát và chạy thật stack ngày 2026-12-16 (chưa xử lý, chưa thuộc
phạm vi chuyển RESTful):

| # | Vấn đề | Chi tiết | Hướng xử lý |
| --- | --- | --- | --- |
| 1 | Endpoint mock thanh toán luôn bật | `payment-service`: `MockPaymentController` (`POST /api/v1/payments/mock`) **không** có `@Profile`, `@ConditionalOnProperty` hay cờ cấu hình nào; `SecurityConfig` chỉ bắt `authenticated()` (JWT), không giới hạn role — nên ở mọi môi trường bất kỳ ai có token hợp lệ và là chủ đơn đều gọi được để chuyển giao dịch sang `SUCCESS`/`FAILED` | Chuyển sang `@Profile("dev")` hoặc `@ConditionalOnProperty`, tắt mặc định khi chạy production |
| 2 | Giá trị bí mật mặc định đã commit | `JWT_SECRET` (fallback dev trong `application.properties` của auth/movie/booking/payment/gateway) và `app.internal-api-key` (fallback trong movie-service) đang có giá trị mặc định nằm trong repo; nếu môi trường thiếu biến, dịch vụ vẫn lên với khoá dev | Bắt buộc khai báo biến môi trường và fail fast khi thiếu (không để default), hoặc sinh khoá khi build |
| 3 | `POST /auth/register` không rollback khi đồng bộ user-service lỗi | Khi auth-service gọi user-service thất bại (đã gặp: `USER_SERVICE_BASE_URL` trỏ thẳng `localhost` làm `@LoadBalanced` báo `No instances available for localhost`), client nhận 500 nhưng dòng ở `mtbs_auth.users` (và role nếu đã cấp) **vẫn còn**, `public.users` **không có** → hồ sơ mồ côi; người dùng đăng nhập được nhưng thiếu profile, và không thể đăng ký lại vì `existsByEmail` chặn | Xoá bù khi `syncUserProfile` lỗi, hoặc dùng outbox/retry + đánh dấu trạng thái `PENDING_PROFILE` thay vì đã `ACTIVE` |
| 4 | `GET /api/showtimes` không phân trang | Trả toàn bộ bảng: 84 600 suất chiếu ≈ 560 KB – 1,04 MB cho một lần gọi, server mất 4,5 – 5,2 s; các script test `SETUP-FIX-*` phải tải hết danh sách rồi mới lọc | Thêm `page`/`size` (hoặc bắt buộc `movieId`/`cinemaId`/`date`) và giới hạn mặc định; cập nhật script test dùng tham số lọc |
| 5 | `contextLoads` của movie-service phụ thuộc DB ngoài | Test Spring Boot `contextLoads` (và `SecurityConfigTest`/`RestfulApiSecurityTest` khi chạy cả bộ) khởi động ngữ cảnh với datasource thật (Supabase) → chỉ chạy được khi có `.env` và mạng; chạy offline hoặc máy khác là lỗi | Tách thành integration test có profile riêng, dùng Testcontainers/H2 cho `contextLoads`, giữ test đơn vị không cần DB |
| 6 | Log legacy của lượt thao tác tay trên frontend có thể đã mất | Trong lúc tối ưu Docker, các container `movie-service` bị tạo lại (`compose down/up`) nên log container cũ bị xoá; các dòng `Goi endpoint legacy movie-service` của lượt đi frontend thủ công (nếu có) không còn đọc được từ log hiện tại — chỉ còn báo cáo đếm được trước khi tạo lại (0 dòng ở thời điểm đó) | Nếu cần bằng chứng lâu dài, ghi log legacy ra stdout có thu thập tập trung hoặc file log gắn volume, không phụ thuộc vòng đời container |
| 7 | Mật khẩu tài khoản `customer01@mtbs.local` nằm trong repo | Mật khẩu dạng văn bản thường của `customer01@mtbs.local` đang nằm trong các file environment Postman **đã commit** (chỉ nêu tên file và khoá, không ghi giá trị): `postman/environments/kt2-local.environment.json`, `postman/environments/kt2-local.environment.yaml`, `postman/environments/th6-local.environment.json`, `postman/environments/th6-local.environment.yaml`, `postman/environments/th7-local.environment.json`, `postman/environments/th7-local.environment.yaml`, `postman/environments/th8-local.environment.json`, `postman/environments/th8-local.environment.yaml`, `postman/environments/th5-local.environment.yaml` — khóa `customerPassword`; các collection chỉ tham chiếu `{{customerPassword}}` | Chuyển sang biến môi trường/secret khi chạy (`--env-var`), xoá mật khẩu thật khỏi các file environment đã commit; đổi mật khẩu tài khoản seed nếu repo đã công khai |
| 8 | `TH6/01` không dùng làm smoke test lặp lại trên DB thật | Request `P-09c` (`POST /api/internal/showtimes/{id}/seat-confirmations`) chốt ghế `HOLDING → BOOKED` **vĩnh viễn** (không job nào nhả ghế `BOOKED`), và `SETUP-FIX-01`/`P-02` có thể sinh thêm 40 dòng `showtime_seats` cho suất chiếu chưa có ghế. Đã gặp: 2026-12-16 chốt ghế suất 55801 (`showtime_seat_id=8252`, đã trả lại) và lần sau chốt ghế suất 55802 (`showtime_seat_id=8412`, còn BOOKED) → không dùng TH6 folder 01 làm smoke test lặp lại | Dùng `MTBS - Kiem tra 2.2 ...` folder `01 - Provider API movie-service` làm smoke test (chỉ đọc: GET + 1 request internal thiếu key trả 401); ghi chú trong `docs/testing/integration-test.md` |
