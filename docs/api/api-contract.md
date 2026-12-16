# API contract – Phần 2.2 (Tích hợp và tiêu thụ dịch vụ)

Tài liệu này chỉ mô tả các API dùng trong quy trình **đặt vé** của Bài kiểm tra 2, phần 2.2.
Toàn bộ lời gọi giữa các dịch vụ đi qua HTTP/JSON. Không dịch vụ nào đọc bảng của dịch vụ khác.

## 1. Vai trò

| Dịch vụ | Vai trò trong 2.2 | Dữ liệu sở hữu |
| --- | --- | --- |
| `booking-service` | Consumer | `booking`, `booking_seat` |
| `user-service` | Provider | `users`, hồ sơ người dùng |
| `movie-service` | Provider | `movie`, `showtime`, `showtime_seat`, `seat` |
| `api-gateway` | Cửa vào duy nhất cho client | Không sở hữu dữ liệu nghiệp vụ |
| `eureka-server` | Service Registry | Không sở hữu dữ liệu nghiệp vụ |

Quy trình: khách giữ ghế, `booking-service` kiểm tra hồ sơ người dùng và suất chiếu ở hai Provider,
giữ ghế qua API nội bộ của `movie-service`, rồi lưu đơn ở trạng thái `PENDING`.

## 2. Xác thực

| Loại lời gọi | Header | Ai kiểm tra |
| --- | --- | --- |
| Client → Gateway → dịch vụ | `Authorization: Bearer <JWT>` | `booking-service` (JWT) |
| `booking-service` → `user-service` | `X-Internal-Api-Key: <key>` | `user-service` |
| `booking-service` → `movie-service` | `X-Internal-Api-Key: <key>` | `movie-service` |

Gateway chặn path `/api/internal/**` từ bên ngoài; gọi thẳng cổng Provider mà thiếu key trả `401`.

## 3. Provider API – `movie-service`

Base URL khi chạy local: `http://localhost:8083`. Qua Gateway: `http://localhost:8080`.

API theo chuẩn RESTful: tài nguyên là danh từ số nhiều, id nằm trong path, filter nằm trong query.
Endpoint RPC cũ vẫn hoạt động tạm thời (xem mục 3.7).

### 3.1. Lấy danh sách suất chiếu

```http
GET /api/showtimes
GET /api/showtimes?movieId={movieId}
```

Lọc theo thành phố/rạp/ngày/tên phim cũng trên tài nguyên này:
`GET /api/showtimes?city={city}&cinema={cinema}&movieTitle={movieTitle}&date=yyyy-MM-dd`.

`200 OK`

```json
[
  {
    "showtimeId": 5401,
    "movieId": 12,
    "roomId": 3,
    "startTime": "2026-11-23T19:00:00+07:00",
    "endTime": "2026-11-23T21:00:00+07:00",
    "basePrice": 90000,
    "status": "ACTIVE"
  }
]
```

### 3.2. Lấy một suất chiếu

```http
GET /api/showtimes/{showtimeId}
```

| Mã | Khi nào | Body |
| --- | --- | --- |
| `200` | Tìm thấy | `ShowtimeResponse` |
| `404` | Không có suất chiếu (hoặc đường dẫn không tồn tại) | `ErrorResponse` `{"status": 404, "message": "...", ...}` |
| `400` | Sai kiểu `showtimeId` | `ErrorResponse` |
| `405` | Sai HTTP method, có header `Allow` | `ErrorResponse` |
| `415` | `Content-Type` không hỗ trợ | `ErrorResponse` |

### 3.3. Lấy trạng thái ghế của suất chiếu

```http
GET /api/showtimes/{showtimeId}/seats
```

Tham số tuỳ chọn `?sessionId={sessionId}` để biết ghế nào do chính người này giữ.

`200 OK`

```json
[
  { "id": 5132, "row": "A", "number": 1, "type": "NORMAL", "isSold": false, "heldByMe": false, "holdUntil": null }
]
```

`heldByMe` phụ thuộc `sessionId` của người gọi; Consumer không dùng trường này để quyết định giữ ghế.

### 3.4. Giữ ghế tạm thời (client → Gateway → Provider)

```http
POST /api/showtimes/{showtimeId}/seat-holds
Authorization: Bearer <JWT>
Content-Type: application/json

{ "sessionId": "kt2-...", "seatIds": [5132] }
```

`201 Created`, kèm header `Location: /api/showtimes/{showtimeId}/seat-holds`:
`{ "seatIds": [5132], "holdUntil": "2026-11-22T20:15:00+07:00" }`

| Mã | Khi nào |
| --- | --- |
| `201` | Giữ được ghế, trả `holdUntil` |
| `400` | Thiếu `sessionId`, `seatIds` rỗng, quá 10 ghế, hoặc suất chiếu đã bắt đầu |
| `409` | Có ghế đã bị người khác giữ hoặc đã bán |

Hạn chế đã biết: thao tác giữ/nhả ghế công khai (không cần đăng nhập) chỉ xác định
chủ giữ ghế bằng `sessionId` do trình duyệt tự sinh và giữ trong `localStorage`,
không gắn với JWT. Ai biết được `sessionId` của người khác thì nhả được ghế của họ;
đây là thoả hiệp có chủ ý để khách chưa đăng nhập vẫn chọn được ghế, sẽ siết lại
bằng phiên đặt vé phía server nếu cần.

### 3.4b. Nhả ghế đang giữ (client → Gateway → Provider)

```http
DELETE /api/showtimes/{showtimeId}/seat-holds?seatIds=5132,5133&sessionId=kt2-...
```

`204 No Content`, không có body. `seatIds` là danh sách cách nhau bởi dấu phẩy (tối đa 10);
`sessionId` bắt buộc. Thiếu tham số trả `400`.

### 3.5. Giữ ghế cho một đơn (Consumer → Provider, API nội bộ)

```http
POST /api/internal/showtimes/{showtimeId}/seat-claims
X-Internal-Api-Key: <key>
Content-Type: application/json

{ "bookingId": 237, "sessionId": "kt2-...", "seatIds": [5132] }
```

`200 OK`

```json
{ "seatIds": [5132], "holdUntil": "2026-11-22T20:15:00+07:00", "amount": 90000 }
```

| Mã | Khi nào |
| --- | --- |
| `200` | Giữ đủ ghế, trả hạn giữ và số tiền Provider tính |
| `400` | `seatIds` rỗng, trùng, hoặc suất chiếu đã bắt đầu |
| `401` | Thiếu hoặc sai `X-Internal-Api-Key` |
| `404` | Không có suất chiếu |
| `409` | Một hoặc nhiều ghế không còn giữ được |

### 3.6. Nhả ghế khi bước sau thất bại

```http
DELETE /api/internal/showtimes/{showtimeId}/seat-claims/{bookingId}
X-Internal-Api-Key: <key>
Content-Type: application/json

[5132]
```

`204 No Content`.

### 3.6b. Chốt ghế đã thanh toán (Consumer → Provider, API nội bộ)

```http
POST /api/internal/showtimes/{showtimeId}/seat-confirmations
X-Internal-Api-Key: <key>
Content-Type: application/json

{ "sessionId": "booking:237", "seatIds": [5132] }
```

`200 OK`: `{ "seatIds": [5132], "holdUntil": null }`. Chuyển ghế từ `HOLDING` sang `BOOKED`.

| Mã | Khi nào |
| --- | --- |
| `200` | Chốt đủ ghế |
| `400` | `seatIds` rỗng hoặc quá 10 ghế, thiếu `sessionId` |
| `401` | Thiếu hoặc sai `X-Internal-Api-Key` |
| `404` | Không có suất chiếu |
| `409` | Giữ chỗ đã hết hạn hoặc ghế không còn thuộc `sessionId` này |

Ghi chú: endpoint này hiện **chưa có caller**. Việc chốt ghế thực tế đi qua RabbitMQ:
`booking.paid` → `BookingPaidListener` → `showtimeSeatRepository.confirmBookingClaim(...)`.
Endpoint công khai `POST /api/confirmSeats` đã bị xoá vì không có caller và là đường
chiếm ghế không cần thanh toán.

### 3.7. Alias RPC cũ còn hoạt động (sẽ xoá ở giai đoạn 5)

Các endpoint sau vẫn gọi được, trả cùng status/body như trước, kèm header
`Deprecation: true` và `Link: <endpoint mới>; rel="successor-version"`; mỗi lần gọi
ghi log `WARN` (method, path cũ, path mới) để đo lượng client còn dùng.

| Alias cũ | Endpoint mới |
| --- | --- |
| `GET /api/getMovies` | `GET /api/movies` |
| `GET /api/getMovieTitles` | `GET /api/movies/titles` |
| `GET /api/searchMovies?keyword=` | `GET /api/movies/search?q=` |
| `GET /api/getMovieById?id=` | `GET /api/movies/{id}` |
| `GET /api/getMovieReviews?movieId=` | `GET /api/movies/{id}/reviews` |
| `POST /api/createMovie` | `POST /api/movies` |
| `PUT /api/updateMovie?id=` | `PUT /api/movies/{id}` |
| `DELETE /api/deleteMovie?id=` | `DELETE /api/movies/{id}` |
| `GET /api/getGenres` | `GET /api/genres` |
| `GET /api/getGenreById?id=` | `GET /api/genres/{id}` |
| `POST /api/createGenre` | `POST /api/genres` |
| `PUT /api/updateGenre?id=` | `PUT /api/genres/{id}` |
| `DELETE /api/deleteGenre?id=` | `DELETE /api/genres/{id}` |
| `GET /api/getCinemas` | `GET /api/cinemas` |
| `GET /api/getCinemaById?id=` | `GET /api/cinemas/{id}` |
| `GET /api/getCities` | `GET /api/cinemas/cities` |
| `GET /api/getCinemasByCity?city=&movieTitle=` | `GET /api/cinemas?city=&movieTitle=` |
| `POST /api/createCinema` | `POST /api/cinemas` |
| `PUT /api/updateCinema?id=` | `PUT /api/cinemas/{id}` |
| `DELETE /api/deleteCinema?id=` | `DELETE /api/cinemas/{id}` |
| `GET /api/getRooms?cinemaId=` | `GET /api/rooms?cinemaId=` |
| `GET /api/getRoomById?id=` | `GET /api/rooms/{id}` |
| `POST /api/createRoom` | `POST /api/rooms` |
| `PUT /api/updateRoom?id=` | `PUT /api/rooms/{id}` |
| `DELETE /api/deleteRoom?id=` | `DELETE /api/rooms/{id}` |
| `GET /api/getSeatsByRoomId?roomId=` | `GET /api/rooms/{roomId}/seats` |
| `GET /api/getSeatById?id=` | `GET /api/seats/{id}` |
| `POST /api/createSeat` | `POST /api/rooms/{roomId}/seats` |
| `PUT /api/updateSeat?id=` | `PUT /api/seats/{id}` |
| `DELETE /api/deleteSeat?id=` | `DELETE /api/seats/{id}` |
| `GET /api/getShowtimes?movieId=` | `GET /api/showtimes?movieId=` |
| `GET /api/getShowtimeById?id=` | `GET /api/showtimes/{id}` |
| `GET /api/searchShowtimes?city=&cinema=&date=&movieTitle=` | `GET /api/showtimes?city=&cinema=&date=&movieTitle=` |
| `GET /api/getSeatsByShowtime?showtimeId=&sessionId=` | `GET /api/showtimes/{showtimeId}/seats?sessionId=` |
| `POST /api/holdSeats?showtimeId=` | `POST /api/showtimes/{showtimeId}/seat-holds` (201) |
| `POST /api/releaseSeats?showtimeId=` | `DELETE /api/showtimes/{showtimeId}/seat-holds?seatIds=&sessionId=` (204) |
| `POST /api/createShowtime` | `POST /api/showtimes` |
| `PUT /api/updateShowtime?id=` | `PUT /api/showtimes/{id}` |
| `DELETE /api/deleteShowtime?id=` | `DELETE /api/showtimes/{id}` |

Đã bị xoá (không còn alias): `POST /api/confirmSeats`.
Chi tiết kế hoạch chuyển đổi: `docs/api/movie-service-restful-migration.md`.

## 4. Provider API – `user-service`

### 4.1. Lấy hồ sơ theo tài khoản đăng nhập

```http
GET /api/users/internal/profiles/by-auth-user/{authUserId}
X-Internal-Api-Key: <key>
```

`200 OK`: `{ "id": 47, "fullName": "...", ... }`

| Mã | Khi nào |
| --- | --- |
| `200` | Tìm thấy hồ sơ |
| `404` | Tài khoản chưa có hồ sơ |
| `401` / `403` | Sai hoặc thiếu key nội bộ |

## 5. Consumer API – `booking-service`

### 5.1. Tạo đơn đặt vé

```http
POST /api/bookings
Authorization: Bearer <JWT>
Content-Type: application/json

{
  "userId": 47,
  "showtimeId": 5401,
  "seatIds": [5132],
  "sessionId": "kt2-...",
  "requestId": "kt2-c2-1760000000"
}
```

`201 Created`

```json
{
  "bookingId": 237,
  "userId": 47,
  "showtimeId": 5401,
  "seatIds": [5132],
  "amount": 90000,
  "status": "PENDING",
  "holdUntil": "2026-11-22T20:15:00+07:00"
}
```

`amount` và `holdUntil` là dữ liệu Provider trả về, không do `booking-service` tự tính.
`requestId` chống tạo trùng khi client gửi lại.

| Mã | Khi nào | Mã lỗi |
| --- | --- | --- |
| `201` | Tạo đơn và giữ ghế thành công | – |
| `400` | Thiếu trường, `seatIds` rỗng, sai kiểu | `INVALID_REQUEST` |
| `401` | Thiếu hoặc sai JWT | – |
| `403` | Không có quyền với tài nguyên | – |
| `404` | Provider báo không có suất chiếu / hồ sơ | `SHOWTIME_NOT_FOUND`, `USER_NOT_FOUND` |
| `409` | Ghế đã bị giữ hoặc đã bán | `SEAT_ALREADY_BOOKED` |
| `503` | Provider không kết nối được, timeout, hoặc hết instance | `SERVICE_UNAVAILABLE` |

### 5.2. Đọc lại đơn

```http
GET /api/bookings/{bookingId}
Authorization: Bearer <JWT>
```

`200 OK` trả cùng cấu trúc `BookingResponse`; `403` nếu không phải chủ đơn; `404` nếu không có đơn.

## 6. Quy tắc xử lý phía Consumer

| Tình huống | Cách phát hiện | Kết quả trả cho client |
| --- | --- | --- |
| Provider trả `404` | `HttpClientErrorException.NotFound` | `404` + mã lỗi nghiệp vụ |
| Provider không kết nối được | `ResourceAccessException` | `503 SERVICE_UNAVAILABLE` |
| Provider timeout | connect 2 giây, read 3 giây | `503 SERVICE_UNAVAILABLE` |
| Provider hết instance trong Registry | `IllegalStateException` từ LoadBalancer | `503 SERVICE_UNAVAILABLE` |
| Provider trả `409` | `HttpClientErrorException.Conflict` | `409 SEAT_ALREADY_BOOKED` |
| Dữ liệu đầu vào sai | Bean Validation | `400 INVALID_REQUEST` |
| Provider trả body thiếu trường | kiểm tra `null` sau khi gọi | `400` hoặc `503`, không lưu đơn rác |

## 7. Bất biến của quy trình

1. `booking-service` chỉ đọc/ghi bảng `booking`, `booking_seat`; không `SELECT` bảng của `movie-service` hay `user-service`.
2. Đơn chỉ được lưu khi `user-service` trả hồ sơ hợp lệ và `movie-service` xác nhận giữ đủ ghế.
3. Nếu giữ ghế xong mà bước sau lỗi, Consumer gọi API nhả ghế để bù trừ.
4. Không trả stack trace, `Connection refused`, tên lớp Java hay chi tiết database ra client.
