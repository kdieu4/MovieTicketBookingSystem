# MovieTicketBookingSystem

## Tài liệu

- [Tài liệu vận hành](docs/van-hanh.md)
- [Thiết kế hệ thống](docs/SystemDesignDocument.md)
- [Đặc tả yêu cầu phần mềm](docs/SoftwareRequirementsSpecification.md)
- [Hợp đồng API](docs/api/api-contract.md)
- [Kiểm thử tích hợp](docs/testing/integration-test.md)

## Chạy nhanh (Docker Compose)

```bash
# Demo thường (TH6, TH8, KT2.2) — 1 instance movie-service
docker compose up -d --build

# TH7 (Service Registry / LoadBalancer) — bật thêm movie-service-2 qua profile ha
docker compose --profile ha up -d --build
```

Xem chi tiết cấu hình, cổng và cách kiểm tra ở [Tài liệu vận hành](docs/van-hanh.md).
