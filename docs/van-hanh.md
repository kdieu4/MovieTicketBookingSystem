# Tài liệu vận hành — Hệ thống bán vé xem phim (MTBS)

## 0. Thông tin tài liệu

| Mục                  | Nội dung                                                                 |
| -------------------- | ------------------------------------------------------------------------ |
| Tên tài liệu         | Tài liệu vận hành hệ thống bán vé xem phim                               |
| Phiên bản            | 1.0                                                                      |
| Ngày lập             | 26-11-2026                                                               |
| Phạm vi              | Khởi động, giám sát, xử lý sự cố, sao lưu và phát hành toàn hệ thống     |
| Đối tượng đọc        | Kỹ sư vận hành, trực on-call, thành viên phát triển                     |
| Tài liệu liên quan   | [Thiết kế hệ thống](SystemDesignDocument.md), [Kiểm thử tích hợp](testing/integration-test.md), [Hợp đồng API](api/api-contract.md) |

Tài liệu mô tả hệ thống **đang có trong repo**, không mô tả thiết kế mong muốn.
Khi mã nguồn thay đổi, cập nhật lại tài liệu này trong cùng đợt.

---

## 1. Tổng quan

Hệ thống gồm 7 Spring Boot service, 1 frontend Next.js và 3 hạ tầng phụ trợ:

- **Supabase Postgres** (managed, nằm ngoài container): dữ liệu nghiệp vụ.
- **Redis**: refresh token, blacklist JWT sau logout.
- **RabbitMQ**: sự kiện bất đồng bộ giữa booking, payment, movie.

Chạy bằng một file `docker-compose.yaml` duy nhất (10 container: Eureka, Redis,
RabbitMQ, Gateway, Auth, User, Booking, Payment, 2 instance Movie). Khi phát triển
trên máy, có thể chỉ dựng hạ tầng rồi chạy service bằng IDE:

```bash
docker compose up -d redis rabbitmq   # hạ tầng cho service chạy ngoài Docker
```

Frontend **không nằm trong** cả hai cách trên, luôn chạy riêng bằng npm.

### 1.1 Sơ đồ thành phần

```mermaid
flowchart LR
    FE["Frontend Next.js :3000"] --> GW["api-gateway :8080"]
    GW --> AUTH["auth-service :8085"]
    GW --> USER["user-service :8081"]
    GW --> BOOK["booking-service :8082"]
    GW --> MOV["movie-service :8083 / :8093"]
    GW --> PAY["payment-service :8084"]

    AUTH --> REDIS[("Redis :6379")]
    GW --> REDIS
    AUTH --> DB[("Supabase Postgres")]
    USER --> DB
    BOOK --> DB
    MOV --> DB
    PAY --> DB

    BOOK --> MQ[("RabbitMQ :5672")]
    PAY --> MQ
    MOV --> MQ

    AUTH -. "đăng ký" .-> EUR["eureka-server :8761"]
    GW -. "đăng ký" .-> EUR
    BOOK -. "đăng ký" .-> EUR
    MOV -. "đăng ký" .-> EUR
    PAY -. "đăng ký" .-> EUR
    USER -. "đăng ký" .-> EUR

    PAY --> VNPAY["VNPay / MoMo sandbox"]
```

### 1.2 Nguyên tắc vận hành

- Database là dịch vụ managed: xoá container **không** mất dữ liệu nghiệp vụ.
- Redis và RabbitMQ trong TH8 dùng named volume (`redis-data`, `rabbitmq-data`); `docker compose down -v` sẽ xoá sạch hai volume này.
- Các service không gọi nhau bằng địa chỉ cố định mà qua Eureka + LoadBalancer (`lb://ten-service`).
- Chỉ API Gateway mở ra ngoài; các service backend **không publish cổng ra host** — cổng ở bảng trên là cổng app listen *bên trong* container, dùng cho Docker network và Eureka.
- Cần gọi thẳng từng service từ máy host (Postman, `curl /actuator/health` riêng) thì bật file opt-in:
  `docker compose -f docker-compose.yaml -f docker-compose.debug-ports.yml up -d` → mở 6 cổng
  8081/8082/8083/8084/8085/8093 bind `127.0.0.1` (chỉ máy này vào được). Tắt bằng đúng cặp `-f` đó
  rồi `docker compose up -d`. Lưu ý: sửa `docker-compose.yaml` không tự đổi container đang chạy —
  phải recreate thì cổng mới biến mất.

---

## 2. Thành phần, cổng, phụ thuộc

| Thành phần | Cổng | Phụ thuộc bắt buộc | Health check | Log |
| --- | --- | --- | --- | --- |
| `eureka-server` | 8761 | — | `GET /actuator/health` | `.run/eureka-server.log` |
| `api-gateway` | 8080 | Eureka, Redis | `GET /actuator/health` | `.run/api-gateway.log` |
| `user-service` | 8081 | Eureka, Postgres | `GET /actuator/health` | `.run/user-service.log` |
| `booking-service` | 8082 | Eureka, Postgres, RabbitMQ, user-service, movie-service | `GET /actuator/health` | `.run/booking-service.log` |
| `movie-service` | 8083 (mặc định), thêm 8093 khi bật profile `ha` (TH7) | Eureka, Postgres, RabbitMQ | `GET /actuator/health` | `.run/movie-service.log` (instance 2 chỉ có khi bật profile `ha`) |
| `payment-service` | 8084 | Eureka, Postgres, RabbitMQ, booking-service | `GET /actuator/health` | `.run/payment-service.log` |
| `auth-service` | 8085 | Eureka, Postgres, Redis, user-service | `GET /actuator/health` | `.run/auth-service.log` |
| `frontend` | 3000 | API Gateway (qua `NEXT_PUBLIC_*` / proxy route) | `GET /` | terminal / process manager |
| Redis | 6379 | — | `redis-cli ping` | `docker logs` |
| RabbitMQ | 5672, UI 15672 | — | `rabbitmq-diagnostics -q ping` | `docker logs` |
| Supabase Postgres | 6543 (pooler) | — | kết nối TCP + TLS | Supabase Dashboard |

Lưu ý:

- `docker-compose.yaml` publish Redis 6379 và RabbitMQ 5672/15672 ra host, nên service
  chạy ngoài Docker (IDE) vẫn kết nối được; RabbitMQ UI ở http://localhost:15672.
- Nếu publish cổng backend (file debug), bind `127.0.0.1` chứ không `0.0.0.0` — máy khác trong
  WiFi không vào được payment/booking/user.
- Trùng cổng với project khác: các cổng `8081-8085/8093` chỉ bị giữ khi bật file debug; stack
  `ttcsn` (project mới) không publish backend nên hai bên chạy song song được.
- Instance thứ hai `movie-service-2` (cùng Service ID, `SERVER_PORT=8093`) nằm trong profile `ha` của
  compose. Demo thường (TH6, TH8, KT2.2) chạy `docker compose up -d` — chỉ 1 instance. TH7 cần 2
  instance để kiểm tra LoadBalancer nên chạy `docker compose --profile ha up -d`. Cả hai instance
  chạy scheduler riêng.
- Tất cả service Spring chỉ mở `health,info` của Actuator, `show-details=never`.

### 2.1 Bảng route của API Gateway

| Path | Đích |
| --- | --- |
| `/auth/**`, `/ticket/**`, `/users/**` | `auth-service` |
| `/api/users/**` | `user-service` |
| `/api/bookings/**` | `booking-service` |
| `/api/v1/**` | `payment-service` |
| `/api/**` (còn lại) | `movie-service` |

`/api/**` của movie-service khai báo `order: 100` để luôn khớp sau các route cụ thể.
CORS của Gateway hiện chỉ cho `http://localhost:3000`, `:3001`, `:3100`.

---

## 3. Yêu cầu môi trường

| Thành phần | Yêu cầu | Ghi chú |
| --- | --- | --- |
| JDK | 21 | Image chạy `eclipse-temurin:21-jre`; các service khai báo target 17 hoặc 21 |
| Maven | 3.9+ | Cần để build jar trước khi build image; một số service có `mvnw` |
| Docker | Engine + Compose v2 | Bắt buộc cho Redis/RabbitMQ và cho TH8 |
| Node.js | 20 LTS trở lên | Next.js 15 |
| Mạng | Ra Internet tới Supabase và cổng thanh toán | VNPay cần URL public nếu muốn nhận IPN/return thật |
| RAM | Tính theo số container | Mỗi JVM dùng tối đa 75% RAM container (`-XX:MaxRAMPercentage=75`); TH8 có 8 JVM và 10 container |

---

## 4. Cấu hình

### 4.1 Backend — file `.env` ở thư mục gốc

Mẫu nằm ở `.env.example`. Sao chép thành `.env` rồi điền giá trị thật. `.env` đã bị gitignore.

| Biến | Dùng ở | Bắt buộc | Nếu thiếu |
| --- | --- | --- | --- |
| `DB_URL` | Tất cả service dùng Postgres | Nên đặt | Dùng URL Supabase hard-code trong `application.properties` |
| `DB_USERNAME`, `DB_PASSWORD` | Tất cả service dùng Postgres | Có | Không kết nối được DB |
| `JWT_SECRET` | auth, user, booking, movie, payment | Có khi chạy thật | Dùng secret dev mặc định trong mã nguồn |
| `USER_SERVICE_INTERNAL_API_KEY` | auth, user, booking, movie | Có khi chạy thật | auth-service không khởi động; các service khác dùng `dev-only-internal-key` |
| `MOVIE_SERVICE_INTERNAL_API_KEY` | movie (tùy chọn) | Không | Fallback về `USER_SERVICE_INTERNAL_API_KEY` |
| `RABBITMQ_HOST`, `RABBITMQ_PORT`, `RABBITMQ_USERNAME`, `RABBITMQ_PASSWORD` | booking, movie, payment | Không (mặc định `localhost:5672`, `guest/guest`) | Trong TH8 compose tự đặt `RABBITMQ_HOST=rabbitmq` |
| `REDIS_HOST`, `REDIS_PORT` | auth, gateway | Không (mặc định `localhost:6379`) | TH8 compose đặt `REDIS_HOST=redis` |
| `EUREKA_URL` | Tất cả service Spring | Không (mặc định `http://localhost:8761/eureka/`) | TH8 compose đặt `http://eureka-server:8761/eureka/` |
| `SERVER_PORT` | movie-service | Không (mặc định 8083) | Dùng để chạy instance thứ hai |
| `TMDB_TOKEN` | movie-service | Không | Không có điểm/review TMDB |
| `VNP_TMN_CODE`, `VNP_HASH_SECRET` | payment-service | Có | payment-service không khởi động (placeholder không phân giải) |
| `VNPAY_RETURN_URL` | payment-service | Có khi chạy thật | Mặc định `http://localhost:8084/api/v1/vnpay/return` |
| `VNPAY_FRONTEND_RETURN_URL` | payment-service | Có khi chạy thật | Mặc định `http://localhost:3000/payment/return` |
| `MOMO_ACCESS_KEY`, `MOMO_SECRET_KEY` | payment-service | Có | payment-service không khởi động (placeholder không phân giải) |
| `BANK_ID`, `ACCOUNT_NO`, `ACCOUNT_NAME` | payment-service (VietQR) | Có | payment-service không khởi động (placeholder không phân giải) |
| `USER_SERVICE_BASE_URL` | auth-service | Không (mặc định `http://localhost:8081`) | TH8 compose đặt `http://user-service:8081` |
| `BOOKING_SERVICE_BASE_URL` | payment-service | Không (mặc định `http://localhost:8082`) | TH8 compose đặt `http://booking-service:8082` |

Điểm cần kiểm tra trước khi chạy thật:

- `JWT_SECRET` **phải giống nhau** ở auth, user, booking, movie, payment. Lệch một service là token hợp lệ ở nơi này nhưng 401 ở nơi khác.
- `USER_SERVICE_INTERNAL_API_KEY` phải giống nhau ở các service gọi API nội bộ.
- Thiếu `DB_URL`/`JWT_SECRET` thì hệ thống **vẫn khởi động** bằng giá trị dev mặc định. Đây là lỗi cấu hình âm thầm, không có cảnh báo.
- `spring.jpa.show-sql=true` đang bật ở hầu hết service: log rất nhiều, nên tắt khi chạy thật (hiện chưa có biến môi trường cho cờ này).

### 4.2 Frontend — `frontend/.env.local`

| Biến | Loại | Ghi chú |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Build-time | Được nhúng vào bundle lúc `next build`; đổi phải build lại |
| `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_AUTH_API_URL` | Build-time | Tương tự |
| `AUTH_SERVICE_URL` | Runtime (server) | Dùng trong `app/api/**` route |
| `BOOKING_SERVICE_URL` | Runtime (server) | Dùng trong route proxy booking |
| `PAYMENT_SERVICE_URL` | Runtime (server) | Dùng trong route proxy thanh toán |
| `USER_SERVICE_URL`, `USER_SERVICE_INTERNAL_API_KEY` | Runtime (server) | Dùng cho `/api/profile` |
| `SMTP_USER`, `SMTP_PASS`, `SUPPORT_TO_EMAIL` | Runtime (server) | Form hỗ trợ gửi mail qua Gmail; thiếu thì trả 500 "Hệ thống chưa được cấu hình gửi email" |

Frontend có các route `app/api/**` làm proxy server-side sang backend. Vì vậy biến
`*_SERVICE_URL` (không có tiền tố `NEXT_PUBLIC_`) chỉ cần đúng trên server chạy Next,
không lộ ra trình duyệt.

### 4.3 Quy tắc secret

- Không commit `.env`, `.env.local`, token thật, mật khẩu Supabase hay khóa VNPay/MoMo.
- Đổi `JWT_SECRET`: toàn bộ access token cũ mất hiệu lực. Refresh token vẫn dùng được
  nếu Redis còn dữ liệu (ký bằng `jwt.refreshKey` cố định), nên muốn thu hồi hoàn toàn
  phải xoá refresh token trong Redis hoặc đổi `refreshKey` — hiện `refreshKey` chưa đọc
  từ biến môi trường.
- `resetKey` cũng đang cố định trong file cấu hình. Cần chuyển sang biến môi trường
  trước khi chạy thật (xem mục 14).
- RabbitMQ `guest/guest` và Redis không mật khẩu chỉ chấp nhận được trong mạng nội bộ
  dev/TH8. Không publish hai cổng này ra Internet.

---

## 5. Khởi động và dừng

### 5.1 Chạy dev: hạ tầng bằng Docker, service bằng IDE

```bash
# Dựng Redis + RabbitMQ (publish sẵn 6379, 5672, 15672 ra host)
docker compose up -d redis rabbitmq

# Sau đó chạy từng service trong IDE hoặc bằng Maven, ví dụ:
cd eureka-server && mvn spring-boot:run
```

Nạp `.env` ở thư mục gốc vào môi trường chạy (IDE thường có ô Environment variables,
hoặc `set -a; . .env; set +a` trước khi chạy `mvn`).

Lưu ý:

- Thứ tự chạy: Eureka trước, sau đó Gateway và các service còn lại.
- Redis publish cổng 6379 nhưng vẫn có volume `redis-data`; xoá container (`down -v`)
  mới mất refresh token.
- Muốn chạy toàn bộ trong Docker thì dùng mục 5.2.

### 5.2 Chạy toàn bộ bằng Docker Compose

Dockerfile chỉ copy jar đã build, **không** build trong image. Vì vậy phải build jar trước:

```bash
for s in eureka-server api-gateway auth-service user-service \
         movie-service booking-service payment-service; do
  (cd "$s" && mvn -q -DskipTests package) || exit 1
done

# Demo thường (TH6, TH8, KT2.2): 1 instance movie-service
docker compose up -d --build

# TH7 (Service Registry / LoadBalancer): bật thêm movie-service-2 qua profile ha
docker compose --profile ha up -d --build
docker compose ps
```

- Profile `ha` chỉ chứa `movie-service-2` (cổng 8093). Không truyền `--profile ha` thì service này
  không được tạo; muốn tắt riêng nó dùng `docker compose --profile ha stop movie-service-2`.
- Đang chạy stack mặc định mà cần TH7 thì bật thêm bằng `docker compose --profile ha up -d`
  (các service khác giữ nguyên, chỉ thêm `movie-service-2`).

- Lần đầu mất khoảng 2–3 phút vì health check có `start_period: 40s`, `retries: 12`.
- Mỗi service có `restart: unless-stopped`; máy reboot sẽ tự chạy lại container.
- `env_file: .env` được nạp cho các service ứng dụng; file `.env` phải nằm cùng thư mục compose.
- **Tối ưu boot cho máy dev (tuỳ chọn, không bật mặc định)**: `docker-compose.yaml` đặt
  `JAVA_TOOL_OPTIONS: ${JAVA_TOOL_OPTIONS:-}` nên mặc định các JVM chạy JIT đầy đủ (không giảm hiệu năng
  khi triển khai thật). Máy dev muốn khởi động nhanh hơn (~93s → ~62s cho cả stack) thì thêm vào
  `.env` (file local, **không commit**) hoặc truyền khi gọi compose:

  ```bash
  # trong .env: JAVA_TOOL_OPTIONS=-XX:TieredStopAtLevel=1 -XX:+UseSerialGC
  # hoặc inline:
  JAVA_TOOL_OPTIONS="-XX:TieredStopAtLevel=1 -XX:+UseSerialGC" docker compose up -d
  ```

  Cờ này chỉ nên dùng ở dev/demo: JIT chỉ chạy C1 và dùng SerialGC nên đổi lại được thời gian boot
  và RAM thấp hơn, nhưng throughput khi tải nặng sẽ thấp hơn JIT đầy đủ.
- **Giới hạn RAM từng container**: mỗi service có `mem_limit` riêng (đặt theo đỉnh RSS đo khi chạy
  KT2.2 01–02 + TH8 03, 05, nhân 1,3 và làm tròn lên 64MB): gateway 384m, eureka 384m,
  auth/user/booking/payment 448m, movie ×2 640m, frontend 256m, rabbitmq 256m, redis 64m.
  Heap JVM vẫn tính theo `-XX:MaxRAMPercentage=75` trong Dockerfile nên tự co theo `mem_limit`.
- Dừng nhưng giữ dữ liệu:

```bash
docker compose stop
# hoặc
docker compose down
```

- **Không** chạy `down -v` trừ khi muốn xoá Redis + RabbitMQ. Dữ liệu Supabase không bị ảnh hưởng.

### 5.3 Chạy frontend

```bash
cd frontend
npm ci
npm run dev          # http://localhost:3000

# Chạy production
npm run build
npm run start        # mặc định cổng 3000, đổi bằng: npm run start -- -p 3100
```

- `NEXT_PUBLIC_*` được nhúng lúc build. Sửa `.env.local` xong phải `npm run build` lại.
- Frontend production cần chạy thường trực (systemd, PM2, container riêng hoặc Vercel).
  Repo không có Dockerfile cho frontend.
- Khi đổi domain frontend, thêm origin đó vào `globalcors` của API Gateway, nếu không
  trình duyệt sẽ bị CORS.

### 5.4 Khởi động lại một service

Docker (không đổi code):

```bash
docker compose restart booking-service
docker logs -f --tail=200 ptpmhdv-booking-service
```

Docker (có đổi code):

```bash
(cd booking-service && mvn -q -DskipTests package)
docker compose up -d --build booking-service
```

### 5.5 Lần đầu chạy với database mới

- `auth-service` và `user-service` đặt `ddl-auto=update`: tự tạo/cập nhật bảng của mình.
- `movie-service`, `booking-service`, `payment-service` đặt `ddl-auto=none`: **không** tạo bảng.
  Repo không có script tạo schema cho các bảng này; database mới phải được khôi phục từ
  bản dump hoặc tạo bảng thủ công trước khi khởi động.
- Schema đang dùng:
  - `mtbs_auth`: bảng của auth-service (`users`, `roles`, `permissions`, `user_has_role`, ...).
  - Schema mặc định (thường là `public`): `users` (user-service), `movies`, `cinemas`,
    `rooms`, `seats`, `showtimes`, `showtime_seats`, `genres` (movie-service),
    `bookings`, `booking_details` (booking-service), `payments` (payment-service).
- Chạy seed phân quyền sau khi đã có tài khoản. `DB_URL` là JDBC URL nên **không**
  truyền trực tiếp cho `psql`; dùng Supabase SQL Editor hoặc connection string dạng
  `postgresql://...` (cổng trực tiếp 5432):

```bash
psql "postgresql://postgres.<project-ref>:<mat-khau>@<host>:5432/postgres" \
  -f docs/sql/2026-11-17-seed-role-staff.sql
```

Script này idempotent, nhưng phải đăng nhập lại để token mới có claim `roles`.
Không chạy được `ALTER TYPE ... ADD VALUE` trong transaction — script đã tách sẵn.

---

## 6. Kiểm tra sau khởi động

### 6.1 Checklist

| # | Việc cần kiểm tra | Kết quả mong đợi |
| --- | --- | --- |
| 1 | Health tất cả service | `{"status":"UP"}` |
| 2 | Eureka có đủ application | 6 tên service (Eureka không tự đăng ký), movie có 1 hoặc 2 instance |
| 3 | Gateway gọi được movie-service | `GET /api/showtimes` trả 200 |
| 4 | Đăng nhập được | `/auth/login` trả `accessToken` |
| 5 | RabbitMQ có đủ queue | 3 queue, có consumer |
| 6 | Redis phản hồi | `PONG` |
| 7 | Frontend mở được | HTTP 200 ở cổng 3000 |
| 8 | Log không có `ERROR` lặp lại | Chỉ cảnh báo đã biết |

### 6.2 Lệnh kiểm tra nhanh

```bash
# Health từng cổng (bỏ 8093 nếu chạy dev một instance movie-service)
for p in 8761 8080 8081 8082 8083 8093 8084 8085; do
  printf '%-5s ' "$p"
  curl -fsS "http://localhost:$p/actuator/health" || echo FAIL
done

# Danh sách service đã đăng ký Eureka
curl -fsS -H 'Accept: application/json' http://localhost:8761/eureka/apps \
  | jq -r '.applications.application[] | "\(.name): \(.instance | length) instance"'

# Smoke test qua Gateway
curl -fsS http://localhost:8080/api/showtimes | head -c 300

# Đăng nhập
curl -fsS -X POST http://localhost:8080/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"<email>","password":"<mat-khau>"}'

# RabbitMQ (dev)
docker exec movie_website_ttcsn-rabbitmq rabbitmq-diagnostics -q ping
docker exec movie_website_ttcsn-rabbitmq rabbitmqctl list_queues name messages consumers

# Redis (dev)
docker exec movie_website_ttcsn-redis redis-cli ping
```

Với TH8, tên container là `ptpmhdv-eureka-server`, `ptpmhdv-rabbitmq`, `ptpmhdv-redis`,
`ptpmhdv-api-gateway`, `ptpmhdv-auth-service`, `ptpmhdv-user-service`, `ptpmhdv-booking-service`,
`ptpmhdv-movie-service-1`, `ptpmhdv-movie-service-2`, `ptpmhdv-payment-service`.

---

## 7. Log và giám sát

### 7.1 Vị trí log

| Cách chạy | Lệnh xem log |
| --- | --- |
| Docker Compose | `docker logs -f --tail=200 ptpmhdv-<ten-service>` |
| Service chạy trong IDE | Xem cửa sổ Run/Console của IDE |

Các mẫu log nên theo dõi:

| Mẫu | Ý nghĩa |
| --- | --- |
| `Started ...Application in ...` | Service khởi động xong |
| `DiscoveryClient_...: registering service` | Đã đăng ký Eureka |
| `RabbitMQ unavailable` | movie-service không kết nối được broker (vẫn chạy tiếp) |
| `Đã chuyển ... booking quá hạn sang EXPIRED` | Job hết hạn giữ chỗ có việc |
| `Đã mở lại ... ghế quá hạn giữ` | Job dọn ghế có việc |
| `Chỉ xác nhận được x/y ghế` | Ghế đã bị nhả trước khi thanh toán xong |
| `Không trả được ghế của booking` | Gọi movie-service thất bại, scheduler sẽ xử lý lại |
| `Failed to publish PaymentCompletedEvent` | Sự kiện thanh toán không gửi được (rủi ro mất đồng bộ) |
| `Goi endpoint legacy movie-service: <METHOD> <path cu> -> dung <path moi>` | Còn client gọi URL RPC cũ ("alias legacy"). Không log token/body. Alias sẽ xoá ở giai đoạn 5 nên log này dùng để đo trước khi xoá |

### 7.2 Điểm quan sát

- Eureka Dashboard: `http://localhost:8761/`
- RabbitMQ Management (dev): `http://localhost:15672` (`guest/guest`)
- Swagger UI (movie, auth, booking, payment): `http://localhost:<port>/swagger-ui/index.html`
- Actuator chỉ mở `health,info`; **không** có metrics, tracing hay Prometheus.
  Muốn theo dõi tải thật phải bổ sung, hiện tại chỉ dựa vào log và health.

---

## 8. Tác vụ nền và lịch định kỳ

| Job | Service | Chu kỳ | Cấu hình | Việc làm |
| --- | --- | --- | --- | --- |
| Hết hạn giữ chỗ | booking-service | 60 giây, trễ lần đầu 20 giây | `booking.expiry.scan-interval-ms`, `booking.expiry.initial-delay-ms`, `booking.expiry.batch-size=200` | Booking `PENDING` quá `payment_expires_at` → `EXPIRED`, gọi movie-service nhả ghế |
| Dọn ghế HOLDING quá hạn | movie-service | 60 giây, trễ lần đầu 30 giây | `seat.cleanup.scan-interval-ms`, `seat.cleanup.initial-delay-ms` | Ghế `HOLDING` quá `hold_until` → `AVAILABLE` |
| Làm mới dữ liệu TMDB | movie-service | 24 giờ, trễ lần đầu 2 giây | hard-code trong `TmdbService` | Tải lại điểm/review phim |

Ghi chú:

- Job dọn ghế là `UPDATE` có điều kiện nên chạy trùng ở nhiều instance vẫn an toàn;
  job hết hạn giữ chỗ hiện chỉ có một instance booking-service.
- Profile `ha` (TH7) có 2 instance movie-service nên job TMDB chạy 2 lần/ngày.
- Thời gian giữ ghế là **10 phút** (`SEAT_HOLD_MINUTES = 10` trong `ShowtimeServiceImpl`).
  Giữ lại ghế (re-hold) sẽ đặt `hold_until` mới, tối đa 10 phút kể từ lần giữ gần nhất.
- Access token sống 24 giờ, refresh token 14 ngày (`jwt.expiryHour`, `jwt.expiryDay`).

### 8.1 Việc định kỳ đề xuất

| Tần suất | Việc |
| --- | --- |
| Hàng ngày | Xem log `ERROR`, kiểm tra health, kiểm tra queue tồn đọng |
| Hàng ngày | Đối soát payment `SUCCESS` nhưng booking chưa `PAID` (SQL ở mục 11.2) |
| Hàng tuần | Kiểm tra dung lượng Supabase, số ghế `HOLDING` quá hạn bất thường |
| Trước mỗi lần deploy | Sao lưu DB, build + chạy test, ghi lại phiên bản đang chạy |
| Khi đổi secret | Thu hồi token cũ, thông báo người dùng đăng nhập lại |

---

## 9. Luồng đặt vé — thanh toán (góc nhìn vận hành)

1. Người dùng chọn ghế; movie-service giữ ghế `HOLDING` 10 phút.
2. booking-service tạo booking `PENDING`, lưu `payment_expires_at`, phát
   `booking.created` lên `booking.exchange`.
3. payment-service nhận `booking.created`, tạo bản ghi `payments` trạng thái `PENDING`.
4. Người dùng thanh toán qua VNPay (hoặc endpoint mock khi kiểm thử).
5. VNPay gọi return/IPN; payment-service xác thực chữ ký, đối chiếu số tiền, cập nhật
   `payments` và phát `payment.completed`.
6. booking-service nhận `payment.completed`, chuyển booking sang `PAID`, phát `booking.paid`.
7. movie-service nhận `booking.paid`, chuyển ghế từ `HOLDING` sang `BOOKED`.

Các điểm dễ đứt và cách nhận biết:

| Điểm đứt | Triệu chứng | Kiểm tra |
| --- | --- | --- |
| RabbitMQ chết lúc tạo booking | Tạo booking trả lỗi 500 | `docker ps`, log booking-service |
| payment-service chết | Không có bản ghi `payments` cho booking | queue `booking.created.queue` tồn đọng |
| VNPay return/IPN không tới được | Tiền đã trừ nhưng booking vẫn `PENDING` | URL public, log `Received VNPay IPN`, bảng `payments` |
| Thanh toán thất bại | Booking vẫn `PENDING` tới khi job hết hạn chạy | `payments.status = FAILED`, sau đó booking `EXPIRED` |
| `payment.completed` bị mất | `payments = SUCCESS` nhưng `bookings = PENDING` | queue `payment.completed.queue`, log consumer |
| `booking.paid` bị mất | Booking `PAID` nhưng ghế vẫn `HOLDING` | queue `booking.paid.queue`, log `Chỉ xác nhận được` |

Lưu ý nghiệp vụ quan trọng:

- Thanh toán **thất bại không phát sự kiện**. Booking chỉ được dọn bởi job hết hạn sau
  tối đa khoảng 10 phút + 60 giây.
- VNPay `return` và `ipn` dùng chung logic xác nhận, có khoá `FOR UPDATE` và idempotent:
  callback lặp lại chỉ trả trạng thái đã lưu, không phát lại sự kiện. `return` xác nhận
  ngay khi người dùng quay lại trình duyệt (VNPay không gọi được IPN khi server chạy
  `localhost`); khi chạy thật nên coi IPN là kênh chốt trạng thái. Nếu cả hai đều không
  tới được, job hết hạn giữ chỗ sẽ dọn booking.
- `VNPAY_RETURN_URL` và `VNPAY_FRONTEND_RETURN_URL` mặc định là `localhost`, chỉ dùng
  được khi chạy local hoặc có tunnel.
- Endpoint kiểm thử thanh toán: `POST /api/v1/payments/mock` với body
  `{"bookingId": 1, "amount": 100000, "result": "SUCCESS"|"FAILED"}` và Bearer token
  của chủ booking. Chỉ dùng cho kiểm thử, không thay thế cổng thanh toán thật.
- RabbitMQ không có DLQ/retry: consumer lỗi sẽ nhận lại message (requeue mặc định),
  consumer chết lâu có thể làm queue phình. Không có job đối soát tự động.

---

## 10. Sự cố thường gặp

### 10.1 Service không khởi động

| Triệu chứng | Nguyên nhân | Xử lý |
| --- | --- | --- |
| `WARN: port ... already in use` | Process cũ còn sống | `ss -ltnp \| grep :8082`, kill PID rồi chạy lại service |
| `DOWN` / container `unhealthy` | Thiếu biến môi trường, lỗi DB, lỗi cấu hình | `docker logs --tail=50 ptpmhdv-<ten-service>` |
| `Connection refused` tới Supabase | Sai `DB_URL`/mạng/TLS | Kiểm tra `DB_URL` có `sslmode=require`; thử `psql "postgresql://...:5432/postgres" -c 'select 1'` |
| `password authentication failed` | Sai `DB_USERNAME`/`DB_PASSWORD` | Cập nhật `.env`, khởi động lại service |
| Docker build lỗi `COPY target/...jar` | Chưa build jar | Chạy vòng `mvn package` ở mục 5.2 |

### 10.2 Gateway trả 503

1. Kiểm tra service đích còn sống: `curl localhost:<port>/actuator/health`.
2. Kiểm tra Eureka: `curl -H 'Accept: application/json' localhost:8761/eureka/apps`.
3. Nếu Eureka còn instance chết: chờ 5 giây (eviction interval) hoặc khởi động lại service.
4. Trong Docker, kiểm tra `EUREKA_INSTANCE_PREFER_IP_ADDRESS=true` — thiếu cờ này
   Gateway có thể nhận hostname không phân giải được.

### 10.3 401/403 hàng loạt sau deploy

| Triệu chứng | Nguyên nhân | Xử lý |
| --- | --- | --- |
| Mọi request có token đều 401 | `JWT_SECRET` khác nhau giữa auth và service đích | Đồng bộ biến, restart toàn bộ service |
| Token cũ vẫn dùng được sau logout | Redis mất dữ liệu hoặc Gateway không đọc được Redis | Gateway fail-open có chủ ý; kiểm tra Redis, chấp nhận rủi ro trong thời gian ngắn |
| Ghi dữ liệu admin/staff trả 403 | Thiếu role trong `mtbs_auth` | Chạy seed SQL, đăng nhập lại |
| Refresh token 401 | Redis mất refresh token (container bị xoá) | Người dùng đăng nhập lại |

### 10.4 Booking và ghế sai trạng thái

| Triệu chứng | Nguyên nhân | Xử lý |
| --- | --- | --- |
| Booking `PENDING` quá 10 phút | Job hết hạn không chạy / giờ DB lệch | Xem log `Đã chuyển ... EXPIRED`; kiểm tra `payment_expires_at` |
| Ghế hiển thị trống nhưng DB còn `HOLDING` | Job dọn ghế chưa chạy | Đọc ghế vẫn đúng (ghế quá hạn coi như trống); chờ job hoặc restart movie-service |
| Booking `PAID` nhưng ghế `HOLDING` | Mất `booking.paid` | Kiểm tra queue `booking.paid.queue`; khởi động lại movie-service để nhận lại |
| `payments = SUCCESS`, `bookings = PENDING` | Mất `payment.completed` | Đối soát thủ công theo mục 11.3; không có tự động sửa |

Không tự ý sửa trạng thái ghế/booking bằng SQL khi chưa xác định nguyên nhân: có thể
tạo double-booking hoặc bán lại vé đã thanh toán.

### 10.5 Frontend

| Triệu chứng | Nguyên nhân | Xử lý |
| --- | --- | --- |
| CORS error | Origin chưa có trong `globalcors` của Gateway | Thêm origin, restart Gateway |
| Đổi `NEXT_PUBLIC_*` không có tác dụng | Biến được nhúng lúc build | `npm run build` lại |
| Trang thanh toán báo không tạo được payment | Thiếu `PAYMENT_SERVICE_URL` hoặc backend chết | Kiểm tra env server và log route `/api/payments/*` |
| Form hỗ trợ trả 500 | Thiếu `SMTP_*` | Điền Gmail App Password, không dùng mật khẩu thường |

### 10.6 RabbitMQ/Redis

| Triệu chứng | Ảnh hưởng | Xử lý |
| --- | --- | --- |
| RabbitMQ chết | Tạo booking lỗi (publish nằm trong transaction); payment không được tạo; không nhận được sự kiện | Khởi động broker, kiểm tra queue tồn đọng sau khi lên |
| RabbitMQ UI không mở ở TH8 | Cổng 15672 không publish | `docker exec ptpmhdv-rabbitmq rabbitmqctl list_queues` hoặc tạm thêm `ports` |
| Redis chết | Đăng nhập/refresh token lỗi; logout không blacklist (Gateway fail-open) | Khởi động Redis; người dùng đăng nhập lại |
| Queue phình | Consumer chết hoặc xử lý lỗi liên tục | Xem consumer trong RabbitMQ UI, đọc log consumer |

---

## 11. Dữ liệu và sao lưu

### 11.1 Nguyên tắc

- Supabase quản lý backup theo gói dịch vụ. Trước thay đổi schema/lớn, tạo backup thủ công
  từ Supabase Dashboard.
- Khi cần `pg_dump`, dùng kết nối trực tiếp/session (cổng 5432), **không** dùng
  transaction pooler 6543 — pooler không phù hợp cho dump/restore.
- `docker compose down -v` xoá `redis-data` và `rabbitmq-data`. Chỉ dùng khi chấp nhận
  mất refresh token và message đang chờ.
- `ddl-auto=update` có thể tự sửa bảng khi khởi động. Luôn backup trước khi deploy
  phiên bản có thay đổi entity.

### 11.2 Kiểm tra dữ liệu nhanh

```sql
-- Booking PENDING đã quá hạn giữ chỗ
select booking_id, status, payment_expires_at
from bookings
where status = 'PENDING' and payment_expires_at < now()
order by payment_expires_at;

-- Ghế còn HOLDING nhưng đã quá hạn
select showtime_id, count(*)
from showtime_seats
where status = 'HOLDING' and hold_until < now()
group by showtime_id;

-- Payment và booking lệch trạng thái
select p.id, p.booking_id, p.status as payment_status, b.status as booking_status
from payments p
join bookings b on b.booking_id = p.booking_id
where p.status = 'SUCCESS' and b.status <> 'PAID';
```

### 11.3 Đối soát thanh toán

Khi phát hiện `payments = SUCCESS` nhưng `bookings <> PAID`:

1. Xác nhận `payments` có đúng một bản ghi thành công cho booking.
2. Kiểm tra `payment.completed.queue` có message tồn đọng và consumer booking-service còn sống.
3. Nếu message đã mất, đây là sự cố cần xử lý thủ công: xác định booking, ghế, trạng thái
   thanh toán thật từ VNPay, rồi cập nhật theo quy trình được duyệt. Không chạy SQL hàng loạt.
4. Ghi lại sự cố và bổ sung job đối soát nếu tái diễn.

---

## 12. Bảo mật vận hành

| Hạng mục | Hiện trạng | Khuyến nghị |
| --- | --- | --- |
| JWT | Secret lấy từ `JWT_SECRET`, có fallback dev | Đặt secret thật, đủ dài, giống nhau toàn hệ thống |
| Refresh/reset key | Cố định trong `application-dev.yaml` | Chuyển sang biến môi trường |
| Actuator | Chỉ `health,info`, không lộ chi tiết | Giữ nguyên; không mở `env`, `heapdump` |
| Gateway CORS | Chỉ localhost | Thêm đúng domain production |
| RabbitMQ | `guest/guest`, không publish ở TH8 | Đổi tài khoản khi triển khai thật |
| Redis | Không mật khẩu, chỉ mạng nội bộ | Bật `requirepass` nếu mở rộng mạng |
| Supabase | TLS bắt buộc (`sslmode=require`) | Giữ nguyên; không tắt SSL |
| Cổng thanh toán | Khóa trong `.env` | Không log khóa; xoay định kỳ |
| Log | Có thể chứa email, mã đơn, `show-sql` | Không đưa log ra nơi công khai; tắt `show-sql` khi chạy thật |

---

## 13. Phát hành và rollback

### 13.1 Quy trình phát hành

1. Lấy code mới, xem `git log` và thay đổi cấu hình/DB.
2. Chạy test tối thiểu:
   ```bash
   for s in eureka-server api-gateway auth-service user-service \
            movie-service booking-service payment-service; do
     (cd "$s" && mvn -q test) || exit 1
   done
   (cd frontend && npm run lint && npm run build)
   ```
3. Sao lưu DB nếu có thay đổi entity/schema.
4. Build jar + `docker compose up -d --build`.
5. Kiểm tra mục 6, theo dõi log ít nhất 10 phút.

### 13.2 Rollback

- Image đặt tên theo service (`eureka-server`, `user-service`, ...), **không** có prefix/registry hay version theo commit.
  Rollback = checkout commit trước, build lại jar và `up -d --build` service bị lỗi.
- Thay đổi DB (do `ddl-auto=update` hoặc SQL tay) **không** tự rollback. Phải khôi phục
  từ backup hoặc viết script đảo ngược.
- Nếu lỗi do cấu hình, sửa `.env` rồi restart service; không cần build lại.

---

## 14. Hạn chế đã biết

Các điểm dưới đây là giới hạn thực tế của repo tại thời điểm viết tài liệu:

1. **Không có CI/CD**: `.github` chỉ có issue/PR template. Build và test làm thủ công.
2. **Không có migration tool**: không Flyway/Liquibase. `auth-service` và `user-service`
   dùng `ddl-auto=update`; ba service còn lại `ddl-auto=none` và không có script tạo bảng.
3. **Không có metrics/tracing**: chỉ Actuator health. Không có Prometheus/Grafana.
4. **Không có DLQ/retry cho RabbitMQ**: message lỗi được requeue; consumer chết lâu làm
   queue phình; không có job đối soát payment tự động.
5. **Không có version image**: rollback phải build lại từ commit cũ.
6. **Frontend không nằm trong compose**, không có Dockerfile, phải triển khai riêng.
7. **`refreshKey`/`resetKey` cố định trong file cấu hình**, không đọc từ môi trường.
8. **Cấu hình MoMo còn giá trị dev** (`localhost:3000`, `localhost:8000`); VietQR chỉ
   dựng ảnh QR từ `BANK_ID`/`ACCOUNT_NO`; chỉ VNPay có luồng hoàn chỉnh.
9. **CORS Gateway chỉ cho localhost**; phải sửa khi deploy domain thật.
10. **`show-sql=true`** ở hầu hết service; chưa có công tắc môi trường.
11. **Job TMDB chạy trên mọi instance movie-service**; TH8 gọi TMDB 2 lần/ngày.
12. **Không có cơ chế khoá/khởi động lại theo từng service ngoài Docker**; service chạy
    trong Docker thì restart lẻ bằng `docker compose restart <service>` như mục 5.4.

---

## Phụ lục A. Lệnh nhanh

```bash
# --- Hạ tầng cho dev ---
docker compose up -d redis rabbitmq
docker compose logs -f --tail=100 redis

# --- Toàn bộ stack ---
docker compose ps
docker compose logs -f --tail=200 ptpmhdv-booking-service
docker compose restart booking-service
docker compose up -d --build movie-service

# --- Health ---
for p in 8761 8080 8081 8082 8083 8084 8085; do
  printf '%-5s ' "$p"; curl -fsS "http://localhost:$p/actuator/health" || echo FAIL
done

# --- Eureka ---
curl -fsS -H 'Accept: application/json' http://localhost:8761/eureka/apps | jq .

# --- RabbitMQ (dev) ---
docker exec movie_website_ttcsn-rabbitmq rabbitmqctl list_queues name messages consumers
docker exec movie_website_ttcsn-rabbitmq rabbitmqctl list_bindings

# --- Redis (dev) ---
docker exec movie_website_ttcsn-redis redis-cli ping
docker exec movie_website_ttcsn-redis redis-cli --scan --pattern 'jwt:blacklist:*' | head
docker exec movie_website_ttcsn-redis redis-cli --scan --pattern 'RedisToken*' | head

# --- Frontend ---
cd frontend && npm ci && npm run dev
cd frontend && npm run build && npm run start

# --- Seed phân quyền ---
# DB_URL là JDBC URL; dùng Supabase SQL Editor hoặc psql với postgresql:// (cổng 5432)
psql "postgresql://postgres.<project-ref>:<mat-khau>@<host>:5432/postgres" \
  -f docs/sql/2026-11-17-seed-role-staff.sql
```
