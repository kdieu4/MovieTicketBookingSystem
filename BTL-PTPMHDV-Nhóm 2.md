ĐẠI HỌC CÔNG NGHIỆP HÀ NỘI **TRƯỜNG CÔNG NGHỆ THÔNG TIN VÀ TRUYỀN THÔNG** 

SCHOOL OF INFORMATION HaUl& COMMUNICATIONS TECHNOLOGY **BÁO CÁO BTL HỌC PHẦN: PHÁT TRIỂN PHẦN MỀM HƯỚNG DỊCH VỤ ĐỀ TÀI: XÂY DỰNG WEBSITE QUẢN LÝ PHÒNG KHÁM THÔNG MINH** 

**Giảng viên hướng dẫn:** Th.S Hoàng Quang Huy **Sinh viên thực hiện:** Đào Đức Tâm 2023602015 Vũ Duy Việt 2023601997 Nguyễn Văn Phú 2023603379 Nguyễn Huy Khiên 2023603360 08 **Nhóm: Lớp – Khóa:** 20251IT6151001 – K18 

**Hà Nội, 2025** 

**Phát triển phần mềm hướng dịch vụ** 

# **LỜI NÓI ĐẦU** 

Trong bối cảnh Cách mạng công nghiệp 4.0, chuyển đổi số trong y tế đang trở thành xu hướng tất yếu nhằm nâng cao chất lượng khám chữa bệnh và tối ưu hóa quy trình vận hành. Các hệ thống quản lý phòng khám truyền thống (Monolithic) thường gặp nhiều hạn chế về khả năng mở rộng, khó khăn trong việc bảo trì và tích hợp các công nghệ mới. 

Nhận thức được vấn đề cấp thiết đó, nhóm nghiên cứu đã lựa chọn đề tài “Xây dựng Hệ thống Quản lý Phòng khám Thông minh (Smart Clinic Management System)” dựa trên kiến trúc Microservices. Đây là kiến trúc phần mềm hiện đại, cho phép chia nhỏ hệ thống lớn thành các dịch vụ độc lập, giúp tăng cường tính linh hoạt, khả năng chịu lỗi (Fault Tolerance) và dễ dàng mở rộng (Scalability). 

Mục tiêu của báo cáo là trình bày chi tiết kiến trúc và các dịch vụ mà hệ thống cung cấp. Dự án tập trung vào việc chia nhỏ hệ thống thành các dịch vụ độc lập như Quản lý Người dùng, Quản lý Hồ sơ, Quản lý Lịch hẹn, và Quản lý Dược phẩm,... Các dịch vụ này giao tiếp với nhau qua API, được quản lý và khám phá thông qua một hệ thống Gateway và Service Discovery. 

Quá trình thực hiện báo cáo được xây dựng dựa trên các nguyên tắc của kiến trúc Microservices, tập trung vào việc mô tả chi tiết các dịch vụ lõi và các yêu cầu kỹ thuật để đảm bảo hệ thống hoạt động hiệu quả, linh hoạt và dễ dàng mở rộng. Nhóm chúng em hy vọng báo cáo này sẽ là tài liệu tham khảo hữu ích cho việc triển khai các hệ thống tương tự. 

Tuy nhiên, trong quá trình thực hiện, nhóm không tránh khỏi những hạn chế và thiếu sót. Vì vậy, nhóm rất mong nhận được các ý kiến đóng góp và đánh giá từ thầy để hoàn thiện hơn sản phẩm của mình. 

Nhóm chúng em xin chân thành cảm ơn ! 

1 

**Phát triển phần mềm hướng dịch vụ** 

# **MỤC LỤC** 

|**DANH MỤC BẢNG BIỂU ......................................................................... 9**|
|---|
|**DANH MỤC HÌNH ẢNH ......................................................................... 10**|
|**CHƯƠNG 1. TỔNG QUAN VÀ CƠ SỞ LÝ THUYẾT ........................ 12**|
|1.1. Đặt vấn đề và Tổng quan dự án ........................................................... 12|
|1.2. Mục tiêu của dự án ............................................................................... 12|
|1.3. Ý nghĩa thực tiễn .................................................................................. 13|
|1.4. Đối tượng và Phạm vi nghiên cứu ....................................................... 13|
|1.4.1. Đối tượng sử dụng ....................................................................... 13|
|1.4.2. Phạm vi chức năng ....................................................................... 13|
|1.5. Cơ sở Lý thuyết và Công nghệ áp dụng ............................................... 13|
|1.5.1. Kiến trúc Microservices ............................................................... 13|
|1.5.2. Các công nghệ triển khai (Tech Stack) ........................................ 14|
|1.6 Thiết kế kiến trúc hệ thống đề xuất ....................................................... 15|
|1.7. Phương pháp thực hiện ........................................................................ 16|
|1.8. Kết cấu của báo cáo ............................................................................. 16|
|**CHƯƠNG 2. PHÂN TÍCH VÀ ĐẶC TẢ YÊU CẦU WEBSITE QUẢN**|
|**LÝ PHÒNG KHÁM THÔNG MINH ..................................................... 17**|
|2.1. Mô tả bài toán....................................................................................... 17|
|2.2. Đặc tả yêu cầu chức năng .................................................................... 17|
|2.2.1. Mô tả yêu cầu chức năng phía bệnh nhân .................................... 17|
|2.2.1.1. Mô tả yêu cầu chức năng đăng ký ....................................... 17|
|2.2.1.2. Mô tả yêu cầu chức năng đăng nhập ................................... 18|



2 

**Phát triển phần mềm hướng dịch vụ** 

|2.2.1.3. Mô tả yêu cầu chức năng quản lý lịch hẹn .......................... 20|
|---|
|2.2.1.4. Mô tả yêu cầu chức năng cập nhập thông tin ...................... 21|
|2.2.2. Mô tả yêu cầu chức năng phía bác sĩ ........................................... 22|
|2.2.2.1. Mô tả yêu cầu chức năng xem lịch sử khám bệnh nhân ...... 22|
|2.2.2.2. Mô tả yêu cầu chức năng xem lịch hẹn ............................... 24|
|2.2.2.3. Mô tả yêu cầu chức năng quản lý lịch hẹn .......................... 25|
|2.2.2.4. Mô tả yêu cầu chức năng “Kê đơn thuốc” ........................... 26|
|3.2.3. Mô tả yêu cầu chức năng phía Admin ......................................... 28|
|3.2.3.1. Mô tả yêu cầu chức năng quản lý bệnh nhân ...................... 28|
|3.2.3.2. Mô tả yêu cầu chức năng quản lý bác sĩ .............................. 29|
|3.2.3.3. Mô tả yêu cầu chức năng quản lý thuốc .............................. 30|
|3.2.3.4. Mô tả yêu cầu chức năng quản lý kho ................................. 32|
|3.2.3.5. Mô tả yêu cầu chức năng tạo hóa đơn bán thuốc ................ 34|
|3.2.3.6. Mô tả yêu cầu chức năng thanh toán ................................... 35|
|3.2.3.7. Mô tả yêu cầu chức năng xem thống kê lý do khám ........... 36|
|2.3. Đặc tả Yêu cầu Dữ liệu ........................................................................ 37|
|2.3.1. Người dùng & Hồ sơ (User & Profile Service) ........................... 37|
|2.3.2. Lịch hẹn & Khám chữa bệnh (Appointment Service) ................. 37|
|2.3.3. Dược & Kho (Pharmacy & Inventory Service) ........................... 38|
|2.3.4. Thanh toán (Payment Service) ..................................................... 38|
|2.4 Yêu cầu phi chức năng .......................................................................... 38|
|2.5. Mô Hình Hóa Chức Năng .................................................................... 39|
|2.5.1. Biểu đồ Use case tổng quan ......................................................... 39|



3 

**Phát triển phần mềm hướng dịch vụ** 

|2.5.2. Use case phía Patient ................................................................... 39|
|---|
|2.5.3. Use case phía Doctor ................................................................... 40|
|2.5.4. Use case phía Admin ................................................................... 41|
|**CHƯƠNG 3. THIẾT KẾ HỆ THỐNG ................................................... 43**|
|3.1. Thiết kế Cơ sở dữ liệu .......................................................................... 43|
|3.1.1. Nguyên tắc thiết kế ...................................................................... 43|
|3.1.2. Thiết kế chi tiết các lược đồ ......................................................... 43|
|3.1.3. Sơ đồ thực thể liên kết (ERD) ...................................................... 46|
|3.2. Thiết kế Backend ................................................................................. 49|
|3.2.1. User Service ................................................................................. 49|
|3.2.1.1. Tổng quan về User Service .................................................. 49|
|3.2.1.2. Mục tiêu & phạm vi ............................................................. 50|
|3.2.1.3. Luồng hoạt động trong kiến trúc Microservices.................. 50|
|3.2.1.4. Danh sách API ..................................................................... 51|
|3.2.1.5. Bảo mật & phân quyền ........................................................ 52|
|3.2.2. Profile Service .............................................................................. 52|
|3.2.2.1. Tổng quan về Profile Service .............................................. 52|
|3.2.2.2. Mục tiêu & phạm vi ............................................................. 53|
|3.2.2.3. Luồng hoạt động trong kiến trúc Microservices.................. 53|
|3.2.2.4. Danh sách API ..................................................................... 54|
|3.2.2.5. Bảo mật & phân quyền ........................................................ 54|
|3.2.3. Media Service .............................................................................. 55|
|3.2.3.1. Tổng quan về Media Service (MediaMS) ........................... 55|



4 

**Phát triển phần mềm hướng dịch vụ** 

|3.2.3.2. Mục tiêu & phạm vi ............................................................. 55|
|---|
|3.2.3.3. Luồng hoạt động trong kiến trúc Microservices.................. 55|
|3.2.3.4. Danh sách API ..................................................................... 56|
|3.2.1.5. Bảo mật & phân quyền ........................................................ 57|
|3.2.4. Appointment Service ................................................................... 58|
|3.2.4.1. Tổng quan về Appointment Service .................................... 58|
|3.2.4.2. Mục tiêu & phạm vi ............................................................. 58|
|3.2.4.3. Luồng hoạt động trong kiến trúc Microservices.................. 59|
|3.2.4.4. Danh sách API ..................................................................... 60|
|3.2.4.5. Bảo mật & phân quyền ........................................................ 62|
|3.2.5. Pharmacy Service (PharmacyMS) ............................................... 62|
|3.2.5.1. Tổng quan về Pharmacy Service ......................................... 62|
|3.2.5.2. Mục tiêu & phạm vi ............................................................. 62|
|3.2.5.3. Luồng hoạt động trong kiến trúc Microservices.................. 63|
|3.2.5.4. Danh sách API ..................................................................... 64|
|3.2.5.5. Bảo mật & phân quyền ........................................................ 67|
|3.2.6. Payment Service........................................................................... 67|
|3.2.6.1. Tổng quan về Payment Service ........................................... 67|
|3.2.6.2. Mục tiêu & phạm vi ............................................................. 68|
|3.2.6.3. Luồng hoạt động trong kiến trúc Microservices.................. 68|
|3.2.6.4. Danh sách API ..................................................................... 69|
|3.2.6.5. Bảo mật & phân quyền ........................................................ 70|
|3.2.7. Discovery Service (Eureka Server) ............................................. 70|



5 

**Phát triển phần mềm hướng dịch vụ** 

|3.2.7.1. Tổng quan về Discovery Service ......................................... 70|
|---|
|3.2.7.2. Mục tiêu & phạm vi ............................................................. 71|
|3.2.7.3. Luồng hoạt động .................................................................. 71|
|3.2.7.4. Dashboard Quản trị .............................................................. 72|
|3.2.7.5. Bảo mật & Triển khai .......................................................... 72|
|3.2.8. Gateway Service .......................................................................... 72|
|3.2.8.1. Tổng quan về Gateway Service ........................................... 72|
|3.2.8.3. Mục tiêu & phạm vi ............................................................. 73|
|3.2.8.4. Luồng hoạt động .................................................................. 73|
|3.2.8.5. Cấu hình Định tuyến (Routing Rules) ................................. 74|
|3.2.8.6. Cơ chế Bảo mật cốt lõi ........................................................ 75|
|3.2.8.7. Môi trường & Triển khai ..................................................... 76|
|3.2.9. Notification Service ..................................................................... 76|
|3.2.9.1. Tổng quan về Notification Service ...................................... 76|
|3.2.9.2. Mục tiêu & phạm vi ............................................................. 76|
|3.2.9.3. Luồng hoạt động (Event-Driven Architecture) ................... 77|
|3.2.9.4. Giao diện kết nối (Interface) ................................................ 77|
|3.2.9.5. Mô hình dữ liệu ................................................................... 78|
|3.2.9.6. Cấu hình kỹ thuật & Bảo mật .............................................. 78|
|3.2.10. Chatbot (Chatbot Service) ......................................................... 79|
|3.2.10.1. Tổng quan về Chatbot ........................................................ 79|
|3.2.10.3. Mục tiêu & phạm vi ........................................................... 79|
|3.2.10.4. Luồng hoạt động trong kiến trúc Microservices ............... 79|



6 

**Phát triển phần mềm hướng dịch vụ** 

|3.2.10.5. Danh sách API ................................................................... 80|
|---|
|3.2.10.6. Bảo mật & phân quyền ...................................................... 81|
|3.3. Thiết kế Frontend ................................................................................. 83|
|3.3.1. Giao diện trang chủ ...................................................................... 83|
|3.3.2. Giao diện đăng nhập .................................................................... 84|
|3.3.3. Giao diện đăng kí ......................................................................... 85|
|3.3.4. Các giao diện phía bệnh nhân ...................................................... 85|
|3.3.4.1. Giao diện trang tổng quan bệnh nhân .................................. 85|
|3.3.4.2. Giao diện hồ sơ bệnh nhân .................................................. 86|
|3.3.4.3. Giao diện xem danh sách bác sĩ của bệnh nhân .................. 87|
|3.3.4.4. Giao diện đặt lịch hẹn phía bệnh nhân ................................ 88|
|3.3.5. Các giao diện phía bác sĩ ............................................................. 89|
|3.3.5.1. Giao diện trang tổng quan phía bác sĩ ................................. 89|
|3.3.5.2. Giao diện hồ sơ bác sĩ .......................................................... 90|
|3.3.5.3. Giao diện xem danh sách bệnh nhân của bác sĩ .................. 90|
|3.3.5.4. Giao diện xem danh sách lịch hẹn của bác sĩ ...................... 91|
|3.3.5.5. Giao diện xem danh sách bệnh nhân khám của bác sĩ ........ 92|
|3.3.5.6. Giao diện xem báo cáo của bác sĩ........................................ 93|
|3.3.5.7. Giao diện xem danh sách thuốc của bác sĩ .......................... 93|
|3.3.6. Các giao diện phía Admin ........................................................... 94|
|3.3.6.1. Giao diện trang tổng quan Admin ....................................... 94|
|3.3.6.2. Giao diện xem thông tin bệnh nhân của admin ................... 95|
|3.3.6.3. Giao diên xem bác sĩ của admin .......................................... 96|



7 

**Phát triển phần mềm hướng dịch vụ** 

|3.3.6.4. Giao diện quản lý thuốc phía admin .................................... 97|
|---|
|3.3.6.5. Giao diện xác nhận thêm tài khoản bác sĩ của admin ......... 98|
|3.3.6.6. Giao diện quản lý kho thuốc của admin .............................. 99|
|3.3.6.7. Giao diện bán hàng phía admin ......................................... 101|
|**CHƯƠNG 4. CÀI ĐẶT KIỂM THỬ WEBSITE PHÒNG KHÁM**|
|**THÔNG MINH........................................................................................ 104**|
|4.1. Phần Cài đặt ....................................................................................... 104|
|4.1.1. Kiến trúc và Cấu trúc Mã Nguồn ............................................... 104|
|4.1.2. Chiến lược Cài đặt ..................................................................... 104|
|4.2. Phần kiểm thử chức năng ................................................................... 105|
|4.2.1.Kiểm thử chức năng đặt lịch hẹn ................................................ 105|
|4.2.2. Kiểm thử chức năng khám bệnh ................................................ 107|
|4.2.3 Kiểm thử chức năng bán hàng .................................................... 110|
|4.2.4 Kiểm thử chức năngQuản lý bệnh nhân (Admin)..................... 114|
|4.2.5. Kiểm thử chức năng Quản lí bác sĩ ............................................ 117|
|4.2.6. Kiểm thử chức năng quản lý tồn kho ......................................... 119|
|4.3. Kiểm Thử Hiệu Năng ......................................................................... 122|
|4.3.1. Các chỉ số ................................................................................... 122|
|4.3.2. Kết quả kiểm thử một số API .................................................... 123|
|4.3.3. Nhận Xét Trên Kết Quả Kiểm Thử ........................................... 124|
|**KẾT LUẬN VÀ KIẾN NGHỊ ................................................................ 126**|
|**TÀI LIỆU THAM KHẢO ...................................................................... 127**|



8 

**Phát triển phần mềm hướng dịch vụ** 

|**DANH MỤC BẢNG BIỂU**|
|---|
|Bảng 1.1 Các công nghệ triển khai (Tech Stack) ....................................... 15|
|Bảng 3.1 UserDB ........................................................................................ 43|
|Bảng 3.2 ProfileDB ..................................................................................... 44|
|Bảng 3.3 AppointmentDB ........................................................................... 45|
|Bảng 3.4 PharmacyDB ................................................................................ 46|
|Bảng 3.5 Danh sách API User Service ....................................................... 52|
|Bảng 3.6 Danh sách API Profile Service .................................................... 54|
|Bảng 3.7 Danh sách API Media Service ..................................................... 57|
|Bảng 3.8 Danh sách API Appointment ....................................................... 62|
|Bảng 3.9 Danh sách API Pharmacy ............................................................ 67|
|Bảng 3.10 Danh sách API Paymnt Service ................................................. 70|
|Bảng 3.11 Cấu hình Định tuyến Gateway Service ..................................... 75|
|Bảng 3.12 Giao diện kết nối NotificationMS ............................................. 78|
|Bảng 3.14 Danh sách API Chatbot Service ................................................ 81|
|Bảng 4.1 Kiểm thử chức năng đặt lịch hẹn ............................................... 107|
|Bảng 4.2 Kiểm thử chức năng khám bệnh ................................................ 110|
|Bảng 4.3 Kiểm thử chắc năng bán hàng ................................................... 114|
|Bảng 4.5 Kiểm thử chức năng Quản lí bác sĩ ........................................... 119|
|Bảng 4.6 Kiểm thử chức năng quản lý tồn kho ........................................ 122|



9 

**Phát triển phần mềm hướng dịch vụ** 

|**DANH MỤC HÌNH ẢNH**|
|---|
|Hình 2.1 Biểu đồ Use Case tổng quan ........................................................ 39|
|Hình 2.2 Use Case phía bệnh nhân và người chưa có tài khoản ................ 40|
|Hình 2.3 Use Case phía doctor.................................................................... 41|
|Hình 2.4 Use Case phía Admin ................................................................... 42|
|Hình 3.1 User Service ................................................................................. 47|
|Hình 3.2 Profile Service .............................................................................. 47|
|Hình 3.3 Appointment Service.................................................................... 48|
|Hình 3.4 Pharmacy Service ......................................................................... 48|
|Hình 3.5 Media Service .............................................................................. 49|
|Hình 3.6 Payment Service ........................................................................... 49|
|Hình 3.5 Luồng hoạt động tổng quát của hệ thống ..................................... 82|
|Hình 3.6 Giao diện trang chủ ...................................................................... 84|
|Hình 3.7 Giao diện đăng nhập .................................................................... 84|
|Hình 3.8. Giao diện đăng kí ........................................................................ 85|
|Hình 3.9 Giao diện trang tổng quan bệnh nhân .......................................... 86|
|Hình 3.10 Giao diện hồ sơ bệnh nhân ......................................................... 87|
|Hình 3.11 Giao diện xem danh sách bác sĩ phía bệnh nhân ....................... 88|
|Hình 3.12 Giao diện đặt lịch hẹn phía bệnh nhân ....................................... 88|
|Hình 3.13 Giao diện trang tổng quan phía bác sĩ ........................................ 89|
|Hình 3.14. Giao diện hồ sơ phía bác sĩ ....................................................... 90|
|Hình 3.15. Giao diện xem danh sách bệnh nhân phía bác sĩ ...................... 91|
|Hình 3.16 Giao diện xem danh sách lịch hẹn phía bác sĩ ........................... 91|



10 

**Phát triển phần mềm hướng dịch vụ** 

|Hình 3.17 Giao diện xem danh sách bệnh nhân đã khám phía bác sĩ......... 92|
|---|
|HÌnh 3.18 Giao diện xem báo cáo phía bác sĩ ............................................ 93|
|Hình 3.19 Giao diện xem danh sách thuốc phía bác sĩ ............................... 94|
|Hình 3.20 Giao diện trang tổng quan phía admin ....................................... 95|
|Hình 3.21 Giao diện xem bệnh nhân phía admin ....................................... 96|
|Hình 3.22 Giao diện xem bác sĩ phía admin ............................................... 96|
|Hình 3.23 Giao diện quản lý thuốc phía admin .......................................... 97|
|Hình 3.24 Giao diện xác nhận thêm tài khoản bác sĩ của admin ................ 98|
|Hình 3.25 Giao diện thêm tồn kho thuốc của admin .................................. 99|
|Hình 3.26 Giao diện xem danh sách thuốc trong kho phía admin ............ 100|
|Hình 3.27 Giao diện cập nhật thông tin kho thuốc phía admin ................ 101|
|Hình 3.28 Giao diện bán hàng .................................................................. 102|
|Hình 3.29 Giao diện tạo đơn thuốc ........................................................... 102|
|Hình 3.30. Giao diện thanh toán ............................................................... 103|
|Bảng 4.4 Kiểm thử chức năng quản lý bệnh nhân phía admin ................. 117|
|Hình 4.1 Kiểm thử hiệu nắng API GET|
|http://localhost:9000/appointment/get/2011 ............................................. 123|
|Hình 4.2 Kiểm thử hiệu nắng API GET|
|http://localhost:9000/profile/doctor/getAll ............................................... 123|
|Hình 4.3 Kiểm thử hiệu nắng API GET|
|http://localhost:9000/profile/doctor/getAll ............................................... 124|



11 

**Phát triển phần mềm hướng dịch vụ** 

# **CHƯƠNG 1. TỔNG QUAN VÀ CƠ SỞ LÝ THUYẾT** 

# **1.1. Đặt vấn đề và Tổng quan dự án** 

Trong kỷ nguyên chuyển đổi số, ngành y tế đang đối mặt với áp lực lớn về việc tối ưu hóa quy trình vận hành. Các hệ thống quản lý phòng khám truyền thống (thường được xây dựng theo kiến trúc nguyên khối - Monolithic) đang bộc lộ nhiều hạn chế: khó mở rộng khi lượng bệnh nhân tăng đột biến, rủi ro sập toàn bộ hệ thống khi một chức năng gặp lỗi, và khó khăn trong việc tích hợp các công nghệ mới. 

Xuất phát từ thực tế đó, đề tài “Xây dựng Hệ thống Quản lý Phòng khám Thông minh” được triển khai dựa trên kiến trúc Microservices. Thay vì xây dựng một khối phần mềm khổng lồ, hệ thống được phân rã thành các dịch vụ độc lập như: User Service (Quản lý định danh), Appointment Service (Quản lý lịch hẹn), Pharmacy Service (Quản lý dược phẩm)... Các dịch vụ này giao tiếp linh hoạt qua API và Message Broker, được điều phối bởi hệ thống API Gateway và Service Discovery. 

Dự án không chỉ giải quyết bài toán nghiệp vụ hiện tại của các phòng khám (đặt lịch, quản lý hồ sơ, kho thuốc) mà còn tạo ra một nền tảng hạ tầng linh hoạt, sẵn sàng tích hợp các công nghệ y tế thông minh (AI chẩn đoán, Chatbot tư vấn) trong tương lai. 

**1.2. Mục tiêu của dự án** 

Xây dựng một nền tảng phần mềm y tế hiện đại, đảm bảo tính sẵn sàng cao, khả năng chịu lỗi tốt và dễ dàng mở rộng để đáp ứng nhu cầu khám chữa bệnh ngày càng cao. 

- Kiến trúc hệ thống: Phân tách thành công các nghiệp vụ cốt lõi thành các Microservices độc lập (User, Profile, Appointment, Pharmacy, Inventory, Payment). 

- Trải nghiệm người dùng: Cung cấp giao diện trực quan, đa nền tảng cho Bệnh nhân (đặt lịch, xem bệnh án), Bác sĩ (quản lý lịch khám, kê đơn) và Quản trị viên. 

- An toàn dữ liệu: Áp dụng cơ chế xác thực và phân quyền tập trung (OAuth2/JWT) để bảo vệ thông tin nhạy cảm của bệnh nhân. 

12 

**Phát triển phần mềm hướng dịch vụ** 

- Tự động hóa quy trình: Tích hợp thanh toán điện tử (MoMo) và hệ thống thông báo tự động (Email nhắc lịch), giảm thiểu thao tác thủ công. 

# **1.3. Ý nghĩa thực tiễn** 

- Đối với Bệnh nhân: Giảm thiểu thời gian chờ đợi, chủ động trong việc đặt lịch và dễ dàng tra cứu hồ sơ sức khỏe trọn đời. 

- Đối với Phòng khám: Tối ưu hóa nguồn lực nhân sự, kiểm soát chặt chẽ kho dược phẩm, giảm thất thoát doanh thu và nâng cao uy tín dịch vụ. 

- Về mặt công nghệ: Dự án là minh chứng thực tiễn cho việc áp dụng kiến trúc Microservices vào các bài toán phức tạp, thay thế cho tư duy lập trình nguyên khối cũ kỹ. 

# **1.4. Đối tượng và Phạm vi nghiên cứu** 

# **1.4.1. Đối tượng sử dụng** 

- Bệnh nhân (Patient): Đăng ký tài khoản, tìm kiếm bác sĩ, đặt/hủy lịch hẹn, xem kết quả khám và lịch sử đơn thuốc. 

- Bác sĩ (Doctor): Quản lý lịch làm việc, tiếp nhận ca khám, chẩn đoán bệnh, kê đơn thuốc điện tử. 

- Quản trị viên (Admin): Quản lý nhân sự, quản lý danh mục thuốc, nhập/xuất kho và xem báo cáo doanh thu. 

# **1.4.2. Phạm vi chức năng** 

Hệ thống tập trung vào các quy trình: Quản lý định danh, Quản lý hồ sơ y tế, Quy trình đặt lịch khám, Quản lý kho dược và bán thuốc, Tích hợp thanh toán và Thông báo. 

# **1.5. Cơ sở Lý thuyết và Công nghệ áp dụng** 

Để giải quyết bài toán đặt ra, nhóm nghiên cứu đã lựa chọn các công nghệ và kiến trúc tiên tiến nhất hiện nay, đảm bảo tính ổn định và hiệu năng cao. 

# **1.5.1. Kiến trúc Microservices** 

- Microservices là kiến trúc phân chia một ứng dụng lớn thành tập hợp các dịch vụ nhỏ, độc lập về quy trình và dữ liệu (Database per Service). 

- Lý do lựa chọn cho dự án: 

13 

**Phát triển phần mềm hướng dịch vụ** 

+ Tính độc lập: Nếu dịch vụ Đặt lịch bị lỗi, dịch vụ Tra cứu thuốc vẫn hoạt động bình thường, không làm tê liệt toàn bộ phòng khám. 

+ Khả năng mở rộng: Vào mùa cao điểm dịch bệnh, ta có thể nhân bản (scale) riêng dịch vụ Đặt lịch để chịu tải mà không cần nâng cấp toàn bộ hệ thống. 

+ Công nghệ đa dạng: Các dịch vụ khác nhau có thể được tối ưu bằng các công nghệ khác nhau (ví dụ: Chatbot dùng Python AI, Backend nghiệp vụ dùng Java). 

# **1.5.2. Các công nghệ triển khai (Tech Stack)** 

|**Thành phần**|**Công nghệ sử dụng**|**Vai trò trong dự án**|
|---|---|---|
|Backend<br>Framework|Spring Boot 3|Xây dựng các RESTful API<br>cho từng Microservice.|
|Hệ sinh thái<br>Cloud|Spring Cloud|Cung cấp các mẫu thiết kế hệ<br>thống phân tán:<br>- Eureka: Định tuyến và khám<br>phá dịch vụ.<br>- API Gateway: Cổng bảo<br>mật và cân bằng tải.<br>- OpenFeign: Giao tiếp nội bộ<br>giữa các services.|
|Frontend|ReactJS + TypeScript|Xây dựng giao diện người<br>dùng<br>SPA<br>(Single<br>Page<br>Application) mượt mà, hạn<br>chế tải lại trang.|
|UI Library|Mantine UI / Tailwind|Tăng tốc độ thiết kế giao<br>diện, đảm bảo tính thẩm mỹ<br>và Responsive.|



14 

**Phát triển phần mềm hướng dịch vụ** 

|Database|MySQL|Lưu trữ dữ liệu quan hệ, áp<br>dụng mô hình mỗi Service<br>một Database riêng.|
|---|---|---|
|Message Broker|Apache Kafka|Xử lý các tác vụ bất đồng bộ<br>(Gửi email, cập nhật kho sau<br>khi thanh toán) để tăng hiệu<br>năng.|



_Bảng 1.1 Các công nghệ triển khai (Tech Stack)_ 

- **1.6 Thiết kế kiến trúc hệ thống đề xuất** 

Dựa trên lý thuyết Microservices, hệ thống Phòng Khám Thông Minh được thiết kế bao gồm các thành phần chức năng sau: 

- Dịch vụ Quản lý Người dùng (User Service): 

   - + Trng tâm xác thực và phân quyền (Authentication & Authorization). 

- + Cấp phát JWT Token, đảm bảo chỉ người dùng hợp lệ mới truy cập 

- được tài nguyên. 

   - + Tự động đồng bộ thông tin sang Profile Service khi có người dùng mới. 

- Dịch vụ Hồ sơ (Profile Service): 

   - + Tách biệt dữ liệu định danh (tài khoản) và dữ liệu nghiệp vụ(hồ sơ y tế). 

- + Quản lý thông tin chuyên sâu của Bác sĩ (chuyên khoa, bằng cấp) và 

- Bệnh nhân (tiền sử bệnh). 

- Dịch vụ Lịch hẹn (Appointment Service): 

+ Trái tim của hệ thống, xử lý logic đặt lịch phức tạp, tránh trùng lặp giờ khám. 

   - + Quản lý bệnh án điện tử (ApRecord) và liên kết với đơn thuốc. 

- Dịch vụ Nhà thuốc & Kho (Pharmacy & Inventory Service): 

- + Quản lý vòng đời của thuốc: Nhập kho tới Tồn kho tới Kê đơn tới Bán 

- ra tới Trừ kho. 

15 

**Phát triển phần mềm hướng dịch vụ** 

+ Cung cấp API cho bác sĩ tra cứu thuốc khi kê đơn. 

- Dịch vụ Tích hợp (Integration Layer): 

+ Payment Service: Tích hợp cổng thanh toán MoMo, xử lý giao dịch tài chính. 

+ Notification Service: Consumer lắng nghe sự kiện từ Kafka để gửi Email xác nhận/nhắc lịch. 

+ Media Service: Lưu trữ hình ảnh bệnh án, avatar người dùng. 

- Hạ tầng (Infrastructure): 

+ API Gateway: Điểm truy cập duy nhất, che giấu cấu trúc phức tạp bên trong của hệ thống. 

+ Eureka Server: Giúp các dịch vụ tự động tìm thấy nhau trong môi trường mạng biến động. 

# **1.7. Phương pháp thực hiện** 

Dự án tuân theo quy trình phát triển phần mềm linh hoạt (Agile/Scrum), chia làm các giai đoạn: 

   1. Phân tích yêu cầu và thiết kế kiến trúc tổng thể. 

   2. Phát triển Core Services (User, Profile, Appointment). 

   3. Phát triển các dịch vụ vệ tinh (Pharmacy, Payment, Notification). 

   4. Tích hợp Frontend và Backend. 

   5. Kiểm thử tích hợp (Integration Testing) và triển khai. 

- **1.8. Kết cấu của báo cáo** 

Báo cáo sẽ được chia thành các chương từ Phân tích và đặc tả yêu cầu Website quản lí phòng khám thông minh, Thiết kế giao diện Website quản lý phòng khám thông minh và cài đặt và kiểm thử Website, nhằm cung cấp cái nhìn tổng quát về quá trình thực hiện dự án. 

16 

**Phát triển phần mềm hướng dịch vụ** 

# **CHƯƠNG 2. PHÂN TÍCH VÀ ĐẶC TẢ YÊU CẦU WEBSITE QUẢN LÝ PHÒNG KHÁM THÔNG MINH** 

# **2.1. Mô tả bài toán** 

Hệ thống Quản lý Phòng khám Thông minh là một nền tảng phần mềm toàn diện, được xây dựng để giải quyết các thách thức trong vận hành phòng khám hiện đại. Hệ thống đóng vai trò trung tâm kết nối ba đối tượng chính: Bệnh nhân, Bác sĩ và Quản trị viên. 

- Quy trình nghiệp vụ tổng thể được mô tả như sau: 

+ Đối với Bệnh nhân: Hệ thống cung cấp khả năng tự phục vụ (Selfservice). Bệnh nhân có thể chủ động đăng ký tài khoản, tìm kiếm bác sĩ theo chuyên khoa, đặt lịch hẹn trực tuyến và theo dõi hồ sơ sức khỏe điện tử (EHR) cá nhân bao gồm lịch sử khám, đơn thuốc và kết quả xét nghiệm. 

+ Đối với Bác sĩ: Hệ thống cung cấp công cụ hỗ trợ chuyên môn (Clinical Decision Support). Bác sĩ quản lý lịch làm việc, tiếp nhận bệnh nhân theo hàng đợi, tra cứu tiền sử bệnh án, thực hiện chẩn đoán và kê đơn thuốc điện tử. 

+ Đối với Quản trị viên (Admin/Dược sĩ): Hệ thống cung cấp công cụ quản trị nguồn lực (ERP). Bao gồm quản lý danh mục thuốc, kiểm soát tồn kho dược phẩm (Inventory), quản lý hồ sơ nhân sự và báo cáo doanh thu. 

- Hệ thống bao gồm các tác nhân chính sau: 

+ Patient (Bệnh nhân): Người sử dụng dịch vụ khám chữa bệnh. 

- + Doctor (Bác sĩ): Người cung cấp dịch vụ chuyên môn. 

+ Admin (Quản trị viên/Dược sĩ): Người vận hành hệ thống, quản lý kho thuốc và thanh toán. 

- **2.2. Đặc tả yêu cầu chức năng** 

- **2.2.1. Mô tả yêu cầu chức năng phía bệnh nhân** 

- **2.2.1.1. Mô tả yêu cầu chức năng đăng ký** 

**1. Tên use case:** đăng kí 

**2. Mô tả vắn tắt:** Use case này cho phép người dùng thực hiện thao tác đăng 

17 

**Phát triển phần mềm hướng dịch vụ** 

ký tài khoản. 

# **3. Luồng sự kiện:** 

# **3.1. Luồng cơ bản:** 

3.1.1.Use case này bắt đầu khi khách hàng kích chuột vào “Đăng ký” trên trang đăng nhập. Hệ thống hiển thị các trường nhập dữ liệu đăng kí. 

3.1.2. Người dùng nhập họ tên, email và mật khẩu sau đó kích vào nút “Đăng ký”. Hệ thống sẽ kiểm tra thông tin đăng ký trong bảng USER và hiển thị “success”. Use case kết thúc. 

# **3.2. Luồng rẽ nhánh:** 

3.2.1. Tại bước 2 trong luồng cơ bản nếu người dùng nhập thông tin đăng kí không hợp lệ thì hệ thống sẽ hiển thị thông báo lỗi từng trường tương ứng và yêu cầu nhập lại. Người dùng cần nhập lại để tiếp tục 

3.2.2. Tại bước 2 trong luồng cơ bản người dùng chọn vào nút “Đăng ký”. Hệ thống kiểm tra tài khoản đã tồn tại, hệ thống sẽ hiển thị “user đã tồn tại trên hệ thống”. Người dùng cần nhập lại để tiếp tục 

Tại bất kỳ bước nào trong luồng cơ bản, nếu không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị một thông báo lỗi và use case kết thúc. 

# **4. Các yêu cầu đặc biệt:** 

- Các trường bắt buộc phải nhập. 

- Mật khẩu yêu cầu ít nhất 6 ký tự, tối thiểu 1 kí tự in hoa, tối thiểu 1 kí tự in thường, tối thiểu 1 kí tự số. 

# **5. Tiền điều kiện:** 

- Không có 

**6. Hậu điều kiện:** 

- Người dùng có một tài khoản hợp lệ trong bảng USER. 

**7. Điểm mở rộng:** 

- Không có 

**2.2.1.2. Mô tả yêu cầu chức năng đăng nhập** 

18 

**Phát triển phần mềm hướng dịch vụ** 

**1. Tên use case:** đăng nhập 

**2. Mô tả vắn tắt:** Use case này cho phép người dùng đăng nhập vào hệ thống với tài khoản đã có. 

**3. Luồng sự kiện:** 

**3.1. Luồng cơ bản:** 

3.1.1. Use case này bắt đầu khi người dùng truy cập vào hệ thống đặt lịch khám trực tuyến. Hệ thống hiển thị màn hình đăng nhập. 

3.1.2. Người dùng nhập email và mật khẩu vào các trường tương ứng rồi ấn nút “Đăng nhập”. Hệ thống sẽ kiểm tra thông tin đăng nhập trong bảng USER và thông báo đăng nhập thành công. Use case kết thúc. 

**3.2. Luồng rẽ nhánh:** 

3.2.1. Tại bước 2 trong luồng cơ bản khi người dùng nhập email hoặc mật khẩu không hợp lệ. Hệ thống sẽ hiển thị thông báo “Invalid email”, “Password must be at least 6 characters”. Khách hàng cần nhập lại thông tin để tiếp tục 

3.2.2. Tại bước 2 của luồng cơ bản người dùng nhập sai email hoặc mật khẩu. Hệ thống sẽ hiển thị thông báo “Invalid credentials” và use case kết thúc. 

3.2.3. Tại bất kỳ thời điểm nào trong quá trình thực hiện use case, nếu hệ thống không thể kết nối được với cơ sở dữ liệu, hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

**4. Các điều kiện đặc biệt:** 

- Không có 

**5. Tiền điều kiện:** 

- Người dùng đã có tài khoản hợp lệ trên hệ thống. 

**6. Hậu điều kiện** : 

- Không có. 

**7. Điểm mở rộng:** 

19 

**Phát triển phần mềm hướng dịch vụ** 

- Không có. 

**2.2.1.3. Mô tả yêu cầu chức năng quản lý lịch hẹn** 

**1. Tên use case:** Quản lý lịch hẹn 

**2. Mô tả vắn tắt:** Use case cho phép bệnh nhân xem danh sách lịch hẹn, xem trạng thái, thêm lịch hẹn, xóa lịch hẹn được chọn. 

**3. Luồng sự kiện** 

# **3.1. Luồng cơ bản:** 

3.1.1. Use case này bắt đầu khi bệnh nhân kích vào nút “Lịch hẹn” trong menu quản trị. Hệ thống lấy danh sách của các lịch hẹn từ bảng APPOINTMENT trong cơ sở dữ liệu và hiển thị các thông tin gồm tên bác sĩ, thời gian hẹn , lý do, ghi chú và trạng thái lên màn hình. 

- Thêm lịch hẹn 

3.1.2. Bệnh nhân nhấn nút “Đặt lịch”. Hệ thống hiển thị khung cửa sổ đặt lịch gồm các trường bác sĩ, thời gian hẹn,lý do, và ghi chú lên màn hình. 

3.1.3. Bệnh nhân nhập các trường tương ứng và chọn vào nút “Đặt. Hệ thống sẽ hiển thị “Đặt lịch hẹn khám thành công” và thêm lịch hẹn vào bảng APPOINTMENT. 

- Xóa lịch hẹn 

3.1.4. Bệnh nhân kích vào nút thùng rác bên cạnh mỗi lịch hẹn, hệ thống hiển thị một hộp thoại với thông báo “Bạn có muốn hủy cuộc hẹn này không?”. 

3.1.5. Bệnh nhân kích vào nút “Confirm”, hệ thống sẽ xóa lịch hẹn, sau đó hiển thị lên một thông báo “Xóa thành công”. Use case kết thúc. 

**3.2. Luồng rẽ nhánh** 

3.2.1. Tại bước 3.1.2.2 trong luồng cơ bản nếu bệnh nhân không nhập các trường bác sĩ và lý do. Hệ thống sẽ thông báo lỗi với các trường tương ứng. 

3.2.2. Tại bước 3.1.4.2 trong luồng cơ bản nếu bệnh nhân kích vào nút “cancel” hệ thống sẽ bỏ qua thao tác xóa và hiển thị danh sách các lịch hẹn trong bảng APPOINTMENT 

20 

**Phát triển phần mềm hướng dịch vụ** 

3.2.3. Tại bất kỳ thời điểm nào trong quá trình thực hiện use case nếu không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị một thông báo lỗi và use case kết thúc. 

# **4. Các yêu cầu đặc biệt** 

- Không có 

**5. Tiền điều kiện** 

- Bệnh nhân phải đăng nhập tài khoản trên hệ thống. 

**6. Hậu điều kiện** 

- Nếu use case thành công, các thông tin liên quan đến lịch hẹn sẽ được cập nhật trong cơ sở dữ liệu. 

**7. Điểm mở rộng** 

- Không có. 

**2.2.1.4. Mô tả yêu cầu chức năng cập nhập thông tin** 

**1. Tên use case:** Cập nhật thông tin 

**2. Mô tả vắn tắt:** Use case này cho phép người dùng cập nhập thông tin cá nhân tài khoản của họ. 

**3. Luồng sự kiện:** 

**3.1. Luồng cơ bản:** 

3.1.1. Use case này bắt đầu khi người dùng chọn vào mục thông tin cá nhân trên thanh menu. Hệ thống sẽ hiển thị màn hình thông tin cá nhân hiện tại. 

3.1.2. Người dùng nhập các trường cần sửa rồi ấn nút “Lưu”. Hệ thống sẽ kiểm tra thông tin nhập và cập nhập dữ liệu bảng PROFILE và thông báo cập nhập thành công. Use case kết thúc. 

# **3.2. Luồng rẽ nhánh:** 

3.2.1. Tại bất kỳ thời điểm nào trong quá trình thực hiện use case, nếu hệ thống không thể kết nối được với cơ sở dữ liệu, hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

21 

**Phát triển phần mềm hướng dịch vụ** 

# **4. Các điều kiện đặc biệt:** 

- Không có 

**5. Tiền điều kiện:** 

   - Người dùng đã đăng nhập tài khoản. 

**6. Hậu điều kiện:** 

- Không có. 

**7. Điểm mở rộng:** 

- Không có. 

**2.2.2. Mô tả yêu cầu chức năng phía bác sĩ** 

**2.2.2.1. Mô tả yêu cầu chức năng xem lịch sử khám bệnh nhân** 

**1. Tên Use Case:** Xem lịch sử khám bệnh nhân 

**2. Mô tả vắn tắt:** Use Case này cho phép bác sĩ xem lịch sử khám của một bệnh nhân, bao gồm các lần khám trước đây (theo thời gian/trạng thái), thông tin chẩn đoán, kết quả khám, đơn thuốc, chỉ định xét nghiệm/điều trị (nếu có), và chọn một lần khám để xem chi tiết. 

**3. Luồng sự kiện** 

**3.1. Luồng cơ bản** 

3.1.1. Sau khi đăng nhập thành công, bác sĩ truy cập chức năng “Bệnh nhân”. Hệ thống lấy danh sách bệnh nhân từ bảng PATIENT và hiển thị danh sách/tìm kiếm bệnh nhân. 

3.1.2. Bác sĩ tìm kiếm và chọn một bệnh nhân cần xem lịch sử khám (theo mã bệnh nhân/số điện thoại/tên…). Hệ thống truy vấn thông tin bệnh nhân từ bảng PATIENT và mở trang Chi tiết bệnh nhân. 

3.1.3. Trên trang Chi tiết bệnh nhân, bác sĩ chọn tab/chức năng “Lịch sử khám”.Hệ thống lấy danh sách các lần khám của bệnh nhân từ bảng 

MEDICAL_RECORD (hoặc bảng tương đương) theo patientId và khoảng thời gian mặc định, sau đó hiển thị các thông tin chính: ngày khám, bác sĩ khám, lý do khám, trạng thái (hoàn thành/hủy). 

22 

**Phát triển phần mềm hướng dịch vụ** 

3.1.4. Bác sĩ sử dụng bộ lọc để lọc theo ngày/khoảng thời gian, bác sĩ, hoặc trạng thái. Hệ thống truy vấn lại bảng MEDICAL_RECORD theo điều kiện lọc và cập nhật danh sách lịch sử tương ứng. 

3.1.5. Bác sĩ chọn một lần khám trong danh sách lịch sử. Hệ thống lấy chi tiết lần khám từ bảng MEDICAL_RECORD. 

# **3.2. Luồng rẽ nhánh** 

3.2.1. Tại bước 2, nếu không tìm thấy bệnh nhân theo thông tin nhập, hệ thống hiển thị thông báo: “Không tìm thấy bệnh nhân” và cho phép nhập lại. 

3.2.2. Tại bước 3, nếu bệnh nhân chưa có lần khám nào, hệ thống hiển thị danh sách rỗng và thông báo: “Bệnh nhân chưa có lịch sử khám”. 

3.2.3. Tại bước 3 / 4, nếu dữ liệu thay đổi trong lúc tải (ví dụ có lần khám mới được cập nhật), hệ thống tự động làm mới danh sách hoặc yêu cầu người dùng tải lại để hiển thị dữ liệu mới nhất. 

3.2.4. Tại bất kỳ thời điểm nào, nếu hệ thống không kết nối được với cơ sở dữ liệu/máy chủ, hệ thống hiển thị thông báo: “Lỗi kết nối máy chủ” và Use Case kết thúc. 

3.2.5. Tại bước 5, nếu lần khám được chọn không còn tồn tại hoặc người dùng không có quyền truy cập (không thuộc phạm vi phân quyền), hệ thống thông báo: “Không có quyền truy cập hoặc dữ liệu không hợp lệ” và quay lại danh sách. 

**4. Các yêu cầu đặc biệt** 

- Không có 

**5. Tiền điều kiện** 

- Bác sĩ đã đăng nhập thành công và có quyền truy cập hồ sơ bệnh nhân/lịch sử khám. 

**6. Hậu điều kiện** 

- Không có 

**7. Điểm mở rộng** 

- Không có. 

23 

**Phát triển phần mềm hướng dịch vụ** 

**2.2.2.2. Mô tả yêu cầu chức năng xem lịch hẹn** 

**1. Tên Use Case:** Xem lịch hẹn 

**2. Mô tả vắn tắt:** Use Case này cho phép bác sĩ xem toàn bộ lịch làm việc của mình theo ngày/tuần, bao gồm các cuộc hẹn với bệnh nhân và trạng thái từng cuộc hẹn. 

**3. Luồng sự kiện** 

**3.1. Luồng cơ bản** 

3.1.1. Bác sĩ truy cập mục “Lịch hẹn” từ menu hệ thống. Hệ thống lấy dữ liệu các lịch hẹn của bác sĩ trong khoảng thời gian đang xem từ bảng APPOINTMENT và hiển thị các thông tin: thời gian hẹn, tên bệnh nhân, lý do khám, ghi chú (nếu có), trạng thái. 

3.1.2. Bác sĩ chọn ngày/tuần muốn xem hoặc chuyển chế độ hiển thị (Day/Week). Hệ thống truy vấn lại bảng APPOINTMENT theo khoảng thời gian mới và cập nhật danh sách/lịch tương ứng. 

3.1.3. Bác sĩ nhấp vào một cuộc hẹn cụ thể trên lịch. Hệ thống lấy chi tiết cuộc hẹn từ bảng APPOINTMENT (theo appointmentId) và chuyển đến trang Chi tiết cuộc hẹn để hiển thị đầy đủ thông tin. Use Case kết thúc. 

# **3.2. Luồng rẽ nhánh** 

3.2.1. Tại bước 3, nếu trong khoảng thời gian đang xem không có cuộc hẹn nào, hệ thống hiển thị thông báo “Không có lịch hẹn trong khoảng thời gian này”. 

3.2.2. Tại bất kỳ thời điểm nào, nếu hệ thống không kết nối được với cơ sở dữ liệu/máy chủ, hệ thống hiển thị thông báo “Lỗi kết nối máy chủ” và Use Case kết thúc. 

**4. Các yêu cầu đặc biệt** 

- Không có 

**5. Tiền điều kiện** 

- Không có 

**6. Hậu điều kiện** 

24 

**Phát triển phần mềm hướng dịch vụ** 

- Không có 

**7. Điểm mở rộng** 

- Không có 

**2.2.2.3. Mô tả yêu cầu chức năng quản lý lịch hẹn** 

**1. Tên use case:** Quản lý lịch hẹn 

**2. Mô tả vắn tắt:** Use case cho phép bệnh nhân xem danh sách lịch hẹn, xem trạng thái, đặt lịch hẹn mới và hủy lịch hẹn đã đặt. 

**3. Luồng sự kiện** 

**3.1. Luồng cơ bản** 

- Xem danh sách lịch hẹn. 

3.1.1. Use case này bắt đầu khi bệnh nhân kích vào nút “Lịch hẹn” trên menu. Hệ thống lấy danh sách lịch hẹn của bệnh nhân từ bảng APPOINTMENT trong cơ sở dữ liệu và hiển thị các thông tin gồm: tên bác sĩ, thời gian hẹn, lý do khám, ghi chú, trạng thái lên màn hình. 

- Thêm/đặt lịch hẹn 

3.1.2. Bệnh nhân nhấn nút “Đặt lịch”. Hệ thống hiển thị form đặt lịch gồm các trường: Bác sĩ, thời gian hẹn, lý do khám, ghi chú 

3.1.3. Bệnh nhân nhập/chọn các trường tương ứng và nhấn “Đặt”. Hệ thống kiểm tra dữ liệu hợp lệ và tạo lịch hẹn mới.Hệ thống hiển thị thông báo “Đặt lịch hẹn khám thành công” và thêm bản ghi vào bảng APPOINTMENT. 

- Hủy/xóa lịch hẹn. 

3.1.4. Hủy/xóa lịch hẹn.Bệnh nhân nhấn nút thùng rác/Hủy bên cạnh lịch hẹn cần hủy. Hệ thống hiển thị hộp thoại xác nhận: “Bạn có muốn hủy cuộc hẹn này không?” 

3.1.5. Bệnh nhân nhấn “Confirm”. Hệ thống thực hiện hủy lịch hẹn (cập nhật trạng thái hoặc xóa bản ghi tùy thiết kế) và hiển thị thông báo “Hủy lịchhẹn thành công”. Use case kết thúc. 

**3.2. Luồng rẽ nhánh** 

25 

**Phát triển phần mềm hướng dịch vụ** 

3.2.1. Tại bước 2, nếu bệnh nhân không chọn bác sĩ hoặc không nhập lý do khám, hệ thống thông báo lỗi tại các trường tương ứng và không cho tạo lịch. 

3.2.2. Tại bước 1, nếu bệnh nhân nhấn “Cancel” trong hộp thoại xác nhận, hệ thống bỏ qua thao tác hủy và hiển thị lại danh sách lịch hẹn. 

3.2.3. Tại bất kỳ thời điểm nào trong quá trình thực hiện use case, nếu hệ thống không kết nối được với cơ sở dữ liệu/máy chủ, hệ thống hiển thị thông báo lỗi “Lỗi kết nối máy chủ” và use case kết thúc. 

**4. Các yêu cầu đặc biệt** 

- Không có 

**5. Tiền điều kiện** 

- Không có. 

**6. Hậu điều kiện** 

- Không có. 

**7. Điểm mở rộng** 

- Không có 

# **2.2.2.4. Mô tả yêu cầu chức năng “Kê đơn thuốc”** 

**1. Tên Use Case:** Kê đơn thuốc 

**2. Mô tả vắn tắt:** Use Case này cho phép bác sĩ kê đơn thuốc cho bệnh nhân trong cuộc hẹn hiện tại bằng cách tìm kiếm thuốc từ kho/danh mục thuốc của phòng khám, chọn thuốc và nhập thông tin sử dụng (liều lượng, tần suất, thời gian dùng, hướng dẫn). Đơn thuốc sau khi lưu sẽ được liên kết với bệnh án và hồ sơ bệnh nhân. 

**3. Luồng sự kiện** 

# **3.1. Luồng cơ bản** 

3.1.1. Tại trang Chi tiết cuộc hẹn hoặc sau khi Tạo bệnh án, bác sĩ chọn chức năng “Kê đơn thuốc”. Hệ thống lấy thông tin cuộc hẹn hiện tại từ bảng APPOINTMENT (theo appointmentId) để xác định bệnh nhân và trạng thái cuộc hẹn. Đồng thời hệ thống kiểm tra thông tin bệnh án liên kết (nếu có) từ 

26 

**Phát triển phần mềm hướng dịch vụ** 

bảng MEDICAL_RECORD (theo appointmentId hoặc patientId tuỳ thiết kế). 

3.1.2. Bác sĩ nhập từ khóa để tìm thuốc. Hệ thống truy vấn bảng MEDICINE theo name/keyword và trả về danh sách thuốc phù hợp. 

3.1.3. Bác sĩ chọn một thuốc cần kê. Hệ thống lấy chi tiết thuốc từ bảng MEDICINE (id, tên, đơn vị, hàm lượng…). Nếu có quản lý tồn kho, hệ thống kiểm tra tồn từ bảng INVENTORY theo medicineId. 

3.1.4. Bác sĩ nhấn “Lưu đơn thuốc”. Hệ thống kiểm tra hợp lệ dữ liệu: thuốc tồn tại (bảng MEDICINE), các trường bắt buộc hợp lệ (liều lượng/tần suất/thời gian dùng…), số lượng hợp lệ. Use Case kết thúc. 

**3.2. Luồng rẽ nhánh** 

3.2.1. Tại bước 1, nếu chưa có bệnh án cho cuộc hẹn (và hệ thống quy định bắt buộc phải có bệnh án trước khi kê đơn), hệ thống thông báo “Vui lòng tạo bệnh án trước khi kê đơn” và điều hướng sang UC Tạo bệnh án. 

3.2.2. Tại bước 3, nếu không tìm thấy thuốc theo từ khóa, hệ thống hiển thị “Không tìm thấy thuốc” và cho phép nhập lại từ khóa. 

3.2.3. Tại bước 6, nếu thiếu thông tin bắt buộc (liều lượng/tần suất/thời gian dùng) hoặc dữ liệu không hợp lệ, hệ thống hiển thị lỗi chi tiết tại dòng thuốc tương ứng và yêu cầu chỉnh sửa. 

3.2.4. Tại bước 4, nếu thuốc hết hàng/không khả dụng (nếu hệ thống quản lý tồn kho), hệ thống cảnh báo “Thuốc không đủ tồn kho” và không cho thêm hoặc cho phép thêm nhưng đánh dấu cần xử lý. 

3.2.5. Tại bước 1, nếu cuộc hẹn ở trạng thái Cancelled/Completed, hệ thống không cho kê đơn và Use Case kết thúc. 

3.2.6. Tại bất kỳ thời điểm nào, nếu hệ thống không kết nối được với cơ sở dữ liệu/máy chủ, hệ thống hiển thị thông báo “Lỗi kết nối máy chủ” và Use Case kết thúc. 

**4. Các yêu cầu đặc biệt** 

- Không có 

# **5. Tiền điều kiện** 

27 

**Phát triển phần mềm hướng dịch vụ** 

- Không có 

# **6. Hậu điều kiện** 

- Không có 

**7. Điểm mở rộng:** 

- Không có 

**3.2.3. Mô tả yêu cầu chức năng phía Admin** 

**3.2.3.1. Mô tả yêu cầu chức năng quản lý bệnh nhân** 

**1. Tên Use Case:** Quản lý bệnh nhân 

**2. Mô tả vắn tắt:** Use Case này cho phép quản trị viên thực hiện thao tác xem danh sách và thông tin chi tiết của bệnh nhân trong hệ thống. 

**3. Luồng sự kiện** : 

**3.1. Luồng cơ bản:** 

3.1.1. Use case bắt đầu khi admin chọn mục “Bệnh nhân” trên giao diện quản trị. Hệ thống truy vấn bảng PATIENT, lấy thông tin bệnh nhân và hiển thị danh sách bệnh nhân lên giao diện. 

3.1.2. Admin chọn một bệnh nhân trong danh sách. Hệ thống hiển thị thông tin chi tiết của bệnh nhân (họ tên, ngày sinh, giới tính, địa chỉ, số điện thoại, email, tiền sử bệnh,…). 

**3.2. Luồng rẽ nhánh:** 

3.2.1. Tại bất kỳ thời điểm nào trong quá trình thực hiện use case nếu không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị một thông báo lỗi và use case kết thúc. 

**4. Các yêu cầu đặc biệt:** 

- Không có. 

**5. Tiền điều kiện:** 

- Admin đã đăng nhập thành công vào hệ thống. 

**6. Hậu điều kiện:** 

28 

**Phát triển phần mềm hướng dịch vụ** 

- Thông tin bệnh nhân được hiển thị chính xác theo dữ liệu lưu trữ trong hệ thống, không làm thay đổi dữ liệu hiện có. 

**7. Điểm mở rộng:** 

- Không có. 

**3.2.3.2. Mô tả yêu cầu chức năng quản lý bác sĩ** 

**1. Tên Usecase:** Quản lý bác sĩ 

**2. Mô tả vắn tắt:** Use Case này cho phép quản trị viên thực hiện các thao tác xem danh sách, xác nhận, chỉnh sửa hoặc xóa thông tin bác sĩ trong hệ thống. 

**3. Luồng sự kiện:** 

**3.1. Luồng cơ bản:** 

- Xem danh sách bác sĩ: 

3.1.1. Use case này bắt đầu khi admin chọn mục “Bác sĩ” trên giao diện quản trị. Hệ thống truy vấn bảng DOCTOR lấy thông tin và hiển thị danh sách các bác sĩ lên giao diện. 

3.1.2. Admin chọn một bác sĩ trong danh sách. Hệ thống hiển thị thông tin chi tiết của bác sĩ (họ tên, ngày sinh, giới tính, địa chỉ, số điện thoại, email,…). 

- Thêm mới bác sĩ: 

3.1.3. Admin nhấn nút "Thêm bác sĩ" trên giao diện. Hệ thống hiển thị biểu mẫu nhập thông tin bác sĩ (Họ tên, chuyên khoa, ngày sinh, địa chỉ, số điện thoại, email, giấy phép hành nghề, v.v.). 

3.1.4. Admin nhập đầy đủ thông tin và nhấn nút "Lưu". Hệ thống kiểm tra tính hợp lệ của dữ liệu, lưu thông tin mới vào bảng DOCTOR và hiển thị thông báo "Thêm mới thành công". 

- Sửa thông tin bác sĩ: 

3.1.5. Admin chọn một bác sĩ từ danh sách và nhấn nút "Sửa". Hệ thống hiển thị biểu mẫu với thông tin hiện có của bác sĩ đó. 

3.1.6. Admin thay đổi các thông tin cần thiết và nhấn nút "Cập nhật". Hệ thống cập nhật thông tin đã sửa vào bảng DOCTOR và thông báo cập nhật 

29 

**Phát triển phần mềm hướng dịch vụ** 

thành công. 

- Xóa bác sĩ: 

3.1.7. Admin chọn một bác sĩ và nhấn nút "Xóa". Hệ thống hiển thị hộp thoại xác nhận xóa. 

3.1.8. Admin xác nhận xóa. Hệ thống xóa bản ghi bác sĩ khỏi bảng DOCTOR và cập nhật lại danh sách hiển thị. 

**3.2. Luồng rẽ nhánh:** 

3.2.1 Tại bước 3.1.6 tại luồng cơ bản, nếu Admin nhập thiếu thông tin bắt buộc hoặc sai định dạng (ví dụ: sai định dạng email/số điện thoại), Hệ thống sẽ hiển thị thông báo lỗi cụ thể và yêu cầu nhập lại. 

3.2.2 Tại bất kỳ thời điểm nào trong quá trình thực hiện use case nếu không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị một thông báo lỗi và use case kết thúc. 

**4. Các yêu cầu đặc biệt:** 

- Không có 

**5. Tiền điều kiện:** 

- Admin đã đăng nhập thành công vào hệ thống. 

**6. Hậu điều kiện:** 

- Dữ liệu bác sĩ trong hệ thống được thêm mới, cập nhật hoặc xóa bỏ chính xác theo thao tác của Admin. 

**7. Điểm mở rộng:** 

- Không có 

**3.2.3.3. Mô tả yêu cầu chức năng quản lý thuốc** 

**1. Tên Use Case:** Quản lý thuốc 

**2. Mô tả vắn tắt:** Use Case này cho phép quản trị viên thực hiện các thao tác quản lý thông tin thuốc trong hệ thống, bao gồm xem danh sách, thêm mới, cập nhật thuốc. 

**3. Luồng sự kiện:** 

30 

**Phát triển phần mềm hướng dịch vụ** 

# **3.1. Luồng cơ bản:** 

- Xem danh sách thuốc: 

3.1.1. Use case này bắt đầu khi admin chọn mục “Thuốc” trên giao diện quản trị. Hệ thống truy vấn bảng MEDICINE, lấy thông tin thuốc và hiển thị danh sách thông tin thuốc lên giao diện. 

- Thêm mới thuốc: 

3.1.2. Admin nhấn nút “Thêm thuốc”. Hệ thống hiển thị biểu mẫu nhập thông tin thuốc (tên thuốc, dạng bào chế, liều lượng, hạn sử dụng, nhà sản xuất, giá bán,…). 

3.1.3. Admin nhập đầy đủ thông tin và nhấn nút “Lưu”. Hệ thống kiểm tra tính hợp lệ của dữ liệu, lưu thông tin thuốc mới vào bảng MEDICINE và hiển thị thông báo “Thêm mới thành công”. 

- Cập nhật thông tin thuốc: 

3.1.4. Admin chọn một thuốc trong danh sách và nhấn nút “Cập nhật”. Hệ thống hiển thị biểu mẫu chứa thông tin hiện tại của thuốc. 

3.1.5. Admin chỉnh sửa thông tin cần thiết và nhấn nút “Lưu”. Hệ thống cập nhật thông tin thuốc vào bảng MEDICINE và hiển thị thông báo “Cập nhật thành công”. 

**3.2. Luồng rẽ nhánh:** 

3.2.1. Tại bước 3.1.3, nếu Admin nhập thiếu thông tin bắt buộc hoặc dữ liệu không đúng định dạng, hệ thống hiển thị thông báo lỗi cụ thể và yêu cầu nhập lại. 

3.2.2. Tại bước 3.1.5, nếu Admin nhập thiếu thông tin bắt buộc hoặc dữ liệu không đúng định dạng, hệ thống hiển thị thông báo lỗi cụ thể và yêu cầu nhập lại. 

3.2.3. Tại bất kỳ thời điểm nào trong quá trình thực hiện use case nếu không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị một thông báo lỗi và use case kết thúc. 

**4. Các yêu cầu đặc biệt:** 

31 

**Phát triển phần mềm hướng dịch vụ** 

- Không có. 

# **5. Tiền điều kiện:** 

- Admin đã đăng nhập thành công vào hệ thống. 

**6. Hậu điều kiện:** 

- Thông tin thuốc trong hệ thống được thêm mới và cập nhật chính xác theo thao tác của Admin. 

**7. Điểm mở rộng:** 

- Không có. 

**3.2.3.4. Mô tả yêu cầu chức năng quản lý kho** 

**1. Tên Usecase:** Quản lý kho 

**2. Mô tả vắn tắt:** Use Case này cho phép quản trị viên thực hiện các chức năng liên quan đến việc quản lý thuốc trong kho của phòng khám như xem thông tin tồn kho, nhập hàng và cập nhật thông tin lô hàng. 

**3. Luồng sự kiện:** 

**3.1. Luồng cơ bản:** 

- Xem thông tin thuốc tồn kho: 

3.1.1. Use case này bắt đầu khi admin chọn mục “Kho” trên giao diện quản trị. Hệ thống truy vấn bảng MEDICINE và MEDICINE_INVENTORY để lấy thông tin và hiển thị danh sách tồn kho (Tên thuốc, nhà sản xuất, mã lô, số lượng, số lượng còn lại, trạng thái, ngày hết hạn). 

- Thêm thông tin thuốc tồn kho: 

3.1.2. Admin kích vào nút “Thêm hàng tồn”. Hệ thống hiển thị biểu mẫu thêm thuốc tồn kho bao gồm: Tên thuốc, mã lô, số lượng, ngày hết hạn. 

3.1.3. Admin điền đầy đủ các thông tin và kích vào nút “Thêm hàng tồn”. Hệ thống kiểm tra dữ liệu và thêm bản ghi mới vào bảng MEDICINE_ INVENTORY. 

- Sửa thông tin thuốc tồn kho: 

3.1.4. Admin kích vào biểu tượng chiếc bút (Sửa) ở hàng thuốc muốn sửa. 

32 

**Phát triển phần mềm hướng dịch vụ** 

Hệ thống hiển thị biểu mẫu sửa bao gồm: tên thuốc, mã lô, số lượng, ngày hết hạn với thông tin hiện tại. 

3.1.5. Admin điền thông tin muốn sửa và nhấn “Cập nhật tồn kho”. Hệ thống cập nhật lại bản ghi trong bảng MEDICINE_INVENTORY. 

**3.2. Luồng rẽ nhánh:** 

3.2.1. Tại bước 3.1.1, nếu hệ thống gặp lỗi kết nối cơ sở dữ liệu khi truy vấn danh sách, Hệ thống hiển thị hộp thoại thông báo “Lỗi hệ thống, vui lòng thử lại sau”. 

3.2.2. Tại bước 3.1.3, nếu Admin nhập thông tin không đúng hoặc không hợp lệ (ví dụ: số lượng âm, ngày hết hạn nhỏ hơn ngày hiện tại), Hệ thống thông báo yêu cầu nhập lại. 

3.2.3. Tại bước 3.1.3, nếu hệ thống không truy vấn hoặc thêm mới được vào bảng MEDICINE_INVENTORY, Hệ thống hiển thị hộp thoại thông báo “Lỗi hệ thống, vui lòng thử lại sau”. 

3.2.4. Tại bước 3.1.5, nếu Admin nhập thông tin không đúng hoặc không hợp lệ, Hệ thống thông báo yêu cầu nhập lại. 

3.2.5. Tại bước 3.1.5, nếu hệ thống không cập nhật được vào bảng MEDICINE_INVENTORY, Hệ thống hiển thị hộp thoại thông báo “Lỗi hệ thống, vui lòng thử lại sau”. 

3.2.6. Tại bất kỳ thời điểm nào, nếu hệ thống không kết nối được với cơ sở dữ liệu, Hệ thống sẽ hiển thị thông báo "Lỗi kết nối máy chủ" và Use case kết thúc. 

**4. Các yêu cầu đặc biệt:** 

- Không có 

**5. Tiền điều kiện:** 

- Admin đã đăng nhập thành công vào hệ thống. 

**6. Hậu điều kiện:** 

- Admin thực hiện thành công việc quản lý tồn kho 

**7. Điểm mở rộng:** 

33 

**Phát triển phần mềm hướng dịch vụ** 

**-** Không 

# **3.2.3.5. Mô tả yêu cầu chức năng tạo hóa đơn bán thuốc** 

**1. Tên Use Case:** Tạo hóa đơn bán thuốc 

**2. Mô tả vắn tắt:** Use Case này cho phép quản trị viên thực hiện thao tác tạo hóa đơn bán thuốc cho bệnh nhân, bao gồm chọn thuốc, nhập số lượng và lưu thông tin hóa đơn vào hệ thống. 

**3. Luồng sự kiện:** 

**3.1. Luồng cơ bản:** 

3.1.1 Nhân viên chọn chức năng “Bán thuốc” trên giao diện hệ thống. Hệ thống hiển thị giao diện tạo hóa đơn. 

3.1.2. Nhân viên nhập thông tin bán thuốc và chọn thuốc từ danh sách thuốc có trong hệ thống và nhập số lượng bán. Hệ thống tự động hiển thị đơn giá và tính thành tiền cho từng thuốc. 

3.1.3. Nhân viên kiểm tra lại thông tin hóa đơn và nhấn nút “Bán thuốc”. Hệ thống kiểm tra tính hợp lệ của dữ liệu và lưu thông tin hóa đơn vào bảng INVOICE và chi tiết hóa đơn vào bảng INVOICE_DETAIL. Hệ thống hiển thị thông báo “Tạo hóa đơn thành công”. 

**3.2. Luồng rẽ nhánh:** 

3.2.1. Tại bước 3.1.3, nếu số lượng thuốc nhập vào lớn hơn số lượng tồn kho hoặc dữ liệu không hợp lệ, hệ thống hiển thị thông báo lỗi và yêu cầu nhân viên nhập lại. 

3.2.2. Tại bất kỳ thời điểm nào, nếu hệ thống không kết nối được với cơ sở dữ liệu, hệ thống hiển thị thông báo “Lỗi kết nối máy chủ” và Use Case kết thúc. 

**4. Các yêu cầu đặc biệt:** 

- Hệ thống phải tự động tính tổng tiền hóa đơn dựa trên số lượng và đơn giá của thuốc. 

# **5. Tiền điều kiện:** 

- Người dùng đã đăng nhập thành công vào hệ thống và có quyền tạo hóa 

34 

**Phát triển phần mềm hướng dịch vụ** 

đơn bán thuốc. 

# **6. Hậu điều kiện:** 

- Hóa đơn bán thuốc được tạo và lưu thành công trong hệ thống, dữ liệu hóa đơn và chi tiết hóa đơn được cập nhật chính xác. 

**7. Điểm mở rộng:** 

- Không có. 

# **3.2.3.6. Mô tả yêu cầu chức năng thanh toán** 

**1. Tên Use Case:** Thanh toán 

**2. Mô tả vắn tắt:** Use Case này cho phép quản trị viên thực hiện thao tác thanh toán cho hóa đơn bán thuốc đã được tạo trong hệ thống. 

# **3. Luồng sự kiện:** 

# **3.1. Luồng cơ bản:** 

3.1.1. Quản trị viên chọn chức năng “Thanh toán” đối với một hóa đơn chưa thanh toán. Hệ thống hiển thị thông tin chi tiết của hóa đơn và số tiền cần thanh toán. 

3.1.2. Quản trị viên chọn phương thức thanh toán. Hệ thống hiển thị các thông tin tương ứng với phương thức thanh toán đã chọn. 

3.1.3. Quản trị viên xác nhận thanh toán. Hệ thống ghi nhận thông tin thanh toán, cập nhật trạng thái hóa đơn sang “Đã thanh toán” và lưu dữ liệu vào bảng PAYMENT. Hệ thống hiển thị thông báo “Thanh toán thành công”. 

# **3.2. Luồng rẽ nhánh:** 

3.2.1. Tại bước 3.1.3, nếu thông tin thanh toán không hợp lệ hoặc quá trình thanh toán thất bại, hệ thống hiển thị thông báo lỗi và yêu cầu thực hiện lại. 

3.2.2. Tại bất kỳ thời điểm nào, nếu hệ thống không kết nối được với cơ sở dữ liệu, hệ thống hiển thị thông báo “Lỗi kết nối máy chủ” và Use Case kết thúc. 

**4. Các yêu cầu đặc biệt:** 

35 

**Phát triển phần mềm hướng dịch vụ** 

- Hệ thống phải đảm bảo mỗi hóa đơn chỉ được thanh toán một lần. 

# **5. Tiền điều kiện:** 

- Hóa đơn đã được tạo và đang ở trạng thái chưa thanh toán. 

# **6. Hậu điều kiện:** 

- Hóa đơn được cập nhật trạng thái đã thanh toán, thông tin thanh toán được lưu chính xác trong hệ thống. 

**7. Điểm mở rộng:** 

- Không có. 

**3.2.3.7. Mô tả yêu cầu chức năng xem thống kê lý do khám** 

**1. Tên Use Case:** Xem thống kê lý do khám 

**2. Mô tả vắn tắt:** Use Case này cho phép quản trị viên xem thống kê các lý do khám bệnh của bệnh nhân trong hệ thống nhằm phục vụ cho việc theo dõi và phân tích. 

**3. Luồng sự kiện** 

# **3.1. Luồng cơ bản:** 

3.1.1. Use case bắt đầu khi admin đăng nhập vào hệ thống với vai trò người quản trị trên giao diện quản trị. Hệ thống hiển thị giao diện thống kê. 

3.1.2. Admin di chuyển chuột vào phần biểu đồ thống kê. Hệ thống truy vấn dữ liệu từ bảng EXAMINATION hoặc bảng liên quan và tổng hợp số liệu theo từng lý do khám. Hệ thống hiển thị kết quả thống kê dưới dạng biểu đồ, thể hiện phần trăm số lượng bệnh nhân tương ứng với từng lý do khám. 

# **3.2. Luồng rẽ nhánh:** 

3.2.1. Tại bước 3.1.2, nếu không có dữ liệu phù hợp với khoảng thời gian đã chọn, hệ thống hiển thị thông báo “Không có dữ liệu thống kê”. 

3.2.2. Tại bất kỳ thời điểm nào, nếu hệ thống không kết nối được với cơ sở dữ liệu, hệ thống hiển thị thông báo “Lỗi kết nối máy chủ” và Use Case kết thúc. 

**4. Các yêu cầu đặc biệt:** 

36 

**Phát triển phần mềm hướng dịch vụ** 

- Hệ thống phải đảm bảo dữ liệu thống kê được tổng hợp chính xác và cập nhật theo dữ liệu hiện có. 

# **5. Tiền điều kiện:** 

- Admin đã đăng nhập thành công vào hệ thống. 

**6. Hậu điều kiện:** 

- Thông tin thống kê lý do khám được hiển thị đầy đủ và chính xác, không làm thay đổi dữ liệu gốc trong hệ thống. 

**7. Điểm mở rộng:** 

- Không có. 

**2.3. Đặc tả Yêu cầu Dữ liệu** 

Dựa trên kiến trúc Microservices, dữ liệu được phân tách theo từng dịch vụ như sau: 

# **2.3.1. Người dùng & Hồ sơ (User & Profile Service)** 

- Tài khoản (User): Quản lý thông tin xác thực cốt lõi (đăng nhập, mật khẩu mã hóa), phân quyền truy cập (Role) và trạng thái hoạt động của tài khoản. 

- Hồ sơ Bệnh nhân (Patient): Dữ liệu mở rộng của người dùng đóng vai trò bệnh nhân, lưu trữ thông tin hành chính, liên lạc và các dữ liệu y tế quan trọng như tiền sử bệnh lý, thông tin dị ứng để hỗ trợ bác sĩ trong quá trình chẩn đoán. 

- Hồ sơ Bác sĩ (Doctor): Dữ liệu chuyên môn của nhân sự y tế, bao gồm thông tin về chuyên khoa, số chứng chỉ hành nghề (giấy phép) và kinh nghiệm làm việc nhằm phục vụ việc xếp lịch và hiển thị thông tin cho người bệnh. 

**2.3.2. Lịch hẹn & Khám chữa bệnh (Appointment Service)** 

- Lịch hẹn (Appointment): Đối tượng liên kết giữa Bệnh nhân và Bác sĩ tại một khung thời gian cụ thể. Quản lý vòng đời của một ca khám thông qua các trạng thái (Chờ duyệt, Đã xác nhận, Hoàn thành, Hủy) và lý do khám bệnh. 

- Hồ sơ Khám bệnh (MedicalRecord/ApRecord): Kết quả chi tiết sau buổi 

37 

**Phát triển phần mềm hướng dịch vụ** 

khám, ghi nhận các triệu chứng lâm sàng thực tế, chẩn đoán chuyên môn của bác sĩ và các ghi chú điều trị cần thiết. Đây là cơ sở để kê đơn thuốc. 

# **2.3.3. Dược & Kho (Pharmacy & Inventory Service)** 

- Danh mục Thuốc (Medicine): Từ điển dữ liệu chuẩn hóa về các loại thuốc được phép sử dụng, bao gồm tên thương mại, hoạt chất, quy cách đóng gói và đơn giá niêm yết. 

- Kho Dược (Inventory): Quản lý lượng tồn kho thực tế gắn liền với thông tin lô sản xuất và hạn sử dụng (HSD), giúp kiểm soát chất lượng thuốc và cảnh báo bổ sung hàng hóa. 

- Đơn thuốc (Prescription): Chỉ định y khoa gắn liền với một hồ sơ khám bệnh cụ thể, bao gồm danh sách chi tiết các loại thuốc, số lượng cần dùng và hướng dẫn sử dụng chi tiết cho từng loại. 

# **2.3.4. Thanh toán (Payment Service)** 

- Hóa đơn (Invoice): Chứng từ ghi nhận nghĩa vụ tài chính cho các dịch vụ khám hoặc đơn thuốc. Hóa đơn lưu trữ tổng số tiền, phương thức thanh toán và trạng thái giao dịch để phục vụ đối soát doanh thu. 

**2.4 Yêu cầu phi chức năng** 

- Tính Bảo mật (Security): 

   - + Mật khẩu người dùng phải được mã hóa một chiều (BCrypt). 

   - + Sử dụng cơ chế xác thực JWT (JSON Web Token) cho các API. 

- + Dữ liệu bệnh án là dữ liệu nhạy cảm, cần phân quyền truy cập chặt chẽ 

- (Chỉ bác sĩ phụ trách mới được xem chi tiết). 

- Hiệu năng (Performance): 

   - + Thời gian phản hồi API trung bình dưới 500ms. 

+ Hệ thống chịu tải được tối thiểu 100 người dùng truy cập đồng thời (Concurrent users). 

- Tính Tin cậy & Sẵn sàng (Reliability & Availability): 

+ Áp dụng kiến trúc Microservices giúp hệ thống không bị "sập" toàn bộ nếu một dịch vụ con gặp sự cố. 

38 

**Phát triển phần mềm hướng dịch vụ** 

+ Cơ sở dữ liệu cần có cơ chế sao lưu (Backup) định kỳ. 

- Giao diện & Trải nghiệm (UI/UX): 

+ Giao diện Responsive, hiển thị tốt trên cả Máy tính và Điện thoại di động. 

+ Thiết kế tối giản, dễ sử dụng cho bệnh nhân lớn tuổi. 

# **2.5. Mô Hình Hóa Chức Năng** 

# **2.5.1. Biểu đồ Use case tổng quan** 



<!-- Start of picture text -->
Xem đon thuc đã kê Quàn lý bnh nhân<br>Xem lch hn cá nhân Quàn lý thuc<br>Đt lich hn Quàn lý kho<br><<|nclude>><br>Kim tra lich<br>tróng Quàn lý bác sī<br>Admin<br>Đăng kí tài khon Xem thng kē lý do khám<br>Xem lich s bán hàng<br>Patient<br>Xem ljch hn<br>Thanh toán To hóa đon bán thuc<br>extension points<br><<Extend>> Thanh toán<br>Xem lich s khám bnh nhân User<br>Đǎng nhp<br>Kê đon thuc<br>Doctor<br>Cp nht ành đi din)<br>Cp nht trng thái lich<br><<Extend>><br>Chatbot Al<br><<Extend>><br>Khám bnh và Cp nht HSBA<br>Qun ly thông tin cá nhân<br>extension points<br><<Extend>> Cp nht trng thái lich extension points<br>Kê đ�n thuc Cp nht ành đi din<br><!-- End of picture text -->

_Hình 2.1 Biểu đồ Use Case tổng quan_ 

# **2.5.2. Use case phía Patient** 

39 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
Đăng kí tài khoàn<br>Kim tra lich tróng<br><<|nclude>><br>Đt ljch hn<br>a<br>Xem lch hn cá nhân<br>Patient<br>Xem đon thuc đã kê<br>Đǎng nhp<br>a Quàn lý thông tin cá nhn<br>extension points<br>Cp nht ành đi din<br>User<br><<Extend>><br>Cp nht ành đi din<br>Chatbot Al<br><!-- End of picture text -->

_Hình 2.2 Use Case phía bệnh nhân và người chưa có tài khoản_ 

# **2.5.3. Use case phía Doctor** 

40 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
Xem lich hn<br>a<br>em lich s khám bnh nhân<br>Kê đon thuc<br><<Extend>><br>a Kham bnh và Cp nht HSBA<br>extension points<br>Doctor Cp nht trng thái lch<br>Kê đon thuc<br><<Extend>><br>Cp nht trng thái lich<br>Đăng nhp<br>Quàn lý thông tin cá nhn<br>extension points<br>Cp nht ành đi din<br>User<br><<Extend>><br>Cp nht ành đi din<br>Chatbot Al<br><!-- End of picture text -->

_Hình 2.3 Use Case phía doctor_ 

# **2.5.4. Use case phía Admin** 

41 

## **Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
Đāng nhp Quàn lý bnh nhân Quàn lý thuc<br>Quàn lý kho<br>Cp nht ành đai din<br><<Extend>> Quàn ly bác sī<br>User Admin<br>Quàn lý thông tin cá nhân<br>Xem thng kê lý do khám<br>extension points<br>Cp nht ành đi din<br>Xem lich s bán hàng<br>To hóa đon bán thuc<br>Chatbot Al<br>Thanh toán<br>extension points<br><<Extend>> Thanh toán<br><!-- End of picture text -->

_Hình 2.4 Use Case phía Admin_ 

42 

**Phát triển phần mềm hướng dịch vụ** 

# **CHƯƠNG 3. THIẾT KẾ HỆ THỐNG** 

# **3.1. Thiết kế Cơ sở dữ liệu** 

# **3.1.1. Nguyên tắc thiết kế** 

Hệ thống áp dụng mô hình Database per Service. Điều này có nghĩa là mỗi Microservice sẽ sở hữu một lược đồ cơ sở dữ liệu (Schema) riêng biệt. Các dịch vụ không được phép truy cập trực tiếp vào Database của nhau mà phải thông qua API. 

- Ưu điểm: Đảm bảo tính lỏng lẻo (Loose Coupling), một dịch vụ thay đổi cấu trúc dữ liệu không làm ảnh hưởng đến dịch vụ khác. 

- Thách thức: Không thể sử dụng khóa ngoại (Foreign Key) vật lý giữa các bảng nằm ở các Database khác nhau. Hệ thống sử dụng tham chiếu logic (Logical Reference) thông qua ID. 

**3.1.2. Thiết kế chi tiết các lược đồ** 

- **UserDB (Quản lý bởi User Service):** Chịu trách nhiệm lưu trữ thông tin xác thực (Identity). 

|**Tên bảng**|**Ý nghĩa**|**Các trường chính (Attributes)**|
|---|---|---|
|users|Bảng người dùng<br>trung tâm.|id (PK, Long): Mã định danh.<br>username (Unique): Tên đăng nhập.|
|||email (Unique): Email xác thực.<br>password_hash: Mật khẩu mã hóa<br>BCrypt.|
|||role: Vai trò (ADMIN, DOCTOR,<br>PATIENT).|
|||is_active: Trạng thái kích hoạt.|



_Bảng 3.1 UserDB_ 

**- ProfileDB (Quản lý bởi Profile Service):** Chịu trách nhiệm lưu trữ thông tin nghiệp vụ cá nhân. 

43 

**Phát triển phần mềm hướng dịch vụ** 

|**Tên bảng**|**Ý nghĩa**|**Các trường chính (Attributes)**|
|---|---|---|
|doctors|Hồ sơ Bác sĩ|id (PK, Long): Mã hồ sơ bác sĩ.<br>account_id: Liên kết logic với bảng<br>users.<br>full_name: Họ tên.<br>specialization: Chuyên khoa.<br>qualification: Bằng cấp.<br>consultation_fee: Giá khám.|
|patients|Hồ sơ Bệnh nhân|id (PK, Long): Mã hồ sơ bệnh nhân.<br>account_id: Liên kết logic với bảng<br>users.<br>full_name: Họ tên.<br>dob: Ngày sinh.<br>blood_group: Nhóm máu.<br>medical_history: Tiền sử bệnh nền.|



_Bảng 3.2 ProfileDB_ 

**- AppointmentDB (Quản lý bởi Appointment Service):** Đây là CSDL có cấu trúc phức tạp nhất, lưu trữ quy trình khám chữa bệnh. 

|**Tên bảng**|**Ý nghĩa**|**Các trường chính (Attributes)**|
|---|---|---|
|appointmen ts|Lịch hẹn khám|id (PK, Long).|
|||patient_id: Tham chiếu sang ProfileDB.|
|||doctor_id: Tham chiếu sang ProfileDB.|



44 

**Phát triển phần mềm hướng dịch vụ** 

|||appointment_date: Ngày giờ hẹn.<br>status: Trạng thái (PENDING,<br>CONFIRMED, COMPLETED,<br>CANCELLED).|
|---|---|---|
|medical_rec<br>ords|Hồ sơ bệnh án|id (PK, Long).<br>appointment_id (FK): Thuộc lịch hẹn nào.<br>symptoms: Triệu chứng.<br>diagnosis: Chẩn đoán.<br>treatment_plan: Hướng điều trị.|
|prescription<br>s|Đơn thuốc<br>(Header)|id (PK, Long).<br>medical_record_id (FK): Thuộc bệnh án nào.<br>created_at: Ngày kê đơn.|
|prescription<br>_items|Chi tiết đơn<br>thuốc|id (PK, Long).<br>prescription_id (FK).<br>medicine_id: Tham chiếu sang PharmacyDB.<br>dosage: Liều dùng (Sáng/Trưa/Chiều).<br>quantity: Số lượng.|



_Bảng 3.3 AppointmentDB_ 

- **PharmacyDB (Quản lý bởi Pharmacy Service):** Quản lý kho dược 

- phẩm và bán hàng. 

|**Tên bảng**<br>**Ý nghĩa**|**Các trường chính (Attributes)**|
|---|---|



45 

**Phát triển phần mềm hướng dịch vụ** 

|medicines|Danh mục<br>thuốc|id (PK, Long).<br>name: Tên thuốc.<br>active_ingredient: Hoạt chất.<br>unit: Đơn vị tính (Viên, Vỉ, Hộp).<br>selling_price: Giá bán niêm yết.|
|---|---|---|
|inventory|Kho hàng (Lô)|id (PK, Long).<br>medicine_id (FK).<br>batch_number: Số lô sản xuất.<br>expiry_date: Hạn sử dụng.<br>quantity_available: Số lượng tồn.|
|sales|Hóa đơn bán<br>thuốc|id (PK, Long).<br>prescription_id: Tham chiếu (nếu bán<br>theo đơn).<br>total_amount: Tổng tiền.<br>payment_status: Trạng thái thanh toán.|



_Bảng 3.4 PharmacyDB_ 

# **3.1.3. Sơ đồ thực thể liên kết (ERD)** 

# **- User Service:** 

46 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
user<br>id BIGINT<br>created_at DATETIME(6)<br>email VARCHAR(255)<br>name VARCHAR(255)<br>password VARCHAR(255)<br>profile_id BIGINT<br>o TTNT<br>status ENUM(...)<br>updated_at DATETIME(6)<br>Indexes<br><!-- End of picture text -->

_Hình 3.1 User Service_ 

# **- Profile Service:** 

doctor id BIGINT address VARCHAR(255) departm ent VARCHAR(255) ◇dob DATE email VARCHAR(255) license_no VARCHAR(255) name VARCHAR(255) phone VARCHAR(255) profile_picture_id BIGINT specialization VARCHAR(255) total_exp INT Indexes 

patient Id IT cccd VARCHAR(255) address VARCHAR(255) allergies VARCHAR(255) blood_group TINYINT chronic_disease VARCHAR(255) ◇dob DATE email VARCHAR(255) name VARCHAR(255) phone VARCHAR(255) profile_picture_id BIGINT Indexes 

_Hình 3.2 Profile Service_ 

# **- Appointment Service:** 

47 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
 ap_record<br>id BIGINT prescription<br>created_at DATETIME(6) id BIGINT<br>diagnosis VARCHAR(255)<br>doctor_id BIGINT notes VARCHAR(255)<br>follow_up_date DATE patient_id BIGINT<br>notes VARCHAR(255) prescription_date DATE<br>patient_id BIGINT appoin tment_id BIGINT medicine<br>Indexes id BIGINT<br>referral VARCHAR(255)<br>dosage VARCHAR(255)<br>sym ptom s VARCHAR(255)<br>tests VARCHAR(255)<br>frequency VARCHAR(255)<br>appoin tment_id BIGINT<br>Indexes appointment instructions VARCHAR(255)<br>medicine_id BIGINT<br>id BIGINT<br>name VARCHAR(255)<br>appoin tment_tim e DATETIME(6)<br>route VARCHAR(255)<br>oc<br>type VARCHAR(255)<br>notes VARCHAR(255)<br>prescription_id BIGINT<br>patient_id BIGINT<br>Indexes<br>reason VARCHAR(255)<br>SstaaNsTtTNT<br>Indexes<br><!-- End of picture text -->

_Hình 3.3 Appointment Service_ 

# **- Pharmacy Service:** 



<!-- Start of picture text -->
 medicine_inventory<br>id BIGINT � sale_item<br>ae DT id BIGINT<br>batch_no VARCHAR(255) batch_no VARCHAR(255)<br>expiry_date DATE quantity INT<br>initial_quantity INT unit_price DOUBLE<br>quantity INT medicine_id BIGINT<br>status ENUM(...) sale_id BIGINT<br>medicine_id BIGINT Indexes<br>Indexes<br> medicine<br> sale<br>id BIGINT<br>id BIGINT<br>category TINYINT<br>created_at DATETIME(6) Gbuye(s<br>buyer_name VARCHAR(255)<br>dosage VARCHAR(255)<br>manufacturer VARCHAR(255) prescription_id BIGINT<br>sale_date DATETIME(6)<br>name VARCHAR(255)<br>stock INT<br>status VARCHAR(20)<br>unit_price INT<br>Indexes<br><!-- End of picture text -->

_Hình 3.4 Pharmacy Service_ 

# **- Media Service:** 

48 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
media_file<br>id BIGINT<br>created_at DATETIME(6)<br>data LONGBLOB<br>name VARCHAR(255)<br>size BIGINT<br>storage TINYINT<br>type VARCHAR(255)<br>Indexes<br>0<br><!-- End of picture text -->

_Hình 3.5 Media Service_ 

# **- Payment Service:** 



<!-- Start of picture text -->
payment_transaction<br>id BIGINT<br>am ount DOUBLE<br>created_at DATETIME(6)<br>order_id VARCHAR(255)<br>paym ent_method VARCHAR(255)<br>status VARCHAR(255)<br>transaction_id VARCHAR(255)<br>updated_at DATETIME(6)<br>Indexes<br><!-- End of picture text -->

_Hình 3.6 Payment Service_ 

# **3.2. Thiết kế Backend** 

# **3.2.1. User Service** 

# **3.2.1.1. Tổng quan về User Service** 

- User Service (UserMS) là service chịu trách nhiệm quản lý tài khoản và xác thực người dùng trong hệ thống HMS. Service này cung cấp các chức năng cốt lõi như đăng ký, đăng nhập, mã hoá mật khẩu, quản lý trạng thái tài khoản và phân quyền theo role (ví dụ: ADMIN/DOCTOR/PATIENT). Sau khi xác thực thành công, UserMS phát hành JWT để client sử dụng trong các request tiếp theo khi truy cập các tài nguyên cần bảo mật. 

49 

**Phát triển phần mềm hướng dịch vụ** 

- Về mặt kiến trúc, UserMS hoạt động theo mô hình microservices và không được client gọi trực tiếp. Tất cả request từ Web/Mobile đều đi qua API Gateway (GatewayMS), gateway sẽ tra cứu vị trí service qua Eureka Server và forward request tới UserMS. Đồng thời gateway gắn header nội bộ X- Secret-Key để ngăn chặn việc truy cập thẳng vào cổng của service. 

# **3.2.1.2. Mục tiêu & phạm vi** 

- Tập trung xử lý nghiệp vụ liên quan đến tài khoản người dùng: đăng ký, 

- đăng nhập, quản trị trạng thái tài khoản. 

- Phát hành JWT để các service khác sử dụng trong phân quyền và xác thực. 

- Không lưu thông tin hồ sơ chi tiết (địa chỉ, ngày sinh, chuyên khoa, ...) – phần này tách sang Profile Service. 

**3.2.1.3. Luồng hoạt động trong kiến trúc Microservices** 

- UserMS không được client gọi trực tiếp. Tất cả request từ Web/Mobile phải đi qua API Gateway (GatewayMS). 

- Gateway tra cứu địa chỉ UserMS thông qua Eureka (service discovery), sau đó forward request xuống UserMS. 

- Để chặn truy cập trực tiếp vào port nội bộ (8080), UserMS chỉ chấp nhận request có header nội bộ X-Secret-Key (Gateway tự gắn khi route). 

- Luồng xử lý tiêu biểu (Login/Register): 

1. Client gửi request POST /user/login hoặc POST /user/register tới Gateway (9000). 

2. Gateway lookup UserMS trên Eureka và định tuyến request tới UserMS (8080). 

3. Gateway gắn header nội bộ X-Secret-Key và forward request. 

4. UserMS validate dữ liệu, truy cập userdb bằng JPA, thực hiện xác thực/ghi dữ liệu. 

5. UserMS trả response (ví dụ JWT token) về Gateway, Gateway trả lại cho Client. 

50 

**Phát triển phần mềm hướng dịch vụ** 

# **3.2.1.4. Danh sách API** 

|**Nhóm**|**Method**|**Endpoint**|**Mô tả**|**Yêu cầu**|**Request**<br>**Body**|**Response Body**|
|---|---|---|---|---|---|---|
|Auth|POST|/user/register|Đăng ký<br>tài khoản<br>mới|Không|{email,<br>password,<br>fullName,<br>role? }|{message,<br>userId }|
|Auth|POST|/user/login|Đăng<br>nhập,<br>phát hành<br>JWT|<br>Không|{email,<br>password }|{accessT oken,<br>tokenType,expi<br>resIn, user }|
|User|GET|/user/me|Lấy<br>thông tin<br>người<br>dùng hiện<br>tại|<br>Bearer<br>JWT|<br>—|{ id, email, role,<br>is Active,...}|
|User|PUT|/user/me|Cập nhật<br>thông tin<br>tài khoản|<br>Bearer<br>JWT|{ fullName<br>, phone? }|{ message, user<br>}|



51 

**Phát triển phần mềm hướng dịch vụ** 

|Admin|PATCH|/user/{id}/sta|Khoá /|Bearer|{ isActive:|{ message|
|---|---|---|---|---|---|---|
|||tus|mở trạng|<br>JWT|true /|}|
||||thái tài<br>khoản|(ADMI<br>N)|false }||



_Bảng 3.5 Danh sách API User Service_ 

# **3.2.1.5. Bảo mật & phân quyền** 

- Tầng Gateway: là điểm vào duy nhất từ bên ngoài; xử lý CORS, routing, thêm X-Secret-Key khi gọi xuống microservice. 

- Tầng UserMS: kiểm tra X-Secret-Key để từ chối request gọi trực tiếp; áp dụng Spring Security cho các endpoint cần JWT. 

- JWT: chứa các claim tối thiểu (userId, role, exp). Không đưa dữ liệu nhạy cảm như mật khẩu, số thẻ, OTP vào token. 

# **3.2.2. Profile Service** 

# **3.2.2.1. Tổng quan về Profile Service** 

- Profile Service (ProfileMS) là service chịu trách nhiệm quản lý hồ sơ chi tiết của người dùng trong hệ thống HMS, bao gồm các đối tượng như bệnh nhân (Patient) và bác sĩ (Doctor) (và có thể cả Admin nếu hệ thống lưu hồ sơ cho admin). Khác với User Service chỉ tập trung vào tài khoản và xác thực, ProfileMS lưu các thông tin mang tính “hồ sơ” để phục vụ hiển thị và nghiệp vụ: họ tên, giới tính, ngày sinh, số điện thoại, địa chỉ, ảnh đại diện; riêng bác sĩ có thể có thêm chuyên khoa, mô tả, kinh nghiệm, phí khám, trạng thái hiển thị (tuỳ yêu cầu hệ thống). 

- Về mặt kiến trúc, ProfileMS hoạt động theo mô hình microservices và không được client gọi trực tiếp. Tất cả request từ Web/Mobile phải đi qua API Gateway (GatewayMS); gateway sẽ tra cứu vị trí ProfileMS qua Eureka Server và định tuyến request đến service. Khi forward request, gateway gắn header nội bộ X-Secret-Key để chặn truy cập trực tiếp vào port của service. ProfileMS 

52 

**Phát triển phần mềm hướng dịch vụ** 

truy cập cơ sở dữ liệu riêng profiledb (MySQL) thông qua JPA/JDBC để đọc/ghi dữ liệu hồ sơ. 

# **3.2.2.2. Mục tiêu & phạm vi** 

- Tách hồ sơ chi tiết ra khỏi thông tin xác thực (JWT/mật khẩu) để giảm coupling và tuân thủ microservices. 

- Quản lý dữ liệu hồ sơ: họ tên, giới tính, ngày sinh, SĐT, địa chỉ, ảnh đại diện; với bác sĩ có thể gồm chuyên khoa/mô tả/kinh nghiệm/phí khám (tuỳ nghiệp vụ). 

- Cung cấp API tra cứu danh sách bác sĩ/chi tiết bác sĩ phục vụ tìm kiếm và đặt lịch. 

**3.2.2.3. Luồng hoạt động trong kiến trúc Microservices** 

- ProfileMS không được client gọi trực tiếp. Tất cả request từ Web/Mobile phải đi qua API Gateway (GatewayMS). 

- Gateway tra cứu địa chỉ ProfileMS thông qua Eureka (service discovery), sau đó forward request xuống ProfileMS. 

- Để chặn truy cập trực tiếp vào port nội bộ (9100), ProfileMS chỉ chấp nhận request có header nội bộ X-Secret-Key (Gateway tự gắn khi route). 

- ProfileMS truy cập CSDL profiledb bằng JPA để đọc/ghi dữ liệu hồ sơ. 

- Luồng xử lý tiêu biểu (Login/Register): 

1. Client gửi request GET /profile/me hoặc PUT /profile/me tới 

Gateway (9000). 

2. Gateway lookup ProfileMS trên Eureka và định tuyến request tới ProfileMS (9100). 

3. Gateway gắn header nội bộ X-Secret-Key và forward request. 

4. ProfileMS kiểm tra JWT (nếu endpoint yêu cầu), validate dữ liệu và đọc/ghi profiledb bằng JPA. 

5. ProfileMS trả response về Gateway, Gateway trả lại cho Client. 

53 

**Phát triển phần mềm hướng dịch vụ** 

# **3.2.2.4. Danh sách API** 

|**Nhóm**|**Meth**<br>**od**|**Endpoint**|**Mô tả**|**Yêu cầu**|**Request**|**Response**|
|---|---|---|---|---|---|---|
|Profile|GET|/profile/pati<br>ent/getProfi<br>le/{id}|Lấy hồ<br>sơ của<br>user<br>hiện<br>tại|Bearer<br>JWT|—|{userId,<br>fullName,<br>phone,<br>address,<br>avatarUrl,<br>... }|
|Profile|PUT|/profile/upl<br>oad|Cập<br>nhật<br>hồ sơ<br>cá<br>nhân|Bearer<br>JWT|{fullNa<br>me,<br>phone,<br>address,<br>avatarU<br>rl?}|{ message<br>, profile }|
|Doctor|GET|/profile/doc<br>tor/getAll|Danh<br>sách<br>bác sĩ<br>(lọc<br>theo<br>tên)|Không<br>/tuỳ<br>nghiệp vụ|—|[{doctorId,<br>fullName,<br>specialty,..<br>. ]|
|Doctor|GET|/profile/doc<br>tor/getProfi<br>le/{id}|Chi tiết<br>hồ sơ<br>bác sĩ|Không<br>/tuỳ nghiệp<br>vụ|—|{doctorId,<br>fullName,<br>specialty,<br>bio, ... }|



_Bảng 3.6 Danh sách API Profile Service_ 

# **3.2.2.5. Bảo mật & phân quyền** 

- Tầng Gateway: là điểm vào duy nhất từ bên ngoài; xử lý CORS, routing, 

54 

**Phát triển phần mềm hướng dịch vụ** 

thêm X-Secret-Key khi gọi xuống microservice. 

- Tầng ProfileMS: kiểm tra X-Secret-Key để từ chối request gọi trực tiếp; áp dụng Spring Security/JWT cho các endpoint cập nhật hồ sơ. 

- Không lưu dữ liệu nhạy cảm như mật khẩu trong profiledb (mật khẩu thuộc UserMS). 

# **3.2.3. Media Service** 

# **3.2.3.1. Tổng quan về Media Service (MediaMS)** 

- Media Service (MediaMS) là service chịu trách nhiệm quản lý tài nguyên media trong hệ thống HMS (ví dụ: ảnh đại diện, ảnh hồ sơ bệnh nhân, file đính kèm bệnh án/kết quả xét nghiệm, tài liệu đơn thuốc…). Service cung cấp các chức năng cốt lõi như upload, download/stream, quản lý metadata (tên file, loại file, dung lượng), phân quyền truy cập, và xóa media khi không còn sử dụng. 

- Về mặt kiến trúc, MediaMS hoạt động theo mô hình microservices và không được client gọi trực tiếp. Tất cả request từ Web/Mobile đều đi qua API Gateway (GatewayMS), gateway tra cứu vị trí service qua Eureka Server và forward request tới MediaMS. Tương tự các service nội bộ khác, gateway gắn header nội bộ để ngăn chặn việc truy cập thẳng vào cổng của service. 

# **3.2.3.2. Mục tiêu & phạm vi** 

- Tập trung xử lý nghiệp vụ liên quan đến lưu trữ và truy xuất media: upload file, lấy file, xóa file, quản lý metadata. 

- Cung cấp URL hoặc mediaId để các service khác (Profile/Medical Record/Appointment/…) tham chiếu. 

- Hỗ trợ kiểm soát truy cập theo JWT/role và/hoặc theo “owner” (người sở hữu file). 

- Không xử lý nghiệp vụ hồ sơ chuyên sâu (thông tin bệnh án/khám bệnh/đơn thuốc…) - MediaMS chỉ lưu file + metadata, còn nghiệp vụ thuộc về service tương ứng 

# **3.2.3.3. Luồng hoạt động trong kiến trúc Microservices** 

55 

**Phát triển phần mềm hướng dịch vụ** 

- MediaMS không được client gọi trực tiếp. Tất cả request từ Web/Mobile phải đi qua API Gateway (GatewayMS). 

- Gateway tra cứu địa chỉ MediaMS thông qua Eureka (service discovery), sau đó forward request xuống MediaMS. 

- Để chặn truy cập trực tiếp vào port nội bộ, MediaMS chỉ chấp nhận request có header nội bộ X-Secret-Key (Gateway tự gắn khi route). 

- Luồng xử lý tiêu biểu (Upload media): 

1. Client gửi request POST /media/upload (multipart/form-data) tới Gateway (ví dụ cổng 9000). 

2. Gateway lookup MediaMS trên Eureka và định tuyến request tới MediaMS (port nội bộ). Gateway gắn header nội bộ X-Secret-Key và forward request. 

3. MediaMS kiểm tra JWT (nếu yêu cầu), validate file (size/type), lưu file vào storage (local folder / MinIO / S3 tùy cấu hình). 

4. MediaMS lưu metadata vào DB (mediaId, ownerId, mime Type, size, path/url…). 

5. MediaMS trả response (mediaId + url) về Gateway → Gateway trả về Client. 

- Luồng xử lý tiêu biểu (Get/Download media): 

1. Client gọi GET /media/{id} qua Gateway. 

2. Gateway forward xuống MediaMS. 

3. MediaMS kiểm tra quyền (JWT/owner/role), sau đó trả file (stream) hoặc redirect/signed-url (tuỳ thiết kế). 

# **3.2.3.4. Danh sách API** 

**Nhóm Method Endpoint Mô tả Yêu cầu Request Response** 

56 

**Phát triển phần mềm hướng dịch vụ** 

|Upload|POST|/media/up<br>load|Upload<br>file media,<br>tạo<br>metadata|Bearer<br>JWT|multipart<br>/form-<br>data: file,<br>type?,<br>refId?|{message,<br>mediaId, url,<br>mimeType,<br>size }|
|---|---|---|---|---|---|---|
|Media|GET|/media/{i<br>d}|Lấy/strea<br>m file theo<br>mediaId|JWT|—|file stream<br>hoặc { url }|
||GET|/media/{i<br>d}/meta|Lấy<br>metadata<br>của file|JWT|—|{mediaId,<br>ownerId,<br>filename,<br>mimeType,<br>size,<br>createdAt }|
||DEL<br>ETE|/media/{i<br>d}|Xoá file +<br>metadata|JWT<br>(owner<br>/ADM<br>IN)|—|{ message }|
|Admin|GET|/media|Liệt kê<br>media<br>(phân<br>trang/lọc)|JWT<br>(ADM<br>IN)|page,size<br>,keyword<br>?|{ items, total<br>}|



_Bảng 3.7 Danh sách API Media Service_ 

# **3.2.1.5. Bảo mật & phân quyền** 

- Tầng Gateway: là điểm vào duy nhất từ bên ngoài; xử lý CORS, routing, thêm X-Secret-Key khi gọi xuống microservice. 

57 

**Phát triển phần mềm hướng dịch vụ** 

- Tầng MediaMS: 

- + Kiểm tra X-Secret-Key để từ chối request gọi trực tiếp. 

+ Kiểm tra JWT cho các endpoint cần bảo vệ (upload/xoá/xem file private). 

+ Phân quyền theo role (ADMIN/DOCTOR/PATIENT) và/hoặc theo ownerId (chỉ chủ sở hữu hoặc bác sĩ liên quan mới xem được file). 

- Bảo vệ dữ liệu file: 

   - + Validate loại file (mime type), dung lượng tối đa. 

+ Chặn upload file nguy hiểm (exe/script) nếu hệ thống không yêu cầu. 

- + Nếu dùng object storage: cân nhắc signed URL để tránh public 

- bucket. 

# **3.2.4. Appointment Service** 

# **3.2.4.1. Tổng quan về Appointment Service** 

- Appointment Service (AppointmentMS) là trái tim của quy trình vận hành phòng khám, chịu trách nhiệm điều phối toàn bộ lịch trình khám chữa bệnh. Microservice này không chỉ đơn thuần lưu trữ thời gian hẹn mà còn quản lý vòng đời trọn vẹn của một buổi khám: từ khi bệnh nhân đặt lịch (Booking), bác sĩ tiếp nhận (Consultation), ghi chép hồ sơ bệnh án (Medical Record) cho đến khi kê đơn thuốc (Prescription). 

- Về mặt kiến trúc, AppointmentMS đóng vai trò trung tâm kết nối: 

- + Tương tác với Profile Service qua Feign Client để xác thực và lấy 

- thông tin chi tiết của Bác sĩ/Bệnh nhân. 

+ Tương tác với Pharmacy Service (thông qua luồng kê đơn thuốc). 

+ Gửi sự kiện (Event) tới Notification Service thông qua Kafka để gửi email/SMS nhắc lịch hẹn. 

# **3.2.4.2. Mục tiêu & phạm vi** 

- Mục tiêu: 

+ Đảm bảo tính toàn vẹn và không trùng lặp của lịch hẹn giữa các bác sĩ. 

58 

**Phát triển phần mềm hướng dịch vụ** 

- + Số hóa toàn bộ kết quả khám bệnh (Triệu chứng, chẩn đoán, chỉ định). 

+ Tối ưu hóa quy trình kê đơn thuốc gắn liền với hồ sơ bệnh án. 

- Phạm vi: 

   - + Cung cấp API CRUD cho lịch hẹn, hồ sơ bệnh án. 

- + Quản lý trạng thái lịch hẹn (SCHEDULED, COMPLETED, CANCEL 

- LED). 

   - + Lưu trữ đơn thuốc (Prescription) và danh sách thuốc đi kèm. 

+ Cung cấp dữ liệu lịch sử khám bệnh cho Dashboard của Bác sĩ và Bệnh nhân. 

# **3.2.4.3. Luồng hoạt động trong kiến trúc Microservices** 

AppointmentMS nằm sau API Gateway và tuân thủ các nguyên tắc bảo mật chặt chẽ. 

- Giao tiếp đồng bộ (Synchronous - Feign Client): 

+ Khi tạo lịch hẹn (/create), AppointmentMS gọi sang ProfileMS (ProfileClient) để kiểm tra ID bệnh nhân và ID bác sĩ có hợp lệ không, đồng thời lấy DoctorName và PatientName để lưu cache hiển thị. 

+ Khi kê đơn thuốc, hệ thống có thể kiểm tra danh mục thuốc khả dụng. 

- Giao tiếp bất đồng bộ (Asynchronous - Kafka): 

+ Producer: Sau khi lịch hẹn được tạo thành công hoặc bị hủy, AppointmentMS bắn sự kiện AppointmentEvent lên Kafka topic. NotificationMS sẽ lắng nghe topic này để gửi thông báo cho người dùng. 

- Luồng xử lý tiêu biểu (Quy trình Khám bệnh): 

1. Bệnh nhân/Lễ tân gọi API POST /appointment/create. Hệ thống 

validate và lưu lịch hẹn (Status: SCHEDULED). 

   2. Đến giờ hẹn, Bác sĩ gọi API GET để xem danh sách chờ. 

- 3.Sau khi khám, Bác sĩ gọi API POST /appointment/record/create để 

- lưu bệnh án (Triệu chứng, Kết luận). Trạng thái lịch hẹn chuyển sang COMPLETED. 

59 

**Phát triển phần mềm hướng dịch vụ** 

# 4. Nếu có thuốc, Bác sĩ thêm đơn thuốc vào hồ sơ này. 

# **3.2.4.4. Danh sách API** 

|**Nhóm**|**Met**<br>**hod**|**Endpoint**|**Mô tả**|**Yêu**<br>**cầu**|**Request**|**Response**|
|---|---|---|---|---|---|---|
|Appon<br>tment|POST|/appointme<br>nt/create|Tạo<br>lịch<br>hẹn<br>mới|JWT|{patientId,<br>doctorId,<br>date, time,<br>reason }|{id, status,<br>message }|
||GET|/appointme<br>nt/get/{i d}|Lấy<br>chi tiết<br>lịch<br>hẹn|JWT|—|{id,<br>patientId,<br>doctorId,<br>date, time,<br>status, ... }|
||PUT|/appointme<br>nt/updat e|Cập<br>nhật<br>lịch<br>hẹn|JWT|{ id, date,<br>time,<br>reason,<br>status }|{message,<br>updatedData<br>}|
||PUT|/appointme<br>nt/cancel<br>/{id}|Hủy<br>lịch<br>hẹn|JWT|—|{message,<br>status:<br>CANCELL<br>ED }|



60 

**Phát triển phần mềm hướng dịch vụ** 

||GET|/appointmen<br>t/get/pa<br>tient/{id}|Lịch sử<br>khám<br>của BN|JWT|—|[{Appointme<br>ntDTO},... ]|
|---|---|---|---|---|---|---|
||GET|/appointmen<br>t/get/do<br>ctor/{id}|Lịch<br>làm việc<br>của BS|<br>JWT|—|[{ Appointm<br>entDTO},... ]|
|ApRec<br>ord|POST|/appointmen<br>t/record/cre<br>ate|Tạo hồ<br>sơ bệnh<br>án|JWT<br>(Doc<br>tor)|{appoint<br>mentId,<br>symptoms,<br>diagnosis,<br>treatment}|{id,<br>appointment<br>Id, ... }|
||GET|/appointmen<br>t/record<br>/get/{id}|Xe m<br>bện h án<br>chi tiết|<br>JWT|—|{id,<br>symptoms,<br>diagnosis,<br>prescription<br>List... }|
||PUT|/appointment<br>/record<br>/update<br>|Cập nhật|JWT<br>(Doc|{id,<br>diagnosis,<br>treatment|{ message }|



61 

**Phát triển phần mềm hướng dịch vụ** 

||||bệnh án|tor)|}||
|---|---|---|---|---|---|---|
|Prescri|POST|/appointmen|Kê thu|JWT|{medicin|{message,|
|ption||t/record/{id|ốc vào<br>|(Doc|eId, dosage,|prescription|
|||}/add-<br>medicine|hồ sơ|<br>tor)|duration,<br>quantity }|Details }|



_Bảng 3.8 Danh sách API Appointment_ 

# **3.2.4.5. Bảo mật & phân quyền** 

- Authorization: 

+ ROLE_PATIENT: Chỉ được xem lịch hẹn của chính mình và tạo lịch hẹn mới. 

+ ROLE_DOCTOR: Được phép xem lịch hẹn được phân công, có quyền ghi (WRITE) vào bảng ApRecord và Prescription. 

+ ROLE_ADMIN: Quyền xem thống kê và quản lý chung. 

- Inter-service Security: Tương tự như các service khác, AppointmentMS sử dụng Header X-Secret-Key để xác thực các request nội bộ (nếu có) từ các service khác gọi đến, đảm bảo không bị bypass qua Gateway trái phép. 

# **3.2.5. Pharmacy Service (PharmacyMS)** 

**3.2.5.1. Tổng quan về Pharmacy Service** 

- Pharmacy Service (PharmacyMS) là microservice chịu trách nhiệm quản lý toàn bộ hoạt động của nhà thuốc trong hệ thống HMS. Dịch vụ này cung cấp các chức năng quản lý danh mục thuốc, theo dõi tồn kho (Inventory) theo lô và hạn sử dụng, cũng như xử lý quy trình bán thuốc và tích hợp thanh toán. 

- Về mặt kiến trúc, PharmacyMS không chỉ xử lý các yêu cầu RESTful từ Gateway mà còn tương tác trực tiếp với Payment Service qua Feign Client để tạo giao dịch thanh toán và lắng nghe sự kiện từ Kafka để cập nhật trạng thái đơn hàng một cách bất đồng bộ. 

# **3.2.5.2. Mục tiêu & phạm vi** 

62 

**Phát triển phần mềm hướng dịch vụ** 

- Mục tiêu: 

+ Quản lý thông tin thuốc (tên, liều lượng, đơn giá, nhà sản xuất). 

+ Kiểm soát chặt chẽ quy trình nhập kho và tồn kho theo số lô (batchNo) và hạn sử dụng. 

+ Xử lý giao dịch bán hàng (Sale), hỗ trợ thanh toán trực tuyến qua ví điện tử (Momo). 

- Phạm vi: 

+ Cung cấp API CRUD cho thuốc và kho thuốc. 

+ Tạo đơn bán hàng và liên kết với PaymentMS để lấy link thanh toán. 

+ Tự động cập nhật trạng thái đơn hàng khi nhận được xác nhận thanh toán thành công. 

# **3.2.5.3. Luồng hoạt động trong kiến trúc Microservices** 

- PharmacyMS nằm sau API Gateway và được bảo vệ bởi header X- Secret-Key. 

- Giao tiếp đồng bộ (Synchronous): Khi tạo đơn hàng (/create), PharmacyMS sử dụng PaymentClient gọi sang PaymentMS để lấy URL thanh toán Momo ngay lập tức. 

- Giao tiếp bất đồng bộ (Asynchronous): PharmacyMS lắng nghe topic payment_success_topic trên Kafka. Khi người dùng thanh toán xong, PaymentMS bắn sự kiện, PharmacyMS nhận sự kiện và cập nhật trạng thái đơn hàng thành PAID. 

- Luồng xử lý tiêu biểu (Bán thuốc & Thanh toán): 

1. Admin gửi request POST /pharmacy/sales/create kèm thông tin thuốc và người mua tới Gateway. 

2. Gateway forward request tới PharmacyMS. 

3. PharmacyMS lưu đơn hàng (Status: PENDING), sau đó gọi Payment MS để lấy link thanh toán Momo. 

4. Trả về saleId và paymentUrl cho Client để người dùng thanh toán. 

63 

**Phát triển phần mềm hướng dịch vụ** 

5. Sau khi thanh toán, hệ thống tự động cập nhật trạng thái đơn hàng qua Kafka mà không cần client gọi lại. 

# **3.2.5.4. Danh sách API** 

|**Nhóm**|**Method**|**Endpoint**|**Mô tả**|**Yêu cầu**|<br>**Request**|**Response**|
|---|---|---|---|---|---|---|
|Medici<br>ne|POST|/pharmacy/<br>medicines/<br>add|Thêm<br>mới<br>thuốc|JWT<br>(Admin/<br>Doctor)|{name, dosage,<br>category,<br>manufacturer,<br>unitPrice, stock<br>}|<br>Long<br>(medicineId)|
||GET|/pharmacy/<br>medicines/<br>get/{id}|Lấy<br>chi tiết<br>thuốc|JWT|—|{id,name,<br>dosage,<br>category,<br>manufacturer,<br>unitPrice, stock<br>}|
||PUT|/pharmacy/<br>medicines/<br>update|Cập<br>nhật<br>thuốc|JWT<br>(Admin)|<br>{ id, name,<br>dosage,<br>unitPrice, ...<br>}|{ message }|
||GET|/pharmacy/<br>medi<br>cines/getA<br>ll|Lấy<br>tất cả<br>thuốc|JWT|—|[{id,name,<br>dosage,<br>category,<br>unitPrice, stock<br>}, ... ]|



64 

**Phát triển phần mềm hướng dịch vụ** 

|Inven<br>tory|POST|/pharmacy/<br>inve<br>ntory/add|Nhập<br>kho<br>(Batch<br>mới)<br>|JWT<br>(Admin)|<br>{ medicineId,<br>batchNo,<br>quantity,<br>expiryDate,<br>initialQuantity<br>}|{id, medicineId,<br>batchNo,<br>quantity,<br>expiryDate,<br>status }|
|---|---|---|---|---|---|---|
||GET|/pharmacy/<br>inve<br>ntory/get/{<br>id}|Xem<br>chi tiết<br>lô hàng|<br>JWT|—|{id, medicineId,<br>batchNo,<br>quantity,<br>expiryDate,<br>status }|
||PUT|/pharmacy/<br>inve<br>ntory/upda<br>te|Cập<br>nhật<br>kho<br>|JWT<br>(Admin)|<br>{id, quantity,<br>status }|{id, medicineId,<br>quantity, status,<br>... }|
||GET|/pharmacy/<br>inve<br>ntory/getA<br>ll|Xem<br>toàn bộ<br>kho|<br>JWT|—|[{id,<br>medicineId,<br>batchNo,<br>quantity, status<br>}, ... ]|
||GET|/pharmacy/<br>medi<br>cines/getA<br>ll|Lấy<br>tất cả<br>thuốc|JWT|—|[{id,name,<br>dosage,<br>category,<br>unitPrice, stock<br>}, ... ]|



65 

**Phát triển phần mềm hướng dịch vụ** 

|Invent<br>ory|POST|/pharmacy/<br>inve<br>ntory/add|Nhập<br>kho<br>(Batch<br>mới)<br> <br>|JWT<br>(Admi<br>n)|{ medicineI d,<br>batchNo,<br>quantity,<br>expiryDate,<br>initialQuantity}|<br>{id, medicineId,<br>batchNo,<br>quantity,<br>expiryDate,<br>status }|
|---|---|---|---|---|---|---|
||GET|/pharmacy/<br>inve<br>ntory/get/{<br>id}|Xem<br>chi tiết<br>lô hàng|<br>JWT|—|{id, medicineId,<br>batchNo,<br>quantity,<br>expiryDate,<br>status }|
|Sales|POST|/pharmacy/<br>sales<br>/create|Tạo<br>đơn<br>bán &<br>Link<br>thanh<br>toán|JWT|{prescriptionId,<br>buyerName,<br>buyerContact,it<br>ems:[{medicine<br>Id,<br>quantity}...]}|<br>{saleId,<br>paymentUrl }|
||PUT|/pharmacy/<br>sales<br>/update|Cập<br>nhật<br>đơn<br>hàng|JWT|{ id, status }|{ message }|
||GET|/pharmacy/<br>sales<br>/getSaleIte<br>ms/{<br>saleId}|Xem<br>thuốc<br>trong<br>đơn|JWT|—|[{id,<br>medicineId,<br>quantity, price<br>}, ... ]|



66 

**Phát triển phần mềm hướng dịch vụ** 

|GET|/pharmacy/<br>sales<br>/get/{id}|Xem<br>chi tiết<br>đơn<br>hàng|JWT<br>—|{id,<br>buyerName,<br>totalAmount,<br>status, saleDate<br>}|
|---|---|---|---|---|
|GET|/pharmacy/<br>sales<br>/getAll|Lịch<br>sử bán<br>hàng|JWT<br>—|[{id,<br>buyerName,<br>totalAmount,<br>status, saleDate<br>}, ... ]|



_Bảng 3.9 Danh sách API Pharmacy_ 

# **3.2.5.5. Bảo mật & phân quyền** 

- Inter-service Security: Sử dụng cơ chế kiểm tra Header X-Secret-Key. Chỉ các request có header này với giá trị khớp với cấu hình (SECRET) mới được phép truy cập (permitAll), các request khác sẽ bị từ chối (denyAll). 

- Public Access: Một số endpoint đặc biệt liên quan đến luồng thanh toán (/pharmacy/payment/**) được cấu hình cho phép truy cập công khai để nhận callback hoặc xử lý liên quan đến bên thứ 3. 

- Gateway: Đóng vai trò lớp bảo vệ ngoài cùng, thực hiện xác thực người dùng trước khi forward request kèm X-Secret-Key vào PharmacyMS. 

# **3.2.6. Payment Service** 

# **3.2.6.1. Tổng quan về Payment Service** 

- Payment Service (PaymentMS) là microservice đóng vai trò cổng thanh toán trung gian của hệ thống HMS. Dịch vụ này chịu trách nhiệm tích hợp với các đơn vị thanh toán bên thứ ba (cụ thể là Momo) để xử lý các giao dịch tài chính phát sinh từ các service nghiệp vụ như Pharmacy (bán thuốc) hay Appointment (đặt lịch khám). 

- Kiến trúc của PaymentMS được thiết kế để hoạt động vừa đồng bộ (tạo link thanh toán trả về ngay lập tức) vừa bất đồng bộ (xử lý kết quả thanh toán 

67 

**Phát triển phần mềm hướng dịch vụ** 

qua IPN và thông báo lại cho các service khác qua Kafka), đảm bảo tính toàn vẹn dữ liệu và trải nghiệm người dùng mượt mà. 

# **3.2.6.2. Mục tiêu & phạm vi** 

- Mục tiêu: 

+ Tập trung hóa logic thanh toán tại một nơi duy nhất, giúp các service khác (PharmacyMS, AppointmentMS) không cần biết chi tiết về cách giao tiếp với Momo. 

+ Lưu vết lịch sử giao dịch (Transaction Logs) để đối soát. 

+ Đảm bảo tính bảo mật cho các giao dịch tài chính thông qua cơ chế chữ ký số (Signature). 

- Phạm vi: 

+ Tạo yêu cầu thanh toán (Payment Request) gửi sang Momo. 

+ Xử lý Webhook/IPN (Instant Payment Notification) từ Momo gửi về để cập nhật trạng thái giao dịch. 

+ Phân loại nguồn thanh toán (paymentSource) để gửi sự kiện Kafka đến đúng service cần nhận (ví dụ: đơn thuốc thì báo cho Pharmacy, lịch khám thì báo cho Appointment). 

# **3.2.6.3. Luồng hoạt động trong kiến trúc Microservices** 

- PaymentMS nằm sau API Gateway nhưng có đặc thù là phải mở một số endpoint công khai để nhận callback từ Momo. 

- Giao tiếp đồng bộ (Synchronous): Service nghiệp vụ (ví dụ: PharmacyMS) gọi API tạo thanh toán của PaymentMS qua Feign Client. PaymentMS tính toán chữ ký, gọi API Momo và trả về URL thanh toán. 

- Giao tiếp bất đồng bộ (Asynchronous): Sau khi user thanh toán, Momo gọi API IPN của PaymentMS. PaymentMS xác thực chữ ký, lưu transaction và bắn sự kiện PaymentSuccessEvent lên Kafka topic payment_success_topic. Các service khác lắng nghe topic này để cập nhật trạng thái đơn hàng của mình. 

- Luồng xử lý tiêu biểu (Thanh toán Momo): 

68 

**Phát triển phần mềm hướng dịch vụ** 

1. Khởi tạo: User bấm "Thanh toán", PharmacyMS gọi POST/payment /create-momo. 

2. Redirect: PaymentMS trả về payUrl. Client chuyển hướng User sang ứng dụng Momo. 

3. Thanh toán: User xác nhận thanh toán trên Momo. 

4. Callback (IPN): Momo Server gọi POST /payment/ipn-momo tới PaymentMS với kết quả giao dịch. 

5. Xử lý & Thông báo: PaymentMS kiểm tra chữ ký (Signature) -> Lưu Transaction -> Bắn Kafka Event (PaymentSuccessEvent). 

6. Hoàn tất: PharmacyMS nhận Event -> Cập nhật đơn hàng thành PAID. 

# **3.2.6.4. Danh sách API** 

|**Nhóm**|**Met**<br>**hod**|**Endpoint**|**Mô tả**|**Yêu**<br>**cầu**|**Request**|**Response**|
|---|---|---|---|---|---|---|
|Payme<br>nt|POS<br>T|/payment/create-<br>momo|Tạo<br>link<br>thanh<br>toán<br>Mom<br>o<br>QR/A<br>TM|X-<br>Secret-<br>Key<br>(Intern<br>al)|{ orderId,<br>amount,<br>paymentS<br>ource }|String<br>(Payment<br>URL)|
|Callbac<br>k|POS<br>T|/payment/ipn-<br>momo|Nhận<br>kết<br>quả<br>thanh<br>toán<br>từ<br>Mom|Public<br>(Signa<br>ture<br>Check<br>)|{<br>partnerCo<br>de,<br>orderId,<br>requestId,<br>amount,<br>transId,|204 No<br>Content /<br>{ message<br>}|



69 

**Phát triển phần mềm hướng dịch vụ** 

||||o<br>(IPN)||resultCod<br>e,<br>message,<br>signature,<br>... }||
|---|---|---|---|---|---|---|
|Transac<br>tion|GET|/payment/transact<br>ions/{id}|Lấy<br>chi<br>tiết<br>lịch<br>sử<br>giao<br>dịch|X-<br>Secret-<br>Key /<br>JWT|Path<br>Variable:<br>id|{ id,<br>orderId,<br>amount,<br>status,<br>transId,<br>paymentS<br>ource }|



_Bảng 3.10 Danh sách API Paymnt Service_ 

# **3.2.6.5. Bảo mật & phân quyền** 

- Internal Security: Các API tạo thanh toán (/create-momo) được bảo vệ bằng cơ chế X-Secret-Key cấu hình trong SecurityConfig. Chỉ các service nội bộ (qua Gateway) mới gọi được. 

- Momo IPN Security: Endpoint /payment/ipn-momo được cấu hình permitAll để Momo truy cập. Tuy nhiên, PaymentMS thực hiện xác thực bảo mật bằng cách kiểm tra chữ ký số (Signature) đi kèm trong request. Hệ thống sẽ dùng AccessKey và SecretKey (được cấp bởi Momo) để hash dữ liệu nhận được và so sánh với chữ ký từ Momo, đảm bảo dữ liệu không bị giả mạo. 

# **3.2.7. Discovery Service (Eureka Server)** 

# **3.2.7.1. Tổng quan về Discovery Service** 

- Discovery Service là "xương sống" định danh của toàn bộ hệ thống Phòng Khám Thông Minh (HMS). Được xây dựng dựa trên Netflix Eureka, microservice này đóng vai trò là một Service Registry (Sổ đăng ký dịch vụ). 

- Trong một hệ thống phân tán nơi các microservices (như Appointm entMS, PharmacyMS) có thể khởi chạy trên các cổng (port) hoặc địa chỉ IP 

70 

**Phát triển phần mềm hướng dịch vụ** 

thay đổi động, Eureka Server giải quyết bài toán "tìm kiếm địa chỉ" (Service Discovery). Thay vì hard-code địa chỉ IP, các service chỉ cần gọi nhau bằng Tên dịch vụ (Service ID). 

# **3.2.7.2. Mục tiêu & phạm vi** 

- Mục tiêu: 

+ Location Transparency (Minh bạch vị trí): Các service con không cần biết vị trí vật lý (IP/Port) của nhau. 

+ High Availability & Load Balancing: Hỗ trợ cân bằng tải phía client (Client- side Load Balancing) thông qua việc cung cấp danh sách các instances khả dụng cho API Gateway và Feign Clients. 

+ Health Monitoring: Tự động loại bỏ các service bị lỗi hoặc ngắt kết nối khỏi danh sách định tuyến. 

- Phạm vi: 

+ Lưu trữ danh sách đăng ký của tất cả các microservices đang hoạt động (Profile, Appointment, Pharmacy, Gateway, User, Notification). 

+ Cung cấp giao diện Dashboard để Admin giám sát trạng thái hệ thống. 

# **3.2.7.3. Luồng hoạt động** 

1. Service Registration (Đăng ký): 

- Khi một Client Service (VD: APPOINTMENT-SERVICE) khởi động, nó gửi một request REST đến Eureka Server chứa thông tin meta-data (Host, Port, Health Indicator URL). 

- Cấu hình trong code: @EnableDiscoveryClient (hoặc tự động với Spring Boot mới) và eureka.client.register-with-eureka=true. 

2. Service Renewal (Gia hạn - Heartbeat): 

- Mặc định cứ 30 giây một lần, các Client Service gửi "nhịp tim" (heartbeat) báo hiệu "tôi vẫn còn sống". 

- Nếu Eureka Server không nhận được heartbeat từ một service trong vòng 90 giây, service đó sẽ bị coi là chết và bị xóa khỏi Registry (Eviction). 

71 

**Phát triển phần mềm hướng dịch vụ** 

3. Service Discovery (Khám phá): 

- Khi Gateway cần gọi PharmacyMS, nó hỏi Eureka: "Cho tôi danh sách địa chỉ của PHARMACY-SERVICE". 

- Eureka trả về danh sách (VD: 192.168.1.5:8083, 192.168.1.6:8083). 

- Gateway/Feign Client sử dụng thuật toán (thường là Round-Robin) để chọn một địa chỉ và thực hiện gọi API. 

# **3.2.7.4. Dashboard Quản trị** 

Discovery Service cung cấp một giao diện web trực quan (UI) truy cập tại <u>http://localhost:8761. Tại đây, đội ngũ kỹ thuật có thể quan sát:</u> 

- System Status: Thời gian uptime, thông tin môi trường. 

- DS Replicas: Các bản sao Eureka khác (nếu chạy HA). 

- Instances currently registered with Eureka: Danh sách quan trọng nhất, hiển thị: 

- + Application: Tên service (VD: APPOINTMENT-SERVICE). 

- + AMIs: n/a. 

- + Availability Zones: Số lượng instances (1). 

- + Status: Trạng thái link (VD: UP (1) - 192.168.1.10:8081). 

**3.2.7.5. Bảo mật & Triển khai** 

- Network Isolation: Trong môi trường Production, cổng 8761 thường không được public ra internet (thông qua Firewall hoặc Security Groups). Chỉ các services nằm trong mạng nội bộ (VPC/Private Network) mới được phép truy cập Eureka. 

- Self Preservation Mode: Eureka có chế độ "Tự bảo vệ". Nếu mạng chập chờn khiến Eureka mất kết nối với quá nhiều service cùng lúc (>85%), nó sẽ ngừng xóa các service khỏi danh sách để bảo toàn hệ thống cho đến khi mạng ổn định lại. 

# **3.2.8. Gateway Service** 

**3.2.8.1. Tổng quan về Gateway Service** 

72 

**Phát triển phần mềm hướng dịch vụ** 

- Gateway Service (GatewayMS) đóng vai trò là "cổng chính" (Single Entry Point) duy nhất của hệ thống Phòng Khám Thông Minh. Tất cả các yêu cầu từ phía Client (Web App, Mobile App) đều bắt buộc phải đi qua Gateway trước khi đến được các microservices xử lý nghiệp vụ bên trong. 

- Được xây dựng trên nền tảng Spring Cloud Gateway, dịch vụ này hoạt động như một Reverse Proxy và Edge Server. Nó không chỉ thực hiện nhiệm vụ định tuyến (Routing) dựa trên Service Discovery mà còn đảm nhiệm các mối quan tâm cắt ngang (Cross-cutting concerns) quan trọng nhất là: Xác thực (Authentication) và Bảo mật liên dịch vụ (Inter-service Security). 

# **3.2.8.3. Mục tiêu & phạm vi** 

-Mục tiêu: 

+ Centralized Access: Quy hoạch tất cả các API về một đầu mối duy nhất (Port 8080), che giấu kiến trúc hạ tầng phức tạp bên dưới. 

+ Security Enforcement: Đảm bảo 100% request đi vào các service nghiệp vụ đều đã được xác thực danh tính hợp lệ. 

+ Protocol Translation: Chuyển đổi yêu cầu từ Public Internet thành các yêu cầu nội bộ an toàn. 

- Phạm vi: 

+ Định tuyến dynamic request tới các service: User, Profile, App ointment, Pharmacy, Media, Notification. 

+ Tích hợp bộ lọc bảo mật TokenFilter để kiểm tra JWT. 

+ Inject (tiêm) các khóa bảo mật (X-Secret-Key) vào header để thực hiện bắt tay tin cậy với các microservices phía sau. 

# **3.2.8.4. Luồng hoạt động** 

GatewayMS hoạt động dựa trên cơ chế chuỗi bộ lọc (Filter Chain). Luồng xử lý một request điển hình như sau: 

1. Request Entry: Client gửi request tới http://gateway-host:8080/path. 

2. Predicate Matching: Gateway kiểm tra đường dẫn (Path) để xác định service đích (VD: /appointment/** -> appointment-service). 

73 

**Phát triển phần mềm hướng dịch vụ** 

3. Global Filter (TokenFilter): 

- Bước 1: Whitelist Check: Kiểm tra xem API có nằm trong danh sách công khai (Public) không (VD: /user/login, /user/register, /pharmacy/payment /ipn). Nếu có, cho qua ngay lập tức. 

- Bước 2: Token Validation: Nếu không phải API công khai, hệ thống kiểm tra Header Authorization. 

- Bước 3: JWT Parsing: Giải mã token để lấy thông tin userId, role. Nếu token hết hạn hoặc sai chữ ký, trả về lỗi 401 Unauthorized. 

- Bước 4: Header Injection: Trước khi chuyển tiếp, Gateway thêm các header bảo mật vào request: 

4. Forwarding: Request (đã được làm giàu header) được chuyển tới Service đích thông qua Load Balancer (lb://). 

# **3.2.8.5. Cấu hình Định tuyến (Routing Rules)** 

Các quy tắc định tuyến được cấu hình động dựa trên Service ID đăng ký với Eureka Server. 

|**Route ID**|**Path Predicate**<br>**(Client gọi)**|**Destination (Service**<br>**ID)**|**Mô tả**|
|---|---|---|---|
|user-service|/user/**|lb://USER-<br>SERVICE|Định tuyến các<br>nghiệp vụ đăng<br>nhập, đăng ký.|
|profile- service|/profile/**|lb://PROFILE-<br>SERVICE|Định tuyến<br>quản lý hồ sơ<br>Bác sĩ, Bệnh<br>nhân.|
|appointment-<br>service|/appointment/**|lb://APPOINTMEN<br>T-SERVICE|Định tuyến đặt<br>lịch, khám<br>bệnh.|



74 

**Phát triển phần mềm hướng dịch vụ** 

|pharmacy-<br>service|/pharmacy/**|lb://PHARMACY-<br>SERVICE|Định tuyến bán<br>thuốc, kho<br>hàng.|
|---|---|---|---|
|media- service|/media/**|lb://MEDIA-|Định tuyến|
|||SERVICE|upload/downloa|
||||d hình ảnh.|
|notification-|/notification/**|lb://NOTIFICATIO|Định tuyến|
|service||N-SERVICE|thông báo.|



_Bảng 3.11 Cấu hình Định tuyến Gateway Service_ 

(Note: lb:// viết tắt của Load Balancer, Gateway sẽ tự động chọn một instance khỏe mạnh từ Eureka để gọi). 

# **3.2.8.6. Cơ chế Bảo mật cốt lõi** 

Gateway không sử dụng Database. "Trái tim" của nó là class Token Filter.java thực hiện logic xác thực tập trung. 

1. Danh sách Whitelist (Public Endpoints): Các API sau không yêu cầu Token (được cấu hình cứng trong code để tránh vòng lặp xác thực): 

- /user/auth/login, /user/auth/register (Đăng nhập/Đăng ký). 

- /media/files/** (Xem ảnh công khai). 

- /pharmacy/payment/ipn (Callback thanh toán từ bên thứ 3). 

2. Cơ chế "Secret Handshake": Để ngăn chặn việc hacker (hoặc user rành kỹ thuật) bỏ qua Gateway và gọi trực tiếp vào port của Microservice (VD: gọi thẳng vào localhost:8083 của Pharmacy), Gateway thực hiện cơ chế bảo mật 2 lớp: 

- Lớp 1 (Gateway): Chỉ Gateway mới có quyền tạo ra header X-SecretKey với giá trị đúng (được cấu hình trong file properties hoặc biến môi trường). 

- Lớp 2 (Microservices): Tất cả các đều có một Filter kiểm tra header X- 

75 

**Phát triển phần mềm hướng dịch vụ** 

Secret-Key. Nếu request không có header này hoặc giá trị sai, microservice sẽ từ chối xử lý (403 Forbidden). 

# **3.2.8.7. Môi trường & Triển khai** 

- Port: 8080 (Cổng tiêu chuẩn HTTP). 

- Discovery Client: Gateway tự động đăng ký với Eureka Server để lấy danh sách IP các service con. 

- Authentication Library: Sử dụng io.jsonwebtoken (JJWT) để verify chữ ký của Access Token. 

- CORS Configuration: Gateway được cấu hình để xử lý Cross-Origin Resource Sharing (CORS), cho phép Frontend (ReactJS) chạy trên domain/port khác có thể gọi API. 

# **3.2.9. Notification Service** 

# **3.2.9.1. Tổng quan về Notification Service** 

- Notification Service là một microservice tiện ích (Utility Service) hoạt động ở chế độ nền (background worker). Nhiệm vụ duy nhất của nó là lắng nghe các sự kiện quan trọng xảy ra trong hệ thống (như "Lịch hẹn vừa được đặt", "Đơn thuốc đã kê xong") và thực hiện gửi thông báo đến người dùng cuối (Bác sĩ, Bệnh nhân). 

- Trong phiên bản hiện tại, dịch vụ tập trung vào việc gửi Email thông báo tự động thông qua giao thức SMTP (tích hợp với Gmail), đảm bảo thông tin được chuyển tải tin cậy mà không làm chậm trải nghiệm người dùng ở các service chính. 

# **3.2.9.2. Mục tiêu & phạm vi** 

- Mục tiêu: 

+ Asynchronous Processing (Xử lý bất đồng bộ): Việc gửi email (vốn tốn thời gian từ 2-5 giây) không được phép làm "treo" giao diện khi người dùng bấm nút "Đặt lịch". 

+ Decoupling (Giảm sự phụ thuộc): Appointment Service không cần biết logic gửi mail ra sao, nó chỉ cần bắn tin nhắn "Có lịch mới" và tiếp tục 

76 

**Phát triển phần mềm hướng dịch vụ** 

công việc. 

+ Reliability: Đảm bảo thông báo được gửi đi ngay cả khi tải hệ thống cao nhờ cơ chế xếp hàng của Kafka. 

- Phạm vi: 

+ Lắng nghe sự kiện từ Kafka Topic (appointment_event). 

- + Xử lý logic tạo nội dung email (Subject, Body). 

+ Kết nối với SMTP Server để gửi mail xác nhận lịch hẹn. 

# **3.2.9.3. Luồng hoạt động (Event-Driven Architecture)** 

NotificationMS hoạt động như một Kafka Consumer. Luồng dữ liệu đi theo một chiều như sau: 

1. Sự kiện phát sinh (Producer): 

- Khi AppointmentMS tạo lịch hẹn thành công, nó gửi một object AppointmentEvent (chứa email bệnh nhân, ngày giờ, tên bác sĩ) vào Kafka Topic tên là appointment_event. 

2. Tiêu thụ sự kiện (Consumer): 

- NotificationMS liên tục lắng nghe topic appointment_event. 

- Ngay khi có message mới, hàm @KafkaListener trong Notification Listener sẽ được kích hoạt. 

3. Xử lý & Gửi tin: 

- EmailService nhận dữ liệu, format nội dung email. 

- Sử dụng thư viện JavaMailSender để đẩy email tới máy chủ SMTP của Google. 

- Email được gửi tới hộp thư của bệnh nhân. 

# **3.2.9.4. Giao diện kết nối (Interface)** 

Khác với các service khác, NotificationMS không cung cấp REST API (không có Controller) cho bên ngoài gọi trực tiếp. Giao diện duy nhất của nó là qua Kafka. 

77 

**Phát triển phần mềm hướng dịch vụ** 

|**Loại giao**<br>**tiếp**|**Kênh**<br>**(Topic/Queue)**|**Dữ liệu đầu vào (Payload)**|**Hành**<br>**động**|
|---|---|---|---|
|Kafka|appointment_eve|AppointmentEvent JSON:|Gửi|
|Listener|nt|{"appointmentId":101,<br>"patientEmail":|email<br>xác nhận|
|||"user@gmail.com",|lịch hẹn|
|||"doctorName": "Dr. Strange",|thành|
|||"date": "2023-10- 20"... }|công.|



_Bảng 3.12 Giao diện kết nối NotificationMS_ 

# **3.2.9.5. Mô hình dữ liệu** 

Notification Service được thiết kế là Stateless Service (Không trạng thái). 

- Không có Database riêng: Service này không lưu trữ lịch sử gửi mail hay thông tin người dùng. Nó chỉ nhận dữ liệu, xử lý và quên đi (Fire-andforget). 

   - Dữ liệu cần thiết được truyền tải trọn vẹn trong message Kafka. 

- **3.2.9.6. Cấu hình kỹ thuật & Bảo mật** 

1. Cấu hình Kafka (application.properties): 

- spring.kafka.consumer.group-id: notificationId (Định danh nhóm consu 

- mer để Kafka quản lý offset đọc tin nhắn). 

- spring.kafka.consumer.auto-offset-reset: earliest (Đảm bảo không bị trôi tin nhắn nếu service khởi động lại). 

2. Cấu hình SMTP (Gmail): 

   - Host: smtp.gmail.com 

   - Port: 587 (TLS) 

- Security: Yêu cầu App Password (Mật khẩu ứng dụng) của Google, 

- không sử dụng mật khẩu gmail thường để bảo mật. 

3. Bảo mật: 

78 

**Phát triển phần mềm hướng dịch vụ** 

- Vì NotificationMS không lộ ra ngoài qua Gateway (không có port public HTTP handling business), nó được bảo vệ tự nhiên khỏi các tấn công trực tiếp từ internet. 

- Bảo mật dựa trên việc kiểm soát quyền truy cập vào Kafka Cluster và thông tin xác thực SMTP. 

# **3.2.10. Chatbot (Chatbot Service)** 

# **3.2.10.1. Tổng quan về Chatbot** 

- Chatbot là thành phần hỗ trợ người dùng trong HMS thông qua hội thoại tự nhiên: hướng dẫn thao tác trên hệ thống, tra cứu thông tin cơ bản, hỗ trợ đặt lịch, giải đáp FAQ, và điều hướng tới chức năng phù hợp (ví dụ: “xem lịch hẹn”, “tạo bệnh án”, “tìm bác sĩ theo chuyên khoa”…). 

- Về kiến trúc, Chatbot có thể triển khai dưới dạng microservice riêng (Chatbot). Tương tự các service nội bộ khác, Chatbot không được client gọi trực tiếp; mọi request đi qua API Gateway (GatewayMS), tra cứu qua Eureka và forward xuống Chatbot. Gateway gắn header nội bộ X-Secret-Key để chặn truy cập trực tiếp vào port nội bộ. 

# **3.2.10.3. Mục tiêu & phạm vi** 

- Cung cấp trải nghiệm hỏi–đáp nhanh và hướng dẫn sử dụng cho người dùng. 

- Hỗ trợ ngữ cảnh hội thoại theo phiên (session) để trả lời liên tục, nhất quán. 

- Có thể tích hợp “knowledge base” nội bộ (FAQ, quy trình, hướng dẫn) để trả lời bám sát HMS. 

- Không thay thế nghiệp vụ lõi của các service khác: Chatbot chỉ “tư vấn/điều hướng” và khi cần thao tác nghiệp vụ thì hướng người dùng tới API/chức năng tương ứng (Appointment/Profile/MedicalRecord…). 

# **3.2.10.4. Luồng hoạt động trong kiến trúc Microservices** 

- Client (Web/Mobile) tới GatewayMS tới tra cứu Eureka tới route tới Chatbot 

79 

**Phát triển phần mềm hướng dịch vụ** 

- Gateway gắn X-Secret-Key 

- Chatbot: Xác thực JWT (nếu hội thoại gắn với user) 

   - + Lấy/ghi ngữ cảnh hội thoại (session, lịch sử tin nhắn) 

   - + Tra cứu Knowledge Base nội bộ để tăng độ chính xác 

   - + Sinh câu trả lời và trả về client 

- Luồng tiêu biểu (Chat): 

   1. Client gửi POST /chatbot/chat (message + sessionId?) tới Gateway. 

   2. Gateway route tới Chatbot, kèm X-Secret-Key. 

   3. Chatbot xác thực user (JWT), nạp lịch sử hội thoại theo sessionId. 

4. Chatbot tạo câu trả lời (và/hoặc gợi ý hành động: “mở màn hình đặt 

lịch”). 

   5. Lưu message/response vào DB, trả response về Gateway → Client. 

# **3.2.10.5. Danh sách API** 

|**Nhóm**|**Method**|**Endpoint**|**Mô tả**|**Yêu cầu**|<br>**Request**|**Response**|
|---|---|---|---|---|---|---|
|Chat|POST|/chatbot/<br>chat|Gửi tin<br>nhắn,<br>nhận trả<br>lời|JWT|{ sessionId?,<br>message }|{ sessionId ,<br>reply,|
|Sessio<br>n|POST|/chatbot/s<br>essions|Tạo<br>phiên hội<br>thoại mới|<br>JWT|{ title? }|{ sessionId<br>}|



80 

**Phát triển phần mềm hướng dịch vụ** 

|Sessio<br>n|GET|/chatbot/s<br>essi ons|Danh<br>sách<br>session<br>của user|JWT|—|{items: [..] }|
|---|---|---|---|---|---|---|
|Messa<br>ge|GET|/chatbot/<br>sessions/<br>{id}/mes<br>s ages|Lịch sử<br>tin nhắn|JWT|—|{ messages<br>: [..] }|
|Feedba<br>ck|<br>POST|/chatbot/<br>feedback|Gửi đánh<br>giá câu<br>trả lời|<br>JWT|{sessionId,<br>messageId,<br>rating,<br>note? }|{message<br>}|
|Admin|POST|/chatbot/k<br>no<br>wledge|Thêm/cậ<br>p nhật dữ<br>liệu<br>FAQ/KB|<br>JWT<br>(ADM<br>IN)|{<br>title,<br>content, tags?<br>}|{id, message }|



_Bảng 3.14 Danh sách API Chatbot Service_ 

# **3.2.10.6. Bảo mật & phân quyền** 

- Gateway: là điểm vào duy nhất, thêm X-Secret-Key, xử lý CORS/rate limit. 

- Chatbot: 

   - + Check X-Secret-Key để chặn gọi thẳng vào service. 

   - + JWT để gắn hội thoại với user, giới hạn truy cập session theo user_id. 

- + Bảo vệ dữ liệu nhạy cảm (PHI/PII): hạn chế log nội dung nhạy cảm; 

- có thể mask dữ liệu khi ghi log. 

+ Chống lạm dụng: giới hạn độ dài message, số request/phút, chặn prompt độc hại (ở mức cơ bản) 

81 

**Phát triển phần mềm hướng dịch vụ** 

# ➢ **Luồng hoạt động tổng quát của hệ thống** 



<!-- Start of picture text -->
Client<br>(Web/Mobile)<br>REST API Request<br>Direct Access<br>GatewayMS Eureka-Server<br>Al Medical Chatbot<br>UserMS AppointmentMS PharmacyMS (Python)<br>Direct<br>Access<br>Feign Client<br>(Process Payment)<br>ProfileMS Kafka Event PaymentMS<br>Upload API Kafka Event<br>mediaMS NotificationMS<br><!-- End of picture text -->

Microservices Architecture Workflow Diagram - Direct Gateway Access 

_Hình 3.5 Luồng hoạt động tổng quát của hệ thống_ 

- Luồng hoạt động tổng quát của hệ thống 

1. Khởi tạo Yêu cầu (Request Initiation) Người dùng (Bệnh nhân, Bác sĩ, Quản trị viên) thao tác trên giao diện Frontend (Web/Mobile). Ứng dụng client đóng gói dữ liệu vào một HTTP Request (định dạng JSON) và gửi đến địa chỉ duy nhất của hệ thống là API Gateway. 

2. Xác thực và Định tuyến (Authentication & Routing - Gateway Layer) GatewayMS đóng vai trò là "người gác cổng", thực hiện hai nhiệm vụ chính: 

- Bảo mật: Bộ lọc TokenFilter chặn request để kiểm tra Authorization Header. Hệ thống giải mã JWT Token, xác thực danh tính và trích xuất quyền hạn (Role) cùng ID hồ sơ (profileId). 

- Định tuyến: Nếu Token hợp lệ, Gateway tra cứu Eureka Server (Service Discovery) để lấy địa chỉ IP và Port thực tế của Microservice đích (ví dụ: USER-SERVICE, APPOINTMENT-SERVICE) và chuyển tiếp request đi. 

3. Xử lý Nghiệp vụ (Business Logic Processing - Service Layer) Tại Microservice đích, yêu cầu đi qua Controller xuống tầng Service để xử lý logic: 

82 

**Phát triển phần mềm hướng dịch vụ** 

- Xử lý nội bộ: Service thực hiện các quy tắc nghiệp vụ (ví dụ: tính toán tổng tiền, kiểm tra trạng thái thuốc). 

- Giao tiếp liên dịch vụ (Sync): Nếu cần dữ liệu từ service khác (ví dụ: AppointmentMS cần thông tin Bác sĩ từ ProfileMS), hệ thống sử dụng Feign Client để gọi API nội bộ một cách đồng bộ, đảm bảo dữ liệu được xác thực chéo. 

4. Truy xuất và Đồng bộ Dữ liệu (Data Access & Event Driven) Hệ thống xử lý dữ liệu theo cơ chế lai (Hybrid): 

- Lưu trữ (Persistence): Tầng Service gọi Repository để thao tác trực tiếp với Database riêng biệt của mình (MySQL) để đảm bảo tính độc lập dữ liệu (Database per Service). 

- Đồng bộ bất đồng bộ (Kafka): Đối với các tác vụ quan trọng cần cập nhật dữ liệu sang nhiều service khác (như "Thanh toán thành công" cần "Trừ kho"), Service nguồn sẽ bắn một sự kiện (Event) lên Kafka Topic. Các Service liên quan sẽ lắng nghe và tự động cập nhật Database của mình mà không làm gián đoạn luồng chính. 

5. Tích hợp Trí tuệ Nhân tạo (AI Integration Layer) Nếu yêu cầu là tư vấn sức khỏe (POST /chat), request được chuyển đến AI Service (Python). Tại đây, hệ thống không chỉ dựa vào mô hình ngôn ngữ (LLM) mà còn truy vấn trực tiếp cơ sở dữ liệu (appointmentdb, profiledb) để lấy ngữ cảnh lịch sử bệnh án, tạo ra câu trả lời được cá nhân hóa chính xác nhất. 

6. Phản hồi (Response) Kết quả xử lý (Thành công/Thất bại, Dữ liệu tìm kiếm, hoặc Câu trả lời AI) được đóng gói thành JSON chuẩn (DTO) và trả ngược lại theo quy trình: Microservice/AI Service -> API Gateway -> Client Frontend. Frontend hiển thị kết quả trực quan cho người dùng. 

**3.3. Thiết kế Frontend** 

**3.3.1. Giao diện trang chủ** 

83 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
cungNhéo Đāng Kj<br><!-- End of picture text -->



<!-- Start of picture text -->
Nhanh Chóng & Tin Li<br>Dit Lich Ngay Đang Nhàp<br>Tai Sao Chon<br>曲<br><!-- End of picture text -->

# _Hình 3.6 Giao diện trang chủ_ 

- Trong giao diện này, người dùng có thể chọn Đăng ký hoặc Đăng nhập. Khi Đăng ký, client gửi request gọi POST /user/register (UserMS) để tạo tài khoản, gọi thêm POST /profile / POST /profile/patient/add (ProfileMS) để khởi tạo hồ sơ. Khi Đăng nhập, client gọi POST /user/login (UserMS) để xác thực và nhận JWT, sau đó gọi GET /profile/patient/get/{id} (ProfileMS) để lấy thông tin hồ sơ hiển thị. 

# **3.3.2. Giao diện đăng nhập** 



<!-- Start of picture text -->
TPVK<br>Login<br>admin@gmail.com<br>Dăng Nhp<br>Chua có tal khoān? Đǎng Ký<br><!-- End of picture text -->

_Hình 3.7 Giao diện đăng nhập_ 

84 

**Phát triển phần mềm hướng dịch vụ** 

- Trong giao diện Login này, người dùng nhập email và mật khẩu rồi nhấn “Đăng Nhập” để xác thực tài khoản. Khi đó client gọi API POST /user/login (User Service – UserMS) để kiểm tra thông tin đăng nhập và nhận JWT (access token). 

- Sau khi đăng nhập thành công, để hiển thị thông tin người, client thường gọi thêm GET /profile/patient/getProfileId/{id} (ProfileMS) và điều hướng người dùng vào đúng màn hình theo role (Admin/Doctor/Patient). 

**3.3.3. Giao diện đăng kí** 



<!-- Start of picture text -->
TPVK<br>Đăng Ký<br>Patlent Doctor<br>Name<br>Email<br>Confirm Password<br>Đăng Ký<br><!-- End of picture text -->

_Hình 3.8. Giao diện đăng kí_ 

- Trong giao diện Đăng ký này, người dùng chọn loại tài khoản Patient hoặc Doctor, sau đó nhập họ tên, email, mật khẩu và xác nhận mật khẩu, rồi nhấn “Đăng Ký” để tạo tài khoản mới. Khi đó client gọi API POST/user /register (User Service – UserMS) để lưu thông tin đăng ký và tạo user kèm role tương ứng. 

- Sau khi đăng ký thành công, hệ thống thường khởi tạo hồ sơ ban đầu cho người dùng bằng cách gọi POST /profile hoặc POST/profile/patient/add (Profile Service – ProfileMS), sau đó điều hướng người dùng sang màn hình Đăng nhập. 

**3.3.4. Các giao diện phía bệnh nhân** 

**3.3.4.1. Giao diện trang tổng quan bệnh nhân** 

85 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
TPVK Thodt tam<br>Chào mìma tra lai<br>tam tam<br>PENT AB-.43242<br>  nh Binh nhån<br>Trang táng quan 120+ 120+<br> Hö'er<br>Q Bdo et Tham quan q Thuc<br>2025<br>曾Lich hen 0-MThude Ma 85°9 10ml<br> Cing dähg Thuõe Ma 85'11-041 Vién nén<br>11-0Thue an thån 50mo<br>Thuđe Ma 85'1 Vän nén<br>1-01<br>Phān bölý do khám benh Cuac hen<br>22% Khám tim michbaesif 10/12/2025349AM<br>Bnh baesit 10/12/2025<br>Khám thān kinh 4:49AM<br>baesif 10/12/2025<br>Khóm thån kinh 116 PM<br>5 Q 50%<br>George Brown 15/12/2025<br>klóim sta ltvie cám tu 716 AM<br><!-- End of picture text -->

_Hình 3.9 Giao diện trang tổng quan bệnh nhân_ 

- Trong giao diện Dashboard (Patient) này, người dùng chủ yếu xem tổng quan: thông tin cá nhân, số lần khám/bệnh nhân, biểu đồ lý do khám, danh sách cuộc hẹn gần đây và một số thuốc/đơn thuốc. Khi tải trang, client sẽ gọi các API sau: 

+ Lấy thông tin người dùng + hồ sơ hiển thị (tên, avatar, mã BN…): GET/profile/patient/getProfileId/{id}(ProfileMS) 

+ Lấy thống kê tổng quan (số lần khám, số bệnh nhân/đã khám…): GET/appointment/countByPatient/{patientId} 

+ Lấy danh sách cuộc hẹn sắp tới:GET /appointment /getAllByDoctor /{doctorId}(AppointmentMS) 

+ Lấy dữ liệu biểu đồ “phân bố lý do khám”: GET /appointment/count Reasons (AppointmentMS) 

**3.3.4.2. Giao diện hồ sơ bệnh nhân** 

86 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
Thoát tom<br>3TPVK<br>tam Chinh Stha<br>tamdoo1742005@gmail.com<br>tam<br>PATIENT<br>Trang tông quan Thông tin cá nhān<br>Hö'sd Ngdy sinh 03/12/2025<br>0<br>SDT 3333333333<br>Lich hen<br>Đia chi 43242<br> Cöng Đöhg<br>CCCD 3333333333<br>Nhóm mdu AB-<br>Di óng<br><!-- End of picture text -->

_Hình 3.10 Giao diện hồ sơ bệnh nhân_ 

- Trong giao diện Hồ sơ (Profile) này, người dùng chủ yếu xem thông tin cá nhân (ngày sinh, SĐT, địa chỉ, CCCD, nhóm máu, dị ứng…) và có thể nhấn “Chỉnh sửa” để cập nhật hồ sơ. 

+ Khi mở trang Hồ sơ, client gọi API GET/profile/patient/getProfileId 

/{id} (Profile Service – ProfileMS) để lấy dữ liệu hồ sơ hiện tại (kèm header Authorization: Bearer <JWT>). 

+ Khi người dùng nhấn “Chỉnh sửa” và lưu thay đổi, client gọi API PUT 

/profile/patient/update (ProfileMS) để cập nhật các trường thông tin (request body chứa các field được sửa). 

+ Nếu ảnh đại diện lấy từ Media Service, client gọi thêm GET/ media/{iid} để load avatar và khi đổi avatar thì gọi POST /media/upload. 

**3.3.4.3. Giao diện xem danh sách bác sĩ của bệnh nhân** 

87 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
TPVK Bác sī Thodt tam<br>Tim kiêm báo si theo tên hoo email...<br>Hin th 10 / 102 bác sī Sö'lugng môr trang 10<br>tam<br>PATIENT<br>George Brown Francisco Morgan Erica Salinas Charles Clark<br>Trang tông quan M M M<br>dr_tama_1765336039067@gmall.com dr_oalexander_1765336039770@gmail.cor dr_smallfelicia_1765336040058@gmail.co: dr_gdaniels_1765336040441@gmail.com<br>■ Hö*8g +84 +84 +84 +84<br>a R R<br>¿n Bóc sī WRN Ndm Nǎm Năm<br>uh oin<br> Cng Đöhg Christopher Gonzales Chne an Mark Avila Luis Barnes<br>dr_vmarshall_1765336040835@gmall.com dr_kellyenk_1765336041165@gmall.com dr_garygood_1765336041468@gmail.com dr_hperez_1765336041685@gmall.com<br>C+84 +84 C+84 C+84<br>R R R<br>Ndm Ndm Nǎm Nǎm<br><!-- End of picture text -->

_Hình 3.11 Giao diện xem danh sách bác sĩ phía bệnh nhân_ 

- Trong giao diện Bác sĩ (Doctors) này, người dùng có thể xem danh sách bác sĩ, tìm kiếm/lọc theo tên/email và phân trang (chọn số lượng mỗi trang). Khi tải trang, client gọi API để lấy danh sách bác sĩ và thông tin hiển thị (tên, email, giới tính/tuổi…). 

+ Khi mở trang danh sách bác sĩ, client gọi: GET /profile/doctor/getAll (Profile Service – ProfileMS) để lấy danh sách bác sĩ. 

+ Người dùng tìm kiếm nhập tên hoặc phân trang. 

# **3.3.4.4. Giao diện đặt lịch hẹn phía bệnh nhân** 



<!-- Start of picture text -->
TPVK Thodt tom<br>+ Dt lich Hôm nay Săp taf Đā quā m  Tù khóa tim kiêhm<br>tam Bác sī Thal glan hnLý do Ghi chú Träng thái 4<br>PATIENT<br>Không cuc hn não đuo tim thđy.<br> Trang tâng quan □ □<br>■ Hδ'sα « < > » 0 - 0 cta 0 cuc hęn 10<br>Q Bác sī<br>苗Lich hen<br> Cng Đöhg<br>由<br><!-- End of picture text -->

_Hình 3.12 Giao diện đặt lịch hẹn phía bệnh nhân_ 

88 

**Phát triển phần mềm hướng dịch vụ** 

- Trong giao diện Lịch hẹn (Appointments) này, người dùng có thể xem danh sách cuộc hẹn, lọc theo trạng thái (Hôm nay / Sắp tới / Đã qua), tìm kiếm, và nhấn “Đặt lịch” để tạo cuộc hẹn mới. 

+ Khi mở trang Lịch hẹn, client gọi API lấy danh sách cuộc hẹn của bệnhnhân:GET/appointment/getAllByPatient/{patientId}(AppointmentMS) 

+ Khi người dùng lọc Hôm nay / Sắp tới / Đã qua hoặc tìm kiếm, client gọi lại API danh sách. 

+ Khi người dùng nhấn “Đặt lịch” và xác nhận thông tin, client gọi: POST /appointment/schedule (AppointmentMS) để tạo cuộc hẹn. 

+ Nếu người dùng chọn huỷ cuộc hẹn từ danh sách (khi có nút huỷ), client gọi:PUT /appointment/cancel/{appointmentId} (AppointmentMS) để huỷ. 

# **3.3.5. Các giao diện phía bác sĩ** 

# **3.3.5.1. Giao diện trang tổng quan phía bác sĩ** 



<!-- Start of picture text -->
Chào mùng tró lai<br>bacsi1<br>Tim mch, Khoa Sán - Ph khoo<br>bacsi1<br>DOCTOR Cuc hn 120+ Bnh nhän 120+<br>Tràng tâng quan<br>Höna Cuc hen Bnh nhān<br>2025 2025<br>Bnh nhån<br>Lch hn<br>GeNhà thu<br>Cng Đöhg<br>Phân b8lý do khám bnh Bnh nhān<br>2025<br>57% 14%<br>Bnh<br><!-- End of picture text -->

_Hình 3.13 Giao diện trang tổng quan phía bác sĩ_ 

- Khi bác sĩ mở màn hình Trang tổng quan (Doctor Dashboard), frontend sẽ gọi API tổng hợp dữ liệu theo bác sĩ đang đăng nhập để hiển thị các thẻ như “Cuộc hẹn”, “Bệnh nhân”, biểu đồ phân bố lý do khám và các số liệu theo năm. Backend dựa vào token đăng nhập để xác định doctorId và trả về JSON gồm tổng số cuộc hẹn, tổng số bệnh nhân, dữ liệu trend/line chart theo 

89 

**Phát triển phần mềm hướng dịch vụ** 

thời gian và dữ liệu phân bố để frontend vẽ các biểu đồ. Khi người dùng đổi năm/bộ lọc (nếu có), frontend truyền lại year/from-to và gọi lại API để cập nhật các widget trên dashboard. 

# **3.3.5.2. Giao diện hồ sơ bác sĩ** 



<!-- Start of picture text -->
PTVK<br>Thoát bacsit<br>bacsi1<br>Chinh São<br>bacsi1 bocsi1@gmail.com<br>DOCTOR<br>Thông tin cá nhān<br>quan Ngdy sinh 02/12/2025<br>SDT 333333333<br>Bnh nhån<br>Đa chi ff<br>Ljch hęn<br>Nhà thuδc S&'Gidy phép CCCCCCCCCECCECCCCCEC<br>Cng Đöhg Chuyên môn Tim mch<br>Khoa Khoa Sán - Php khoa<br><!-- End of picture text -->

_Hình 3.14. Giao diện hồ sơ phía bác sĩ_ 

- Ở màn hình Hồ sơ bác sĩ (Profile), khi trang được mở frontend sẽ gọi 

- API lấy thông tin hồ sơ của bác sĩ đang đăng nhập để hiển thị các trường như ngày sinh, SĐT, địa chỉ, số giấy phép, chuyên môn, khoa… backend dựa vào token để xác định đúng tài khoản và trả về JSON chứa toàn bộ thông tin cá nhân để bind lên UI. 

- Khi bấm nút Chỉnh sửa, frontend có thể gọi thêm GET /doctors/me (nếu cần load lại dữ liệu vào form) rồi cho người dùng sửa. Khi nhấn lưu, frontend gửi với các field đã thay đổi như { dob, phone, address, licenseNumber, specialty, departmentId }. Nếu có ảnh đại diện thì thường upload qua trước để lấy avatarUrl, sau đó cập nhật profile với avatarUrl. Sau khi cập nhật thành công, frontend gọi lại API lấy profile (hoặc cập nhật state) để hiển thị thông tin mới trên màn hình. 

# **3.3.5.3. Giao diện xem danh sách bệnh nhân của bác sĩ** 

90 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
PTVK Thodt bacsi1<br>Bnh nhân<br>bacsi1<br>DOCTOR<br>Tim kiê bnh nhân theo tên hoc email.. Sö'lung môttrang 10<br>Trang tông quan Hin th 10 / 401 bnh nhån<br>Hö'sd<br>Natalie Jennifer Mary Tanya<br> Bnh nhān Rhodes Kelly Freeman Washington MD<br>Lich hn pat_ericella_1765336070800@gmall.co pat_ywhite_1765336071141@gmal.compat_jonathanmyera_1765336071455@gpat_myersjason_17653360717q8@gmall<br>+84 +84 +84 C+84<br>G Nhà thuõ R R<br> Cng đöhg<br>Michelle Lindsay Christopher Rebecca<br>Wolfe Goodman Barnes Gibson<br>pot_matthewsmith_1765336072215@gn pat_jhammond_1765336072556@gmalpot_corywilliams_1765336072863@gm pat_mark38_1765336073170@gmall.col<br>+84 +84 +84<br>2<br>AI 由<br><!-- End of picture text -->

_Hình 3.15. Giao diện xem danh sách bệnh nhân phía bác sĩ_ 

- Ở màn hình Bệnh nhân (góc nhìn Bác sĩ), khi mở trang frontend sẽ gọi API lấy danh sách bệnh nhân mà bác sĩ được phép xem theo phân trang để hiển thị dạng thẻ (card). , backend dựa vào token để xác định doctorId rồi trả về JSON gồm danh sách bệnh nhân và total để hiển thị “Hiển thị …/… bệnh nhân”. Khi bác sĩ nhập ô tìm kiếm theo tên hoặc email, frontend gọi lại API và thêm tham số keyword/q để backend lọc kết quả. Khi đổi “Số lượng mỗi trang” hoặc chuyển trang, frontend cập nhật limit/page và gọi lại API để lấy dữ liệu tương ứng. Nếu bác sĩ bấm vào một bệnh nhân, frontend sẽ gọi để lấy chi tiết hồ sơ và điều hướng sang trang thông tin bệnh nhân/lịch sử khám. 

# **3.3.5.4. Giao diện xem danh sách lịch hẹn của bác sĩ** 



<!-- Start of picture text -->
Höm nay Săp taf Dã quo :: Tù khóa tim kiêm<br>baosif<br>DOCTOR Bjnh nhån SDT Thol glon hąn Lydo Ghi chú 会 Trang thái<br>Trang tông quon Không cuc hn nào đue tlm thǎy.<br>■ Hösa<br>«<>>0- 0 cia 0 cuc hen<br>Bnh nhån<br>前Lich hen<br>Nhà thu<br> Cng đöhg<br><!-- End of picture text -->

_Hình 3.16 Giao diện xem danh sách lịch hẹn phía bác sĩ_ 

91 

**Phát triển phần mềm hướng dịch vụ** 

- Ở màn hình Lịch hẹn (bác sĩ) như hình, frontend lấy dữ liệu bằng cách gọi API danh sách cuộc hẹn của bác sĩ theo tab lọc + phân trang. Khi vào trang, mặc định tab Hôm nay . Khi chuyển sang Sắp tới hoặc Đã qua, frontend chỉ đổi tham số lọc rồi gọi lại API để lấy danh sách tương ứng. Ô Từ khóa tìm kiếm sẽ thêm keyword để lọc theo tên bệnh nhân/SĐT/lý do, còn các biểu tượng sắp xếp ở header cột sẽ đổi tham số sort (theo thời gian, trạng thái…) và reload. Khi bấm chuyển trang hoặc đổi số dòng mỗi trang, frontend cập nhật page/limit rồi gọi lại API để render dữ liệu mới. Nếu bấm vào một cuộc hẹn để xem chi tiết, frontend gọi API để lấy thông tin đầy đủ của cuộc hẹn. 

# **3.3.5.5. Giao diện xem danh sách bệnh nhân khám của bác sĩ** 



<!-- Start of picture text -->
PTVK bacel1<br>Doshboard / Cujic hen / Chi t<br>bacert<br>DOCTOR<br>tam CANCELLED<br>Trang ting quan Emall: tomdao1742005@gmalicom SDT: 3333333333<br>Lý do: Khdm tlm much That glan hπ Nc 3:49 SA Th Tu, 10 thdng 12, 2025<br>Hö'ar Bdc et: bacei1<br>Bnh nhđn<br>hçn Bem thalh Bdo cão<br>DoNhd thadk<br>Kayword Sworch<br>Cing đühg<br>Bde sf Ngày ké đon thuc Thude Ghi chú<br>bocalt 10/12/2025<br>bocal1 10/12/2025<br>bocal1 15/12/2025<br>bocal1 16/12/2025<br>>> 1-4 cãa 4 muc<br>由<br><!-- End of picture text -->

_Hình 3.17 Giao diện xem danh sách bệnh nhân đã khám phía bác sĩ_ 

- Ở màn hình Chi tiết cuộc hẹn (Doctor), khi trang được mở frontend sẽ 

- gọi API lấy thông tin chi tiết của cuộc hẹn theo appointmentId để hiển thị phần header (tên bệnh nhân, email, SĐT, lý do khám, bác sĩ, thời gian hẹn, trạng thái). Request thường là , backend trả về đầy đủ dữ liệu cuộc hẹn và thông tin bệnh nhân liên quan để bind lên UI. 

- Bên dưới, tab Đơn thuốc sẽ gọi API lấy danh sách đơn thuốc gắn với cuộc hẹn hoặc bệnh nhân để hiển thị bảng lịch sử. Ô Keyword Search sẽ thêm tham số keyword để lọc danh sách đơn thuốc. Nút Đơn thuốc (tạo mới) sẽ mở 

92 

**Phát triển phần mềm hướng dịch vụ** 

form kê đơn; khi lưu frontend gửi với body chứa appointmentId, danh sách thuốc và hướng dẫn dùng. Mỗi dòng có nút xem sẽ gọi để xem chi tiết, còn nút xóa sẽ gọi rồi reload lại danh sách. Tab Báo cáo (nếu bật) sẽ tương tự: gọi API lấy/tạo báo cáo khám theo Id và cập nhật lại dữ liệu sau khi lưu. 

# **3.3.5.6. Giao diện xem báo cáo của bác sĩ** 



<!-- Start of picture text -->
Tol baçsit<br>Doshboard / Cujc h,n / Chil tijt<br>tam CANCELLED<br>Emailt tamdoo1742005@gmall.com SDT:3333333333<br>Lý da: Khdm tim mych Thet gian hgn: úc 3:49 SA Thà Tu, 10 tháng 12, 2025<br>Bde st: bocol<br> Don thuôb Bdo aão<br>@ Kuyword Search<br>Bde sl Chán doán Ngày to báo edo Ohl ehú<br>bocei1 ta 10/12/2025<br>bocai1 tnd 10/12/2025<br>bocel1 U 15/12/2025<br>bocelt ung thd 16/12/2025<br>» 1-4 cia 4 myΩ<br><!-- End of picture text -->

_HÌnh 3.18 Giao diện xem báo cáo phía bác sĩ_ 

- Ở màn hình Lịch hẹn (góc nhìn Bác sĩ), khi mở trang frontend sẽ gọi API lấy danh sách cuộc hẹn của bác sĩ theo trạng thái và phân trang để hiển thị dạng bảng. Mặc định tab Hôm nay sẽ gửi request). Khi nười dùng chuyển sang tab Sắp tới hoặc Đã qua, frontend chỉ thay tham số lọc rồi gọi lại API để load dữ liệu tương ứng. Ô Từ khóa tìm kiếm sẽ thêm tham số keyword/q để lọc theo tên bệnh nhân/SĐT/lý do khám. Các nút sắp xếp ở header cột (bệnh nhân, SĐT, thời gian hẹn, trạng thái…) sẽ đổi tham số sort và gọi lại API. Khi chuyển trang hoặc đổi số dòng mỗi trang, frontend cập nhật page/limit và reload danh sách. Nếu bấm vào một dòng cuộc hẹn để xem chi tiết/ghi chú, frontend sẽ gọi API để lấy thông tin đầy đủ của cuộc hẹn. 

**3.3.5.7. Giao diện xem danh sách thuốc của bác sĩ** 

93 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
PTVK Thodt bacel<br>bacai1 口  Keyword Swarch<br>DOCTOR<br>Tên Léu luęng Hàng töh Danh mge Lopl Nhà 8X Gld<br>Trnb ug unu<br>opuod gonu 100 -1 Glim dou Vién nén g 33333<br>Hö'er<br>Thučc an thān 50mg 5 Kháng tnh SI rò Tàm 1000000<br>Bnh nhån<br>Thuðò M♂ 88*1 vin nn 998 Sät khuín _ow qonu DHG Pharmo 70282<br>Ljch hçn<br>Thučc M8 88°2 500mg 991 Chähg d àng Thuõò tlém Traphoco 93988<br>Nesthudò<br>Thuðò M3 sö'3 500mg 985 Vitamin Vin nén Pfzut 73764<br>Cing Đöhg<br>Thučb M8 88°4 10ml 924 Sät khuín ou n Sanof 33641<br>Thučà M3 sö*5 10ml 1000 Vitamin ou onu Sanof 36640<br>Thuôb M♂ 88°6 10ml 1000 Chähg dj àng Viēn nén Pfzut 79255<br>Thuőt M3 s87 Vién nén 1000 Sät khuín Thuõò mo" DHG Pharmo 18005<br>Thuőb M3 88°8 10ml 1000 Glim dou Viēn nén Pfzur 29432<br>2 3 1- 10 cão 353 myc<br><!-- End of picture text -->

_Hình 3.19 Giao diện xem danh sách thuốc phía bác sĩ_ 

- Ở màn hình Nhà thuốc (bác sĩ) như hình, frontend sẽ gọi API lấy danh sách thuốc để hiển thị bảng theo phân trang và hỗ trợ tìm kiếm/sắp xếp. Khi load trang, hệ thống gửi request kiểu (kèm token), backend trả về danh sách thuốc với các cột như tên, liều lượng, hàng tồn, danh mục, loại, nhà sản xuất, giá và total để hiển thị “1–10 của … mục”. Khi người dùng nhập ô Keyword Search, frontend gọi lại API và thêm tham số để lọc theo tên thuốc/danh mục/nhà sản xuất. Khi bấm sắp xếp ở header cột (ví dụ theo Tên), frontend đổi tham số) rồi reload. Khi chuyển trang hoặc đổi số dòng mỗi trang, frontend cập nhật page/limit và gọi lại API để lấy dữ liệu tương ứng. 

# **3.3.6. Các giao diện phía Admin** 

# **3.3.6.1. Giao diện trang tổng quan Admin** 

94 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
e Syrtem Admenietrotr<br>Cue hen &Bimh mhdn 8n Bdo f<br>Trong ting quan<br>à Burth nhdn<br>Phān b5'lý do khám bnh Thutic<br>8x Bdo<br>2Genaral Checkup<br>2 Edng ký Bda  hing th<br>9e Thula Bnh W Dertal Cleaning Thudic an thàn10n Horg th s0mg<br>@Ey= Exam<br>Thudic Mé Sd'1 Viln nkn<br> Bán Hang DHa Thome rergth 200<br>Phylual Tharopy<br>054% ●12% +2% Thudie Me Sa'2 500mg<br>875 025 *2%42% Voocination Harg th 1)<br>Bnh nhān Bde st<br>Doutor lint plocwholder<br><!-- End of picture text -->

_Hình 3.20 Giao diện trang tổng quan phía admin_ 

- Khi mở màn hình Trang tổng quan, frontend sẽ gọi API lấy dữ liệu dashboard bằng request GET . Thường sẽ có 2 cách lấy dữ liệu: gọi một endpoint tổng hợp để backend trả về luôn các số liệu (tổng cuộc hẹn/bệnh nhân/bác sĩ), dữ liệu biểu đồ phân bố, danh sách cuộc hẹn hôm nay và danh sách thuốc; hoặc gọi nhiều endpoint riêng song song. Sau khi nhận response JSON, frontend map dữ liệu vào từng widget (thẻ số liệu, biểu đồ, list). Nếu có lọc theo ngày, frontend truyền ngày qua query param và reload lại dữ liệu theo bộ lọc. 

# **3.3.6.2. Giao diện xem thông tin bệnh nhân của admin** 

95 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
Pulso System Administroter<br>Bnh nhān<br> Tm kiém bunh mhdn theo tn haso mall. st'lu,ng ml trong<br>Thang ting quan<br>Min th) 10 / 401 bjnh nhãn<br>Bnh mhn<br>Ba Bdu nt Natalia Rhodies Jennifer Kally HerayRman Tonya Washington MD<br>2 Eđng Kj Bdo ef<br>GoThulà 曲<br>Kho<br>Michele Woife Lindsay Goodman Christapher Barmes Rebecca Gibson<br>Bdn Hang<br>-84<br><!-- End of picture text -->

_Hình 3.21 Giao diện xem bệnh nhân phía admin_ 

- Khi vào màn hình Bệnh nhân, frontend sẽ gọi API lấy danh sách bệnh nhân theo phân trang để hiển thị các thẻ (card). Mặc định hệ thống gửi request, kèm. Khi người dùng nhập vào ô tìm kiếm (tên/sđt/email), frontend sẽ gọi lại cùng endpoint nhưng thêm tham số tìm kiếm, để backend lọc dữ liệu và trả về JSON gồm danh sách bệnh nhân và tổng số bản ghi. Khi người dùng chuyển trang, frontend tăng page và gọi lại API để load dữ liệu trang mới; còn khi bấm vào từng bệnh nhân, frontend sẽ gọi API để lấy chi tiết và chuyển sang màn hình hồ sơ bệnh nhân. 

# **3.3.6.3. Giao diên xem bác sĩ của admin** 



<!-- Start of picture text -->
Pulse Bác sī Thodt System Administrator<br>Tim kiêm bác sī theo tên hoc emall.. Sö'luęng môī trong 10<br>System Administrator<br>ADMIN<br>Hiėn th; 10 / 102 bác sl<br>Trang tông quan George Brown Francisco Morgan Erica Salinas Charles Clark<br>Bênh nhân dr_jaime_17555600067@gmall.com dr_alexander_17555600070@gmoil.cxdr_smollselou_17555600058@gmail.codr_adamab_175556040441@gmoil.com<br>+04 +04 +04<br>Bác ai R. R.<br>前Nǎm 苗Năm 苗Nǎm 前Năm<br>Đǎng Ký Bác sī<br>#Thuőc CG ChristopherGonzales Chloe Nguyen Mark Avila Luis Barnes<br>dr_kellyenic_175556041107@gmail.codr_garygood_175556041467@gmail.cdr_hperez_175556041605@gmail.com<br>Kho dr_vmanhall_175556040835@gmoil.c +04 +04 +04<br>+04 R R R-<br>Bán Hǎng R- 苗Nǎm Nǎm 苗Nǎm<br>苗Nǎm<br><!-- End of picture text -->

_Hình 3.22 Giao diện xem bác sĩ phía admin_ 

96 

**Phát triển phần mềm hướng dịch vụ** 

- Khi vào màn hình Bác sĩ, frontend sẽ gọi API lấy danh sách bác sĩ theo phân trang để render các thẻ thông tin. Mặc định sẽ gửi giá trị limit lấy từ ô “Số lượng mỗi trang”), kèm Authorization: Bearer <token>. Khi người dùng nhập vào ô tìm kiếm bác sĩ theo tên hoặc email, frontend gọi lại API và truyền thêm tham số tìm kiếm để backend lọc và trả về danh sách phù hợp cùng total để hiển thị “Hiển thị …/… bác sĩ”. Khi người dùng chuyển trang hoặc đổi số lượng mỗi trang, frontend cập nhật page/limit và gọi lại API. Nếu người dùng bấm vào một bác sĩ để xem chi tiết, frontend sẽ gọi API để lấy hồ sơ bác sĩ và điều hướng sang màn hình chi tiết. 

# **3.3.6.4. Giao diện quản lý thuốc phía admin** 



<!-- Start of picture text -->
3Pulse Thodt System Administrator<br>区<br>System Administrator  Keyword Search<br>ADMIN<br>TÉN LIÊU LU(ONG HANG TÓN DANH MUC LONI NHÁ BX GIÁ GHI CHÚ<br>Trang tâng quan<br>Thu pondo 100 -1 Glám dau viên nên 9 33333<br> Bnh nhån<br>Zn Bác si Thu an thån 50mg 5 Khüng sinh Si rú m 1000000<br>+ Đăng ký Bác si<br>Thuà Mā Sδ°1 viên nén 998 Sát khuin Thuò mo" DHG Pharma 70282<br>Q Thuãà<br>Kho Thuè Mā Sδ2 500mg 991 Chühg di úng Thuûć tiêm Trophaco 93988<br>Bán Hàng Thuć Mā Sδ'3 500mg 985 Vitamin Viên nén Pfizer 73764<br>Thuć Mā Sδ'4 10ml 924 Sát khuin Thuőc mo Sanofi 33641<br>Thuć Mā S"5 10ml 1000 Vitamin Thuőc mo Sanofi 36640<br>Thuć Mā Sδ6 10ml 1000 Chähg di úng Viên nén Pfizer 79255<br>Thuć Mā S7 viên nén 1000 Sát khuin Thuôć ma" DHG Pharma 18005<br>Thuc Mā S"8 10ml 1000 Glám dau Viên nén Pfizer 29432<br>1-10 cáo 353 mpc 《 <1 2 3 5 》 10<br><!-- End of picture text -->

_Hình 3.23 Giao diện quản lý thuốc phía admin_ 

- Khi vào màn hình Thuốc, frontend sẽ gọi API lấy danh sách thuốc dạng bảng theo phân trang để hiển thị các cột (Tên, Liều lượng, Hàng tồn, Danh mục, Loại, Nhà SX, Giá, Ghi chú). Mặc định sẽ gửi hoặc sort theo cột đang chọn, kèm Authorization: Bearer <token>. Khi người dùng nhập Keyword Search, frontend gọi lại API và truyền thêm tham số lọc để backend tìm theo 

97 

**Phát triển phần mềm hướng dịch vụ** 

tên/nhà sản xuất/danh mục…; khi bấm vào biểu tượng lọc/sắp xếp ở header cột, frontend đổi sort và reload dữ liệu. Nút Thêm Thuốc sẽ mở form tạo mới, khi submit frontend gọi gửi thông tin thuốc; còn nút bút chỉnh sửa ở mỗi dòng sẽ gọi để lấy chi tiết (nếu cần) và khi lưu thì gọi để cập nhật. Khi đổi trang (1– 5) hoặc đổi “10 mục/trang”, frontend cập nhật và gọi lại API để lấy dữ liệu tương ứng. 

# **3.3.6.5. Giao diện xác nhận thêm tài khoản bác sĩ của admin** 



<!-- Start of picture text -->
3 Pulse Thodt System Administrator<br>Danh Sách Bác Sī Ch�Duyt<br>ADMIN<br>ID HO TÉN EMAIL TRANG THÁI HANH B(NG<br>Trang tông quan 2 George Brown dr_fsims_1765336039067@gmail.com CHO'XAC NHAN ✓ Duyêt<br>Bnh nhdn<br>3 Francisco Morgan dr_aalexander_1765336039770@gmail.com CHO'XAC NHÃN √ Duyęt OTl<br>&n Bác si<br>4 Erica Salinas dr_smallfelicia_1765336040058@gmail.com CHO'XAC NHÃN  Duyet<br>Eting Ký Bđc si<br>do Thuc 5 Charles Clark dr_gdanlels_1765336040441@gmall.com CHO'XAC NHÃN √ Duyét  Tùr chül<br>Kho 6 Christopher Gonzales dr_umorshall_1765336040835@gmaoil.com CHO'XÁC NHÃN √ Duyët  Tàr chül<br>Bán Hàng<br>7 Chloe Nguyen dr_Jjellynik_1765336041165@gmail.com CHO'XAC NHAN Tùrchül<br>8 Mark Avila dr_garygood_1765336041468@gmail.com CHO'XAC NHAN ✓ Duyët<br>q Luls Barnes dr_hperez_1765336041685@gmail.com CHO'XAC NHÃN √ Duyęt OTel<br>10 Samuel Willioms dr_wendy80_1765336041903@gmail.com CHO'XAC NHAN ✓ Duyêt<br>11 Sarah Kaiser dr_gabriel91_1765336042157@gmail.com CHO'XAC NHÃN √ Duyęt OT4ehl<br>12 Groce Norman dr_randyjones_1765336042464@gmail.com CHO'XÁC NHÃN  Duyêt<br>13 Michoel Garcia dr_brittanycrowford_1765336042765@gmail.com CHO'XAC NHÃN √ Duyęt Tù chô<br><!-- End of picture text -->

_Hình 3.24 Giao diện xác nhận thêm tài khoản bác sĩ của admin_ 

- Khi vào màn hình Đăng ký Bác sĩ (Danh sách bác sĩ chờ duyệt), frontend sẽ gọi API lấy danh sách các tài khoản bác sĩ đang ở trạng thái chờ xác nhận để đổ vào bảng.. Dữ liệu trả về gồm các trường như id, fullName, email, status để hiển thị các cột ID – Họ tên – Email – Trạng thái. 

- Khi Admin bấm Duyệt, frontend gọi API cập nhật trạng thái sang đã xác nhận, . Khi bấm Từ chối, frontend gọi nếu có lý do). Sau khi thao tác thành công, frontend reload lại danh sách (gọi lại API pending) để dòng đó biến mất khỏi bảng hoặc cập nhật trạng thái ngay trên UI. 

98 

**Phát triển phần mềm hướng dịch vụ** 

# **3.3.6.6. Giao diện quản lý kho thuốc của admin** 



<!-- Start of picture text -->
Pulse Thodt System Administrator<br>System AdmInistrator Thông tin Thuc<br>ADMIN<br>Thuőe Māl *<br>Chon Thuûs Nhip sů'mālü<br>Trang tông quan<br>Bnh nhdn Sölung Ngdy hêt hun *<br>Nhip ngdy hêt hn<br>2n Bác si<br>+Đǎng Ký Bác sī Thêm Th kho Hly<br> Thuő<br>Kho<br>Bán Hàng<br><!-- End of picture text -->

_Hình 3.25 Giao diện thêm tồn kho thuốc của admin_ 

- Khi vào màn hình Kho (Thêm thuốc vào kho), frontend cần gọi API để lấy danh sách thuốc đưa vào combobox “Chọn Thuốc”, đồng thời khi người dùng bấm Thêm tới kho thì gửi dữ liệu nhập (mã lô, số lượng, ngày hết hạn) lên backend để tạo một bản ghi tồn kho/lô thuốc. 

- Cụ thể: lúc load form, frontend gọi để lấy id + name và bind vào dropdown. Khi người dùng nhập Số lượng, chọn Mã lô, chọn Ngày hết hạn rồi bấm Thêm tới kho, frontend gọi với body gồm { medicineId, batchCode, quantity, expiryDate }. Nếu backend đã có lô trùng batchCode cho cùng thuốc thì API có thể trả về cập nhật cộng dồn; nếu không thì tạo lô mới. Sau khi thành công, frontend hiển thị thông báo và có thể điều hướng về danh sách kho hoặc reset form. 

99 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
Pulso<br>ADHIH Tham Hong Th 日  Keywnnd Swaruh<br>THUOC MALO LUgNO sO'LUgNG wakr metHaN TRgNGTHÁI<br>¿ Bunh mhán Thull pende BATCH-MEDI-A 500 800 2026-12-10<br>2, Bdo ef<br>Thulè ponde BATCH- 200 149 2726-76-10 Izis<br>2 Eng Yg Bdu f<br>Bo Thula Thude an thaãn RATCH.HEDZ-A 500 500 2020-12-10<br>BATCH-<br>Thult or thãn HED2-G 200 100 2726-76-10<br>Bdn Höng<br>Thulé Ha s0'1Oe Pharme BATCH-MED3-A 500 500 2026-12-10<br>Thute Ma 581 ma Pharme HEOS-GRATCH. 300 148 2726-06-10<br>Thut2 Ha s8:2 Traphaor BATCH-HE04-A 100 000 2726-12-10 lzés<br>Thula Ma s0'2 Traphace MED4-GRATCH- 200 941 2026-06-10<br>BATCH-<br>Thude Ma 50'a frw HEDS-A 500 500 2026-(2-10<br>Thol2 1a 58'3 Pfrw BATCH.HE05-R 200 2726-06-10<br>《< 1M0 alia 102 ma 10<br><!-- End of picture text -->

_Hình 3.26 Giao diện xem danh sách thuốc trong kho phía admin_ 

- Ở màn hình Kho (bảng tồn kho như hình), frontend lấy dữ liệu bằng cách gọi API danh sách lô/tồn kho theo phân trang để đổ vào các dòng trong bảng. Khi load trang, hệ thống gửi (hoặc endpoint tương đương) kèm token; backend trả về JSON chứa items (mỗi item có thuốc, mã lô, số lượng, số lượng còn lại, ngày hết hạn, trạng thái) và total để hiển thị “1–10 của … mục”. Khi người dùng nhập ô Keyword Search, frontend gọi lại API và thêm tham số tìm kiếm như để lọc theo tên thuốc/mã lô. Khi đổi trang (1–5) hoặc đổi số mục/trang (dropdown góc dưới), frontend cập nhật page/limit và gọi lại API để lấy dữ liệu mới. Nút Thêm Hàng Tồn sẽ chuyển sang form nhập kho; còn các checkbox/ô chọn dòng (nếu dùng cho thao tác hàng loạt) sẽ lưu danh sách batchId đã chọn để khi thực hiện action (xóa/cập nhật trạng thái/xuất kho) frontend gửi lên API xử lý theo danh sách đó. 

100 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
Pulse Thedt Syetem Adminintroter 区<br>Syotam Adminlstrator<br>ADMIN Thǎng tin Thuc<br>Thalt H8 6<br>Trang ting quon<br>Chon thuùa Nhip nümã lù<br>Bunh nhdn<br>so'ldeng Nghy hit hgt *s<br>ga Bdon Nhip ngay het hyn<br>1+ Edng Ky Bdo # Thém Tüh lhe Hoy<br>Thula<br>Bdn Höng<br><!-- End of picture text -->

_Hình 3.27 Giao diện cập nhật thông tin kho thuốc phía admin_ 

- Ở màn hình Thêm tồn kho (form nhập kho như hình), frontend sẽ gọi API lấy danh sách thuốc để đổ vào dropdown “Chọn thuốc” ngay khi mở form hoặc endpoint danh sách rút gọn). Sau đó người dùng nhập Mã lô, Số lượng, chọn Ngày hết hạn; khi bấm nút Thêm tồn kho, frontend sẽ gửi request (hoặc endpoint nhập kho tương đương) với dữ liệu gồm medicineId, batchCode, quantity, expiryDate. Nếu tạo/cập nhật thành công, frontend hiện thông báo và điều hướng về màn danh sách kho hoặc reset form; còn nút Hủy chỉ quay lại trang kho mà không gọi API ghi dữ liệu. 

**3.3.6.7. Giao diện bán hàng phía admin** 



<!-- Start of picture text -->
Pulse Thodt System Administrator<br>Bán Thuőc Keyword Search<br>System AdministratorNDIN Tóng tiéh<br>Ngugl mua Liên h<br>Ngày bán<br>uob Bug B Khách Hàng 1 0936320993 161666 15/12/2024<br> Bnh nhǎn<br>Khách Hàng 2 0937629114 280139 06/09/2025<br>2n Bác si<br>Khách Hàng 3 0982370999 388912 06/05/2025<br> Dđng Ky Bdo si<br>Khdch Hàng 4 0929820606 942045 24/04/2025<br>0o Thuöh<br>Khdch Hang 5 0951973388 327714 09/10/2025<br>Kho<br>Khách Hàng 6 0965840195 648064 24/12/2024<br>Khách Hàng 7 0941931342 611490 28/01/2025<br>Khdch Hàng 8 0q96803364 921898 29/08/2025<br>Khách Hng 9 0968689676 247432 14/04/2025 e<br>Khách Hàng 10 0915353563 185871 28/05/2025<br>1- 10 cio 1034 mpc<br>Bdn Hàng<br><!-- End of picture text -->

101 

**Phát triển phần mềm hướng dịch vụ** 

# _Hình 3.28 Giao diện bán hàng_ 

- Ở màn hình Bán hàng / Bán thuốc, frontend sẽ gọi API lấy danh sách các đơn bán theo phân trang để hiển thị bảng gồm: Người mua, Liên hệ, Tổng tiền, Ngày bán. Khi load trang, hệ thống gửi (hoặc endpoint tương đương) kèm token; backend trả về JSON chứa items và total để hiển thị “1–10 của … mục”. Khi người dùng nhập ô Keyword Search, frontend gọi lại API và thêm tham số tìm kiếm để lọc theo tên khách/SDT/mã đơn; khi đổi trang hoặc đổi số mục/trang thì cập nhật page/limit và gọi lại API để lấy dữ liệu tương ứng. Nút Bán Thuốc sẽ mở màn tạo đơn mới; còn nút xem/chi tiết ở mỗi dòng sẽ gọi để lấy chi tiết hoá đơn (danh sách thuốc, số lượng, đơn giá…) và hiển thị trang chi tiết hoặc popup. 



<!-- Start of picture text -->
3 Pulse Thoát System Administrator<br>System AdministratorX Bán thuôc + Nhp đgn thuc<br>ADMIN<br>Thông tin ng��i mua<br>Trang tông quan<br>Tên nguot mua * Thông tin liên h<br>Bnh nhān<br>Nhupn  uno Nhp thông tin liên h<br>&n Bác si<br>2+ Đăng Ký Bác sī<br>Thông tin Thuőc<br>De Thuc<br>Thue Sö'luąng<br>Kho Chon thuőc Hàng tüh à<br>BHàng + Thêm nãa<br>Bdn thuő Hy<br><!-- End of picture text -->

_Hình 3.29 Giao diện tạo đơn thuốc_ 

- Ở màn hình Bán thuốc (tạo đơn mới), khi mở form frontend sẽ gọi API lấy danh sách thuốc còn bán được để đổ vào dropdown “Chọn thuốc” . Người dùng nhập Tên người mua và Thông tin liên hệ, sau đó chọn thuốc + số lượng rồi bấm Thêm mới để thêm thuốc vào danh sách tạm trên UI (thường chỉ xử lý client-side, chưa gọi API). Nếu hệ thống cần kiểm tra tồn kho theo thời gian thực, frontend có thể gọi thêm trước khi cho thêm. 

- Khi bấm nút Bán thuốc, frontend sẽ gửi request với body gồm thông tin người mua và danh sách thuốc. Backend sẽ xử lý tạo hoá đơn, tính tổng tiền, 

102 

**Phát triển phần mềm hướng dịch vụ** 

trừ tồn kho theo lô (FIFO/FEFO tuỳ nghiệp vụ), rồi trả về orderId và tổng tiền. Sau khi thành công, frontend điều hướng về danh sách bán hàng hoặc sang trang chi tiết hoá đơn. Nút Hủy quay lại danh sách mà không ghi dữ liệu. 



<!-- Start of picture text -->
Pulse Thoát System AdmInlstrator<br>Syetem AdmInlstratorADMIN Thanh toán MoMo Hüy<br>Dang chd' xdc nhjn<br>Trang tông quan<br>Bnh nhān Thông tin đ�n hàng Quét mã QR đ thanh toán<br>&n Bác si Nhà cung cåp<br>MoMo Payment<br> Đăng ký Bác ni<br>Mā đon hàng<br>B Thuôò SALE-1044<br>Kho Mô ti<br>Thanh todn don thuc<br>Bán Hàng Sö'têh<br>70.282d<br>Đon hàng eě hêt han sau:<br>01 39 56  dung App MoMo hoão (mg dungcamera hôtra QR code dé quét mā<br>Phút Gidy<br>Gp kh khǎn khl thanh toán? Xem H�ohg dån<br><!-- End of picture text -->

_Hình 3.30. Giao diện thanh toán_ 

- Ở màn hình Thanh toán MoMo (hiển thị QR như hình), frontend sẽ lấy dữ liệu bằng cách gọi API tạo phiên thanh toán cho đơn bán thuốc. Cụ thể, sau khi người dùng bấm Bán thuốc và backend tạo xong đơn hàng, frontend gọi Backend sẽ trả về thông tin thanh toán như paymentId, payUrl/deeplink, qrCodeUrl (hoặc qrContent để FE render QR), thời gian hết hạn và thông tin đơn hàng (mã đơn, số tiền). Frontend dùng response đó để hiển thị QR và phần “Thông tin đơn hàng”. 

- Trong lúc chờ khách quét QR, frontend sẽ kiểm tra trạng thái thanh toán bằng cách gọi định kỳ (polling) hoặc mở kết nối realtime (websocket) để nhận kết quả. Khi backend báo trạng thái SUCCESS, frontend chuyển về trang hóa đơn/đơn bán và cập nhật đơn hàng sang “Đã thanh toán”; nếu failed thì hiển thị thông báo và cho phép hủy/ tạo lại phiên thanh toán. Nút Hủy trên màn hình sẽ gọi (hoặc chỉ quay lại) tùy nghiệp vụ. 

103 

**Phát triển phần mềm hướng dịch vụ** 

# **CHƯƠNG 4. CÀI ĐẶT KIỂM THỬ WEBSITE PHÒNG KHÁM THÔNG MINH** 

# **4.1. Phần Cài đặt** 

# **4.1.1. Kiến trúc và Cấu trúc Mã Nguồn** 

- Hệ thống được xây dựng theo kiến trúc Microservices, chia nhỏ ứng dụng lớn thành các dịch vụ độc lập xoay quanh các nghiệp vụ cụ thể như "Quản lý người dùng", "Đặt lịch hẹn", "Quản lý kho dược", "Thanh toán" và "Tư vấn AI". Các dịch vụ này giao tiếp với nhau thông qua RESTful API (đồng bộ) và Apache Kafka (bất đồng bộ) để đảm bảo hiệu năng và tính toàn vẹn dữ liệu. Toàn bộ hệ thống được ẩn sau một API Gateway, đóng vai trò là điểm vào duy nhất, chịu trách nhiệm điều hướng request và xác thực bảo mật. 

- Việc tổ chức mã nguồn phản ánh sự phân tách rõ ràng này: mỗi Microservice là một dự án Maven riêng biệt với cấu trúc phân tầng (Layered Architecture) bên trong, giúp tối ưu hóa việc phát triển và bảo trì độc lập. 

# **4.1.2. Chiến lược Cài đặt** 

Hệ thống được triển khai theo chiến lược Infrastructure-First (Hạ tầng trước, Ứng dụng sau) kết hợp với Containerization: 

1. Triển khai Hạ tầng: Đầu tiên, thiết lập môi trường nền tảng gồm MySQL (Database), Redis (Cache), Zookeeper và Kafka (Message Broker ). Đây là xương sống để các dịch vụ giao tiếp và lưu trữ. 

2. Triển khai Service Nền tảng: Khởi chạy Eureka Server (Discovery Service) để quản lý danh sách dịch vụ, và GatewayMS để mở cổng kết nối ra bên ngoài. 

3. Triển khai Service Nghiệp vụ: Cài đặt các service cốt lõi theo thứ tự phụ thuộc: UserMS & ProfileMS - AppointmentMS & PharmacyMS - Pay mentMS & NotificationMS. 

4. Triển khai AI Service: Cuối cùng, deploy service Python Chatbot, kết nối vào database chung để lấy context dữ liệu và phục vụ người dùng. 

Chiến lược này đảm bảo khi một service nghiệp vụ khởi động, các tài nguyên cần thiết (DB, Broker, Auth) đều đã sẵn sàng, giảm thiểu lỗi kết nối 

104 

**Phát triển phần mềm hướng dịch vụ** 

và đảm bảo luồng nghiệp vụ hoạt động trơn tru ngay từ đầu. 

# **4.2. Phần kiểm thử chức năng** 

# **4.2.1.Kiểm thử chức năng đặt lịch hẹn** 

|**Use**<br>**case**<br>**TC01**|**STT**<br>**– Đặt**|**Các bước thực**<br>**hiện**<br>**lịch hẹn thành công**|**Kết quả mong**<br>**đợi**|**Kết quả thực**<br>**tế**|**Trạng**<br>**thái**|
|---|---|---|---|---|---|
|Đặt<br>lịch<br>hẹn|1|Đăng nhập với tài<br>khoản bệnh nhân.|Đăng nhập<br>thành công.|Đăng nhập<br>thành công.|Thành<br>công|
||2|Vào “Lịch hẹn” →<br>nhấn “Đặt lịch”.|Mở form đặt<br>lịch.|Mở form đặt<br>lịch.|Thành<br>công|
||3|Nhập thông tin đặt<br>lịch (bác sĩ, thời<br>gian, lý do/ghi<br>chú).|Dữ liệu hợp lệ,<br>cho phép gửi.|Dữ liệu hợp lệ,<br>cho phép gửi.|Thành<br>công|
||4|Nhấn “Xác<br>nhận/Đặt lịch”.|Đặt lịch thành<br>công, có thông<br>báo.|Đặt lịch thành<br>công, có thông<br>báo.|Thành<br>công|
||5|Kiểm tra danh sách<br>lịch hẹn.|Lịch mới xuất<br>hiện đúng<br>thông tin.|Lịch mới xuất<br>hiện đúng<br>thông tin.|Thành<br>công|



# **TC02 – Không chọn bác sĩ** 

|Đặt<br>lịch|1<br>Mở form “Đặt<br>lịch”.|Form hiển thị.|Form hiển thị.|Thành<br>công|
|---|---|---|---|---|



105 

**Phát triển phần mềm hướng dịch vụ** 

|hẹn<br>|2|Nhập thời gian + lý<br>do nhưng không<br>chọn bác sĩ.|Cảnh báo thiếu<br>bác sĩ.|Cảnh báo thiếu<br>bác sĩ.|Thành<br>công|
|---|---|---|---|---|---|
||3|Nhấn “Xác|Không tạo lịch,|Không tạo lịch,|Thành|
|||nhận/Đặt lịch”.|yêu cầu chọn<br>bác sĩ.|yêu cầu chọn<br>bác sĩ.|công|



# **TC03 – Thời gian không hợp lệ (trống/quá khứ)** 

|Đặt<br>lịch|1|Mở form “Đặt<br>lịch”.|Form hiển thị.|Form hiển thị.|Thành<br>công|
|---|---|---|---|---|---|
|hẹn<br>|2|Chọn bác sĩ nhưng<br>thời gian trống<br>hoặc ở quá khứ.|Cảnh báo thời<br>gian không<br>hợp lệ.|Cảnh báo thời<br>gian không<br>hợp lệ.|Thành<br>công|
||3|Nhấn “Xác<br>nhận/Đặt lịch”.|Không tạo lịch,<br>yêu cầu chọn<br>thời gian hợp<br>lệ.|Không tạo lịch,<br>yêu cầu chọn<br>thời gian hợp<br>lệ.|Thành<br>công|



# **TC04 – Trùng lịch với bác sĩ** 

|Đặt|1|Mở form “Đặt|Form hiển thị.|Form hiển thị.|Thành|
|---|---|---|---|---|---|
|lịch||lịch”.|||công|
|hẹn|2|Chọn bác sĩ và|Thông báo|Thông báo|Thành|
|||khung giờ đã có<br>lịch.|khung giờ<br>không khả|khung giờ<br>không khả|công|
||||dụng.|dụng.||
||3|Nhấn “Xác<br>nhận/Đặt lịch”.|Không tạo lịch,<br>yêu cầu chọn<br>giờ khác.|Không tạo lịch,<br>yêu cầu chọn<br>giờ khác.|Thành<br>công|



106 

**Phát triển phần mềm hướng dịch vụ** 

# **TC05 – Chưa đăng nhập / phiên hết hạn** 

|Đặt|1|Truy cập đặt lịch|Hệ thống yêu|Hệ thống yêu|Thành|
|---|---|---|---|---|---|
|lịch||khi chưa đăng nhập|cầu đăng nhập|cầu đăng nhập|công|
|hẹn||hoặc token hết hạn.|lại.|lại.||
||2|Đăng nhập lại và|Đặt lịch được|Đặt lịch được|Thành|
|||thực hiện đặt lịch|thực hiện sau|thực hiện sau|công|
|||với dữ liệu hợp lệ.|khi đăng nhập.|khi đăng nhập.||



_Bảng 4.1 Kiểm thử chức năng đặt lịch hẹn_ 

# **4.2.2. Kiểm thử chức năng khám bệnh** 

|**Use**|**STT**|**Các bước thực**|**Kết quả mong**|**Kết quả thực tế**|**Trạng**|
|---|---|---|---|---|---|
|**case**||**hiện**|**đợi**||**thái**|



# **TC01 – Xem lịch hẹn (hôm nay/sắp tới)** 

|Khám<br>bệnh<br>|1|Bác sĩ đăng<br>nhập vào hệ<br>thống.|Đăng nhập<br>thành công và<br>vào được<br>Dashboard bác<br>sĩ.|Đăng nhập<br>thành công và<br>vào được<br>Dashboard bác<br>sĩ.|Thành<br>công|
|---|---|---|---|---|---|
||2|Mở menu “Lịch<br>hẹn/Danh sách<br>chờ khám”.|Hiển thị danh<br>sách lịch hẹn<br>của bác sĩ.|Hiển thị danh<br>sách lịch hẹn<br>của bác sĩ.|Thành<br>công|
||3|Chọn bộ lọc<br>“Hôm nay” hoặc<br>“Sắp tới”.|Danh sách được<br>lọc đúng theo<br>thời gian.|Danh sách được<br>lọc đúng theo<br>thời gian.|Thành<br>công|



107 

**Phát triển phần mềm hướng dịch vụ** 

# **TC02 – Xem chi tiết lịch hẹn** 

|Khám<br>bệnh<br>|1|Tại danh sách<br>lịch hẹn, chọn<br>một cuộc hẹn<br>bất kỳ.|Cuộc hẹn được<br>chọn hợp lệ.|Cuộc hẹn được<br>chọn hợp lệ.|Thành<br>công|
|---|---|---|---|---|---|
||2|Nhấn “Xem chi<br>tiết”.|Hiển thị đầy đủ<br>thông tin: bệnh<br>nhân, thời gian,<br>lý do khám,<br>trạng thái.|Hiển thị đầy đủ<br>thông tin: bệnh<br>nhân, thời gian,<br>lý do khám,<br>trạng thái.|Thành<br>công|
||3|Kiểm tra thông<br>tin hiển thị khớp<br>với dữ liệu trong<br>danh sách.|Thông tin đồng<br>nhất, không<br>thiếu trường<br>quan trọng.|Thông tin đồng<br>nhất, không<br>thiếu trường<br>quan trọng.|Thành<br>công|



# **TC03 – Tạo báo cáo khám** 

|Khám<br>bệnh<br>|1|Mở chi tiết một<br>cuộc hẹn ở trạng<br>thái phù hợp để<br>khám.|Cho phép thao<br>tác tạo báo cáo<br>khám.|Cho phép thao<br>tác tạo báo cáo<br>khám.|Thành<br>công|
|---|---|---|---|---|---|
||2|Nhấn “Tạo báo<br>cáo/Bệnh án”.|Hiển thị form<br>nhập nội dung<br>báo cáo.|Hiển thị form<br>nhập nội dung<br>báo cáo.|Thành<br>công|
||3|Nhập chẩn đoán,<br>chỉ số, kết luận,<br>hướng dẫn… và|Lưu thành công<br>và hiển thị<br>thông báo.|Lưu thành công<br>và hiển thị<br>thông báo.|Thành<br>công|



108 

**Phát triển phần mềm hướng dịch vụ** 

||nhấn “Lưu”.||||
|---|---|---|---|---|
|4|Mở lại chi tiết<br>cuộc hẹn và|Báo cáo tồn tại<br>và hiển thị đúng|Báo cáo tồn tại<br>và hiển thị đúng|Thành<br>công|
||kiểm tra báo cáo<br>vừa tạo.|nội dung.|nội dung.||



# **TC04 – Kê đơn thuốc (Prescription)** 

|Khám<br>bệnh|1|Từ màn hình chi<br>tiết cuộc<br>hẹn/báo cáo,<br>chọn chức năng<br>“Kê đơn thuốc”.|Hiển thị form kê<br>đơn thuốc.|Hiển thị form kê<br>đơn thuốc.|Thành<br>công|
|---|---|---|---|---|---|
||2|Chọn thuốc, số<br>lượng, liều<br>dùng/cách dùng<br>và ghi chú (nếu<br>có).|Dữ liệu hợp lệ,<br>cho phép lưu<br>đơn.|Dữ liệu hợp lệ,<br>cho phép lưu<br>đơn.|Thành<br>công|
||3|Nhấn “Lưu<br>đơn/Hoàn tất kê<br>đơn”.|Tạo đơn thuốc<br>thành công và<br>hiển thị danh<br>sách thuốc trong<br>đơn.|Tạo đơn thuốc<br>thành công và<br>hiển thị danh<br>sách thuốc trong<br>đơn.|Thành<br>công|
||4|Kiểm tra bệnh<br>nhân xem được<br>đơn thuốc/thuốc<br>liên quan trong<br>hồ sơ.|Bệnh nhân thấy<br>đơn/thuốc đúng<br>thông tin.|Bệnh nhân thấy<br>đơn/thuốc đúng<br>thông tin.|Thành<br>công|



109 

**Phát triển phần mềm hướng dịch vụ** 

# **TC05 – Khám bệnh** 

|Khám<br>bệnh<br>|1|Bác sĩ mở danh<br>sách lịch hẹn và<br>chọn 1 cuộc hẹn<br>hôm nay.|Chọn được cuộc<br>hẹn cần khám.|Chọn được cuộc<br>hẹn cần khám.|Thành<br>công|
|---|---|---|---|---|---|
||2|Vào chi tiết cuộc<br>hẹn và xác nhận<br>thông tin bệnh<br>nhân/lý do<br>khám.|Thông tin hiển<br>thị đầy đủ và<br>chính xác.|Thông tin hiển<br>thị đầy đủ và<br>chính xác.|Thành<br>công|
||3|Tạo báo cáo<br>khám và lưu<br>thành công.|Báo cáo được<br>tạo và gắn với<br>cuộc hẹn.|Báo cáo được<br>tạo và gắn với<br>cuộc hẹn.|Thành<br>công|
||4|Kê đơn thuốc và<br>lưu thành công.|Đơn thuốc được<br>tạo và liên kết<br>với bệnh<br>nhân/cuộc hẹn.|Đơn thuốc được<br>tạo và liên kết<br>với bệnh<br>nhân/cuộc hẹn.|Thành<br>công|
||5|Quay lại danh<br>sách và kiểm tra<br>trạng thái cuộc<br>hẹn.|Trạng thái cuộc<br>hẹn cập nhật<br>phù hợp (ví dụ:<br>Đã khám/Hoàn<br>tất).|Trạng thái cuộc<br>hẹn cập nhật<br>phù hợp (ví dụ:<br>Đã khám/Hoàn<br>tất).|Thành<br>công|



_Bảng 4.2 Kiểm thử chức năng khám bệnh_ 

# **4.2.3 Kiểm thử chức năng bán hàng** 

110 

**Phát triển phần mềm hướng dịch vụ** 

|**Use**<br>**case**|**STT**|**Các bước thực**<br>**hiện**|**Kết quả mong**<br>**đợi**|**Kết quả thực**<br>**tế**|**Trạng**<br>**thái**|
|---|---|---|---|---|---|
|**TC01 –**|**Bán th**|**uốc thành công**||||
|Quản<br>lý bán<br>hàng –<br>Bán<br>|1|Admin đăng<br>nhập và vào<br>menu “Bán<br>Hàng”.|Vào được trang<br>bán thuốc.|Vào được<br>trang bán<br>thuốc.|Thành<br>công|
|thuốc<br>|2|Nhập thông tin<br>người mua (tên,<br>liên hệ).|Thông tin hợp<br>lệ, không báo<br>lỗi.|Thông tin hợp<br>lệ, không báo<br>lỗi.|Thành<br>công|
||3|Chọn phương<br>thức “Thanh<br>toán trực tiếp”.|Phương thức<br>được chọn<br>thành công.|Phương thức<br>được chọn<br>thành công.|Thành<br>công|
||4|Chọn thuốc và<br>nhập số lượng<br>hợp lệ (>0,<br>không vượt tồn<br>kho).|Dữ liệu hợp lệ,<br>hệ thống cho<br>phép bán.|Dữ liệu hợp lệ,<br>hệ thống cho<br>phép bán.|Thành<br>công|
||5|Nhấn “Bán<br>thuốc”.|Tạo đơn bán<br>thành công,<br>hiển thị thông<br>báo.|Tạo đơn bán<br>thành công,<br>hiển thị thông<br>báo.|Thành<br>công|
||6|Mở danh sách<br>bán thuốc và<br>kiểm tra đơn<br>vừa tạo.|Đơn bán mới<br>xuất hiện đúng<br>người mua/tổng<br>tiền/ngày bán.|Đơn bán mới<br>xuất hiện đúng<br>người<br>mua/tổng<br>tiền/ngày bán.|Thành<br>công|



111 

**Phát triển phần mềm hướng dịch vụ** 

# **TC02 – Bán thuốc nhiều mặt hàng** 

|Quản<br>lý bán<br>hàng –<br>Bán<br>|1|Admin mở<br>trang bán thuốc<br>và nhập thông<br>tin người mua.|Form hoạt động<br>bình thường.|Form hoạt<br>động bình<br>thường.|Thành<br>công|
|---|---|---|---|---|---|
|thuốc<br>|2|Chọn 1 thuốc<br>và nhập số<br>lượng hợp lệ.|Dòng thuốc hợp<br>lệ.|Dòng thuốc<br>hợp lệ.|Thành<br>công|
||3|Nhấn “Thêm<br>thuốc” để thêm<br>dòng thuốc thứ<br>2.|Thêm được<br>dòng thuốc mới.|Thêm được<br>dòng thuốc<br>mới.|Thành<br>công|
||4|Chọn thuốc<br>khác và nhập số<br>lượng hợp lệ.|Cả 2 dòng hợp<br>lệ.|Cả 2 dòng hợp<br>lệ.|Thành<br>công|
||5|Nhấn “Bán<br>thuốc”.|Tạo đơn bán<br>chứa nhiều<br>thuốc thành<br>công.|Tạo đơn bán<br>chứa nhiều<br>thuốc thành<br>công.|Thành<br>công|



# **TC03 : Thiếu tên người mua** 

|Quản|1|Admin mở|Trang hiển thị|Trang hiển thị|Thành|
|---|---|---|---|---|---|
|lý bán||trang bán thuốc.|đúng.|đúng.|công|
|hàng –<br>Bán<br>thuốc|2|Không nhập tên<br>người mua (để<br>trống), các|Hệ thống cảnh<br>báo thiếu tên<br>người mua.|Hệ thống cảnh<br>báo thiếu tên<br>người mua.|Thành<br>công|
|||thông tin khác<br>vẫn nhập bình||||



112 

**Phát triển phần mềm hướng dịch vụ** 

||thường.||||
|---|---|---|---|---|
|3|Nhấn “Bán<br>thuốc”.|Không tạo đơn;<br>yêu cầu nhập|Không tạo<br>đơn; yêu cầu|Thành<br>công|
|||tên người mua.|nhập tên người<br>mua.||



# **TC04 : Chưa chọn thuốc / số lượng bằng 0** 

|Quản<br>lý bán<br>hàng –<br>Bán<br>|1|Admin mở<br>trang bán thuốc<br>và nhập thông<br>tin người mua.|Cho phép thao<br>tác tiếp.|Cho phép thao<br>tác tiếp.|Thành<br>công|
|---|---|---|---|---|---|
|thuốc<br>|2|Để “Chọn<br>thuốc” trống<br>hoặc nhập số<br>lượng = 0.|Hệ thống hiển<br>thị lỗi/nhắc<br>chọn thuốc và<br>số lượng > 0.|Hệ thống hiển<br>thị lỗi/nhắc<br>chọn thuốc và<br>số lượng > 0.|Thành<br>công|
||3|Nhấn “Bán<br>thuốc”.|Không tạo đơn;<br>yêu cầu chọn<br>thuốc và nhập<br>số lượng hợp lệ.|Không tạo<br>đơn; yêu cầu<br>chọn thuốc và<br>nhập số lượng<br>hợp lệ.|Thành<br>công|



# **TC05 : Số lượng vượt tồn kho** 

|Quản|1<br>Admin mở|Form hoạt động|Form hoạt|Thành|
|---|---|---|---|---|
|lý bán|trang bán thuốc|bình thường.|động bình|công|
|hàng –|và nhập thông||thường.||
|Bán|tin người mua.||||



113 

**Phát triển phần mềm hướng dịch vụ** 

|thuốc<br>|2|Chọn thuốc và<br>nhập số lượng<br>lớn hơn “Hàng<br>tồn”.|Hệ thống cảnh<br>báo vượt tồn<br>kho/không hợp<br>lệ.|Hệ thống<br>không đưa dữ<br>liệu vào trường<br>nhập|Không<br>thành<br>công|
|---|---|---|---|---|---|
|**TC06 –**|3<br>**Danh**|Nhấn “Bán<br>thuốc”.<br>**sách bán thuốc: t**|Không tạo đơn;<br>yêu cầu giảm số<br>lượng.<br>**ìm kiếm & xem c**|Không tạo đơn<br>**hi tiết**|Không<br>thành<br>công|
|Quản<br>lý bán<br>hàng –<br>|1|Admin vào<br>danh sách “Bán<br>thuốc”.|Hiển thị danh<br>sách đơn bán và<br>phân trang.|Hiển thị danh<br>sách đơn bán<br>và phân trang.|Thành<br>công|
|Bán<br>thuốc<br>|2|Nhập từ khóa<br>vào ô tìm kiếm<br>(tên người<br>mua/số liên hệ).|Danh sách lọc<br>đúng theo từ<br>khóa.|Danh sách lọc<br>đúng theo từ<br>khóa.|Thành<br>công|
||3|Nhấn biểu<br>tượng xem chi<br>tiết (mắt) của 1<br>đơn.|Hiển thị chi tiết<br>đơn (người<br>mua, danh sách<br>thuốc, tổng<br>tiền).|Hiển thị chi<br>tiết đơn (người<br>mua, danh<br>sách thuốc,<br>tổng tiền).|Thành<br>công|



_Bảng 4.3 Kiểm thử chắc năng bán hàng_ 

# **4.2.4 Kiểm thử chức năng** **<mark>Quản lý bệnh nhân (Admin)</mark>** 

|**Use**|**STT**|**Các bước thực**|**Kết quả mong**|**Kết quả thực**|**Trạng**|
|---|---|---|---|---|---|
|**case**||**hiện**|**đợi**|**tế**|**thái**|
|**TC01**||||||



114 

**Phát triển phần mềm hướng dịch vụ** 

|Xem<br>danh<br>sách<br>bác<br>sĩ|1|Admin đăng nhập<br>vào hệ thống.|Đăng nhập<br>thành công, truy<br>cập được giao<br>diện Admin.|Đăng nhập<br>thành công,<br>truy cập được<br>giao diện<br>Admin.|Thành<br>công|
|---|---|---|---|---|---|
||2|Chọn menu “Bác<br>sĩ”.|Hiển thị trang<br>danh sách bác<br>sĩ.|Hiển thị trang<br>danh sách bác<br>sĩ.|Thành<br>công|
||3|Quan sát danh<br>sách bác sĩ và<br>tổng số hiển thị|Danh sách tải<br>thành công,<br>hiển thị đúng<br>thông tin cơ bản<br>(tên/email/sđt)|Danh sách tải<br>thành công,<br>hiển thị đúng<br>thông tin cơ<br>bản<br>(tên/email/sđt|Thành<br>công|



|**TC02**||||||
|---|---|---|---|---|---|
|Tìm<br>kiếm<br>|1|Đang ở trang Bác<br>sĩ.|Trang hiển thị ô<br>tìm kiếm|Trang hiển thị<br>ô tìm kiếm|Thành<br>công|
|bác sĩ<br>|2|Nhập từ khóa theo<br>tên hoặc email bác<br>sĩ.|Hệ thống nhận<br>dữ liệu tìm kiếm<br>hợp lệ.|Hệ thống nhận<br>dữ liệu tìm<br>kiếm hợp lệ.|Thành<br>công|
||3|Thực hiện tìm<br>kiếm.|Danh sách bác<br>sĩ được lọc<br>đúng theo từ<br>khóa.|Danh sách bác<br>sĩ được lọc<br>đúng theo từ<br>khóa.|Thành<br>công|
|**TC03**||||||
|Phân|1|Ở trang danh sách|Có điều khiển|Có điều khiển|Thành|
|trang||bác sĩ.|phân trang và|phân trang và|công|



115 

**Phát triển phần mềm hướng dịch vụ** 

|& số<br>lượng<br>|||chọn “Số lượng<br>mỗi trang”.|chọn “Số lượng<br>mỗi trang”.||
|---|---|---|---|---|---|
|mỗi||||||
|trang|2|Đổi Số lượng mỗi<br>trang (10 → 20)|Danh sách<br>reload và hiển<br>thị đúng số<br>lượng bản<br>ghi/trang.|Danh sách<br>reload và hiển<br>thị đúng số<br>lượng bản<br>ghi/trang.|Thành<br>công|
||3|Chuyển sang<br>trang khác|Hiển thị đúng<br>dữ liệu trang<br>được chọn.|Hiển thị đúng<br>dữ liệu trang<br>được chọn.|Thành<br>công|
|**TC04**||||||
|Cập<br>nhật<br>thông|1|Ở trang danh sách<br>bác sĩ.|Có thể bấm vào<br>chọn 1 bác sĩ|Có thể bấm<br>vào chọn 1 bác<br>sĩ|Thành<br>công|
|tin<br>bác sĩ|2|Nhấn vào thẻ<br>(card) bác sĩ.|Điều hướng<br>sang màn hình<br>chi tiết/hồ sơ<br>bác sĩ.|Điều hướng<br>sang màn hình<br>chi tiết/hồ sơ<br>bác sĩ.|Thành<br>công|
||3|Đối chiếu dữ liệu<br>(chuyên<br>môn/khoa/thông<br>tin liên hệ).|Thông tin hiển<br>thị đúng theo<br>bác sĩ đã<br>chọn.sách thuốc<br>trong đơn.|Thông tin hiển<br>thị đúng theo<br>bác sĩ đã<br>chọn.sách<br>thuốc trong<br>đơn.|Thành<br>công|
|**TC05**||||||
|Cập<br>nhật|1|Vào màn hình chi<br>tiết bác sĩ.|Có nút/chức<br>năng Chỉnh|Có nút/chức<br>năng Chỉnh|Thành<br>công|



116 

**Phát triển phần mềm hướng dịch vụ** 

|thông<br>tin<br>bác sĩ|||sửa/Cập nhật<br>(nếu hệ thống<br>cho phép).|sửa/Cập nhật<br>(nếu hệ thống<br>cho phép).||
|---|---|---|---|---|---|
||2|Sửa một số trường<br>(chuyên<br>môn/khoa/sđt…).|Dữ liệu hợp lệ,<br>hệ thống kiểm<br>tra bắt buộc<br>đúng|Dữ liệu hợp lệ,<br>hệ thống kiểm<br>tra bắt buộc<br>đúng|Thành<br>công|
||3|Nhấn Lưu/Cập<br>nhật.|Cập nhật thành<br>công, hiển thị<br>thông báo|Cập nhật thành<br>công, hiển thị<br>thông báo|Thành<br>công|



_Bảng 4.4 Kiểm thử chức năng quản lý bệnh nhân phía admin_ 

# **4.2.5. Kiểm thử chức năng Quản lí bác sĩ** 

|**Use**<br>**case**<br>**TC01**|**STT**|**Các bước**<br>**thực hiện**|**Kết quả mong**<br>**đợi**|**Kết quả thực tế**|**Trạng**<br>**thái**|
|---|---|---|---|---|---|
|Xem<br>danh<br>sách<br>bệnh<br>|1|Admin đăng<br>nhập vào hệ<br>thống.|Đăng nhập thành<br>công, truy cập<br>được giao diện<br>Admin.|Đăng nhập thành<br>công, truy cập<br>được giao diện<br>Admin.|Thành<br>công|
|nhân|2|Chọn menu<br>“Bệnh nhân”.|Hiển thị trang<br>danh sách bệnh<br>nhân.|Hiển thị trang<br>danh sách bệnh<br>nhân.|Thành<br>công|
||3|Quan sát danh<br>sách (card)<br>bệnh nhân và<br>tổng số hiển<br>thị.|Danh sách tải<br>thành công, hiển<br>thị đúng thông<br>tin cơ bản<br>(tên/email/sđt).|Danh sách tải<br>thành công, hiển<br>thị đúng thông tin<br>cơ bản<br>(tên/email/sđt)..|Thành<br>công|



117 

**Phát triển phần mềm hướng dịch vụ** 

|**TC02**||||||
|---|---|---|---|---|---|
|Tìm<br>kiếm<br>|1|Đang ở trang<br>Bệnh nhân|Trang hiển thị ô<br>tìm kiếm|Trang hiển thị ô<br>tìm kiếm|Thành<br>công|
|bệnh<br>nhân|2|Nhập từ khóa<br>theo tên hoặc<br>email.|Hệ thống nhận<br>dữ liệu tìm kiếm<br>hợp lệ.|Hệ thống nhận dữ<br>liệu tìm kiếm hợp<br>lệ.|Thành<br>công|
||3|Thực hiện tìm<br>kiếm (nhấn<br>Enter / tự lọc).|Danh sách bệnh<br>nhân được lọc<br>đúng theo từ<br>khóa.|Danh sách bệnh<br>nhân được lọc<br>đúng theo từ<br>khóa.|Thành<br>công|
|**TC03**||||||
|Phân<br>trang<br>& số<br>lượng<br>|1|Đang ở trang<br>Bệnh nhân.|Có điều khiển<br>phân trang và<br>chọn “Số lượng<br>mỗi trang”.|Có điều khiển<br>phân trang và<br>chọn “Số lượng<br>mỗi trang”.|Thành<br>công|
|mỗi<br>trang<br>|2|Đổi Số lượng<br>mỗi trang|Bảng reload và<br>hiển thị đúng số<br>bản ghi/trang.|Bảng reload và<br>hiển thị đúng số<br>bản ghi/trang.|Thành<br>công|
||3|Chuyển sang<br>trang 2.|Hiển thị đúng dữ<br>liệu trang 2,<br>không<br>trùng/khuyết.|Hiển thị đúng dữ<br>liệu trang 2,<br>không<br>trùng/khuyết.|Thành<br>công|



|**TC04**||||||
|---|---|---|---|---|---|
|Xem|1|Ở trang Kho,|Hiển thị form|Hiển thị form|Thành|
|chi||nhấn nút|Thêm tồn kho.|Thêm tồn kho.|công|
|tiết||“Thêm Hàng||||



118 

**Phát triển phần mềm hướng dịch vụ** 

|bệnh<br>||Tồn”.||||
|---|---|---|---|---|---|
|nhân||||||
||2|Mở dropdown<br>Chọn thuốc.|Danh sách thuốc<br>hiển thị đầy đủ,<br>chọn được 1<br>thuốc.|Danh sách thuốc<br>hiển thị đầy đủ,<br>chọn được 1<br>thuốc.|Thành<br>công|
|**TC05**|3|Nhập Mã lô,<br>Số lượng,<br>chọn Ngày hết<br>hạn.|Kiểm tra dữ liệu<br>hợp lệ (bắt<br>buộc/định dạng),<br>không báo lỗi<br>sai.|Kiểm tra dữ liệu<br>hợp lệ (bắt<br>buộc/định dạng),<br>không báo lỗi sai.|Thành<br>công|
|Cập<br>nhật<br>thông<br>tin<br>bệnh<br>|1|Ở trang Kho,<br>chọn một<br>dòng lô thuốc<br>và nhấn Chỉnh<br>sửa (icon).|Mở form/luồng<br>chỉnh sửa thông<br>tin lô.|Mở form/luồng<br>chỉnh sửa thông<br>tin lô.|Thành<br>công|
|nhân<br>|2|Nhấn Lưu/Cập<br>nhật.|Cập nhật thành<br>công, hiển thị<br>thông báo.|Cập nhật thành<br>công, hiển thị<br>thông báo.|Thành<br>công|
||3|Quay lại danh<br>sách/refresh.|Dữ liệu lô hiển<br>thị đúng theo<br>thay đổi vừa cập<br>nhật.|Dữ liệu lô hiển thị<br>đúng theo thay<br>đổi vừa cập nhật.|Thành<br>công|



_Bảng 4.5 Kiểm thử chức năng Quản lí bác sĩ_ 

# **4.2.6. Kiểm thử chức năng quản lý tồn kho** 

|**Use case**|**STT**|**Các bước**|**Kết quả mong**|**Kết quả thực**|**Trạng**|
|---|---|---|---|---|---|
|||**thực hiện**|**đợi**|**tế**|**thái**|



119 

**Phát triển phần mềm hướng dịch vụ** 

|**TC01**||||||
|---|---|---|---|---|---|
|Xem<br>danh sách<br>tồn kho|1|Admin đăng<br>nhập vào hệ<br>thống.|Đăng nhập<br>thành công,<br>truy cập được<br>giao diện<br>Admin.|Đăng nhập<br>thành công,<br>truy cập được<br>giao diện<br>Admin.|Thành<br>công|
||2|Chọn menu<br>“Kho”.|Hiển thị trang<br>danh sách tồn<br>kho/lô thuốc.|Hiển thị trang<br>danh sách tồn<br>kho/lô thuốc.|Thành<br>công|
||3|Quan sát bảng<br>tồn kho<br>(Thuốc, Mã<br>lô, Số lượng,<br>Số lượng còn<br>lại, Ngày hết<br>hạn, Trạng<br>thái).|Dữ liệu tải<br>thành công,<br>hiển thị đúng<br>các cột và bản<br>ghi.|Dữ liệu tải<br>thành công,<br>hiển thị đúng<br>các cột và bản<br>ghi.|Thành<br>công|
|**TC02**<br>||||||
|Tìm kiếm<br>tồn kho<br>theo<br>|1|Đang ở trang<br>Kho.|Hiển thị ô<br>Keyword<br>Search.|Hiển thị ô<br>Keyword<br>Search.|Thành<br>công|
|thuốc/mã<br>lô|2|Nhập từ khóa<br>(tên thuốc<br>hoặc mã lô).|Hệ thống nhận<br>từ khóa hợp lệ.|Hệ thống nhận<br>từ khóa hợp lệ.|Thành<br>công|
||3|Thực hiện tìm<br>kiếm (Enter /<br>tự lọc).|Danh sách tồn<br>kho được lọc<br>đúng theo từ|Danh sách tồn<br>kho được lọc<br>đúng theo từ|Thành<br>công|



120 

**Phát triển phần mềm hướng dịch vụ** 

|**TC03**<br>|||khóa.<br>|khóa.<br>||
|---|---|---|---|---|---|
|Phân<br>trang &<br>số lượng<br>ỗ|1|Ở trang Kho.|Bảng reload và<br>hiển thị đúng số<br>bản ghi/trang.|Bảng reload và<br>hiển thị đúng số<br>bản ghi/trang.|Thành<br>công|
|mi trang<br>|2|Đổi Số lượng<br>mỗi trang (ví<br>dụ 10 → 20).|Danh sách<br>reload và hiển<br>thị đúng số<br>lượng bản<br>ghi/trang.|Danh sách<br>reload và hiển<br>thị đúng số<br>lượng bản<br>ghi/trang.|Thành<br>công|
||3|Chuyển sang<br>trang 2..|Hiển thị đúng<br>dữ liệu trang 2,<br>không<br>trùng/khuyết.|Hiển thị đúng<br>dữ liệu trang 2,<br>không<br>trùng/khuyết.|Thành<br>công|
|**TC04**||||||
|Thêm tồn<br>kho|1|Ở trang danh<br>sách bệnh<br>nhân.|Có thể<br>chọn/bấm vào 1<br>bệnh nhân.|Có thể<br>chọn/bấm vào 1<br>bệnh nhân.|Thành<br>công|
||2|Nhấn vào thẻ<br>(card) một<br>bệnh nhân.|Điều hướng<br>sang màn hình<br>chi tiết/hồ sơ<br>bệnh nhân.|Điều hướng<br>sang màn hình<br>chi tiết/hồ sơ<br>bệnh nhân.|Thành<br>công|
||3|Đối chiếu<br>thông tin bệnh<br>nhân.|Thông tin hiển<br>thị đúng theo<br>bệnh nhân đã<br>chọn.|Thông tin hiển<br>thị đúng theo<br>bệnh nhân đã<br>chọn.|Thành<br>công|



121 

**Phát triển phần mềm hướng dịch vụ** 

|**TC05**||||||
|---|---|---|---|---|---|
|Cập nhật<br>thông tin<br>lô tồn<br>kho|1|Vào màn hình<br>chi tiết bệnh<br>nhân.|Có nút/chức<br>năng Chỉnh sửa<br>(nếu hệ thống<br>cho phép).|Có nút/chức<br>năng Chỉnh sửa<br>(nếu hệ thống<br>cho phép).|Thành<br>công|
||2|Nhấn Chỉnh<br>sửa, thay đổi<br>1–2 trường<br>(SĐT/địa<br>chỉ…).|Cho phép nhập<br>dữ liệu hợp lệ,<br>có kiểm tra bắt<br>buộc.|Cho phép nhập<br>dữ liệu hợp lệ,<br>có kiểm tra bắt<br>buộc.|Thành<br>công|
||3|Nhấn<br>Lưu/Cập nhật.|Hệ thống cập<br>nhật thành công<br>và thông báo.|Hệ thống cập<br>nhật thành công<br>và thông báo.|Thành<br>công|



_Bảng 4.6 Kiểm thử chức năng quản lý tồn kho_ 

# **4.3. Kiểm Thử Hiệu Năng** 

# **4.3.1. Các chỉ số** 

- Total requests sent (4,439): Tổng số yêu cầu (request) đã được gửi đi 

- trong suốt quá trình test (3 phút). 

- Requests/second (23.61): Thông lượng (Throughput). Trung bình hệ 

- thống xử lý được khoảng 23.6 request mỗi giây. 

- Avg. response time (28 ms): Thời gian phản hồi trung bình. Server mất trung bình 28 mili-giây để trả về kết quả. Đây là con số rất tốt (nhanh). 

- P90 (42 ms): 90% số lượng request có thời gian phản hồi nhanh hơn hoặc bằng 42ms. Chỉ có 10% chậm hơn mức này. 

   - P95 (86 ms): 95% số lượng request hoàn thành trong dưới 86ms. 

- P99 (263 ms): 99% số lượng request hoàn thành trong dưới 263ms. 1% 

- còn lại (các ngoại lệ/outliers) chậm hơn mức này. Chỉ số này quan trọng để phát hiện hiện tượng "giật lag" thỉnh thoảng mới gặp. 

122 

**Phát triển phần mềm hướng dịch vụ** 

- Error rate (0.00%): Tỷ lệ lỗi. Không có request nào bị lỗi (HTTP 500, 

- 404, hoặc timeout). 

# **4.3.2. Kết quả kiểm thử một số API** 

- Kiểm thử API GET http://localhost:9000/appointment/get/2011 



<!-- Start of picture text -->
HMS (#30) Run Again Compare runs Share 000<br>50 VU . Dec 21, 2025 15:42:05 (3 mins) · Ramp up (40 seconds)<br>Summary Errors<br>Total requests sent ① Requests/second ① Avg. response time ① P90 ③ P95 ① P99  Error rate ①<br>4,439 23.61 28 ms 42 ms 86 ms 263 ms % 000<br>Filter by requests Avg. response<br>80 250<br>150 200<br>60<br>100 150<br>40<br>100<br>20 50 50<br>0 0 0<br>15:42:29 15:42:48 15:43:07 15:43:26 15:43:45 15:44:04 15:44:23 15:44:42 15:45:01 15:45:20<br>Requests/second Avg. response Error rateVirtual users<br><!-- End of picture text -->

_Hình 4.1 Kiểm thử hiệu nắng API GET_ 

_http://localhost:9000/appointment/get/2011_ 

- Kiểm thử API GET http://localhost:9000/profile/doctor/getAll 



<!-- Start of picture text -->
HMS (#31) Run Again Compare runs Share 000<br>50 VU . Dec 21, 2025 15:54:52 (3 mins) · Ramp up (40 seconds)<br>Summary Errors<br>Total requests sent  Requests/second  Avg. response time ① P90 ① P95 ① P99 ③ Error rate ①<br>4,565 24.29 25 ms 35 ms 85 ms 308 ms 0.00 %<br>Filter by requests Avg. response<br>80 140 250<br>120<br>200<br>60 100<br>80 150<br>40 60 100<br>20 40 50<br>20<br>0 0<br>15:55:15 15:55:34 15:55:53 15:56:12 15:56:31 15:56:50 15:57:09 15:57:28 15:57:47 15:58:06<br>Requests/secondAvg. response Error rateVirtual users<br><!-- End of picture text -->

_Hình 4.2 Kiểm thử hiệu nắng API GET http://localhost:9000/profile/doctor/getAll_ 

- Kiểm thử API GET http://localhost:9000/patient/doctor/getAll 

123 

**Phát triển phần mềm hướng dịch vụ** 



<!-- Start of picture text -->
HMS (#32) Run Again Compare runs Share 000<br>50 VU . Dec 21, 2025 16:00:18 (3 mins)· Ramp up (40 seconds)<br>Summary Errors<br>Total requests sent ① Requests/second  Avg. response time  P90 ③ P95  P99  Error rate<br>4,322 22.97 32 ms 56 ms 117 ms 317 ms 0.00 %<br>Filter by requests Avg. response<br>80 80 200<br>60 60 150<br>40 40 100<br>20 20 50<br>0 0 0<br>16::146::16::16::16::16::16::106::160::16::3<br>Requests/second Avg. response Error rate Virtual users<br><!-- End of picture text -->

_Hình 4.3 Kiểm thử hiệu nắng API GET_ 

_http://localhost:9000/profile/doctor/getAll_ 

# **4.3.3. Nhận Xét Trên Kết Quả Kiểm Thử** 

- Về Độ Tin Cậy 

+ Tỷ lệ lỗi hoàn hảo (0.00%): Trong tổng cộng hơn 13.000 requests qua 3 lần chạy, không có bất kỳ request nào bị lỗi (HTTP 500, Timeout, Connection Refused). 

+ Logic xử lý vững chắc: Hệ thống chứng minh được code logic (Controller/Service) hoạt động chính xác ngay cả khi chịu áp lực cao. 

+ Khả năng chịu tải cơ bản tốt: Mức tải 50 VUs (người dùng ảo) không làm sập hệ thống, chứng tỏ cấu hình Tomcat/Server cơ bản đã đáp ứng đủ. 

Về Tốc Độ Phản Hồi (Latency) - Tốt nhưng chưa đều 

+ Tốc độ trung bình (Avg) xuất sắc: Thời gian phản hồi trung bình chỉ dao động từ 25ms - 32ms. Đây là con số rất lý tưởng cho một ứng dụng quản lý . 

+ Hiệu ứng "Warm-up" (Làm nóng): Lần chạy số 2 có tốc độ trung bình tốt nhất , cho thấy hệ thống hoạt động hiệu quả hơn khi Cache và JVM (Java Virtual Machine) đã được "làm nóng" sau lần chạy đầu tiên. 

+ Chênh lệch P95 và P99: Khoảng cách giữa P95 (~117ms) và P99 (~317ms) khá lớn và ngày càng nới rộng. Điều này cho thấy đa số người 

124 

**Phát triển phần mềm hướng dịch vụ** 

dùng thấy nhanh, nhưng một nhóm nhỏ "kém may mắn" (1%) phải chịu độ trễ cao gấp 10 lần mức trung bình. 

- Về Độ Ổn Định Dấu hiệu suy giảm hiệu năng : Khi chạy liên tiếp 3 lần, thông lượng (Throughput) có xu hướng giảm ở lần cuối (từ 24.29 xuống 22.97 reqs/s). 

-Biểu đồ biến dạng: 

+ Run 1: Biểu đồ phẳng, ổn định. 

+ Run 2: Xuất hiện 1 đỉnh nhọn (spike). 

+ Run 3: Biểu đồ hình "răng cưa" dao động mạnh. 

-> Nhận xét: Hệ thống không duy trì được phong độ ổn định khi thời gian test kéo dài. Dạng biểu đồ răng cưa là dấu hiệu điển hình của việc tranh chấp tài nguyên (Resource Contention). 

- Về Tài Nguyên & Hạ Tầng (Resource & Infrastructure) 

+ Nghi vấn về Database: Việc hiệu năng giảm dần sau mỗi lần test (khi dữ liệu nạp vào nhiều hơn) là dấu hiệu cảnh báo về khả năng thiếu Index trong Database hoặc câu lệnh SQL chưa tối ưu (Full Table Scan). 

+ Nghi vấn về Garbage Collection (GC): Sự trồi sụt liên tục ở biểu đồ lần 3 gợi ý rằng bộ dọn rác của Java (GC) có thể đang phải chạy quá thường xuyên để giải phóng bộ nhớ, gây ra các khoảng dừng ngắn (micropauses) làm tăng độ trễ. 

+ Khả năng hồi phục (Recovery): Mặc dù có các đỉnh nhọn (lag), hệ thống vẫn tự phục hồi lại ngay sau đó (đường biểu đồ đi xuống lại), cho thấy hệ thống không bị "treo" hoàn toàn. 

125 

**Phát triển phần mềm hướng dịch vụ** 

# **KẾT LUẬN VÀ KIẾN NGHỊ** 

Trong quá trình thực hiện đề tài “Xây dựng hệ thống quản lý phòng khám theo kiến trúc microservices”, chúng em đã có cơ hội vận dụng các kiến thức nền tảng về phân tích yêu cầu và thiết kế phần mềm vào thực tiễn. Từ việc tìm hiểu bài toán, mô tả và phân tích yêu cầu, thiết kế hệ thống theo hướng tách dịch vụ, triển khai các chức năng đến kiểm thử và đánh giá kết quả, chúng em hiểu rõ hơn cách áp dụng lý thuyết vào một dự án phần mềm thực tế. 

Việc thực hiện đề tài không chỉ giúp nhóm nắm vững quy trình phát triển phần mềm mà còn rèn luyện kỹ năng làm việc nhóm, quản lý thời gian và xử lý các vấn đề phát sinh trong quá trình triển khai. Chúng em nhận thấy rằng, với một hệ thống tách thành nhiều dịch vụ, việc phân tích và thiết kế cẩn thận là rất quan trọng để các service phối hợp ổn định. Bên cạnh đó, việc phân công công việc hợp lý, cập nhật tiến độ thường xuyên và chú trọng kiểm thử theo từng chức năng như đăng nhập, quản lý hồ sơ, đặt lịch hẹn, khám bệnh, bán thuốc đóng vai trò thiết yếu để hoàn thiện sản phẩm và đáp ứng yêu cầu sử dụng của hệ thống. 

Trong thời gian tới, nhóm kiến nghị tiếp tục chuẩn hóa thiết kế API để đồng nhất cách đặt tên và cấu trúc dữ liệu trả về, nhằm giúp việc tích hợp và kiểm thử thuận lợi hơn. Ngoài ra, nên bổ sung các ràng buộc nghiệp vụ quan trọng như tránh đặt lịch trùng giờ, kiểm tra thời gian hợp lệ, kiểm tra tồn kho khi bán thuốc và kê đơn, đồng thời cải thiện thông báo lỗi để người dùng dễ hiểu và dễ xử lý. Nhóm cũng đề xuất bổ sung ghi log, theo dõi tình trạng service và đo hiệu năng để hỗ trợ vận hành thực tế. Cuối cùng, cần mở rộng phạm vi kiểm thử, đặc biệt là kiểm thử tích hợp giữa các service và kiểm thử tải, để hệ thống hoạt động ổn định hơn khi triển khai trên môi trường thực tế. 

Cuối cùng, chúng em xin gửi lời cảm ơn đến thầy Hoàng Quang Huy đã tận tình hướng dẫn, cũng như các bạn đồng hành đã hỗ trợ trong suốt quá trình thực hiện đề tài. Những kinh nghiệm và kiến thức thực tiễn thu được từ dự án này sẽ là nền tảng vững chắc để chúng em ứng dụng trong các môn học và dự án thực tế sau này, đặc biệt là các hệ thống phát triển theo mô hình kiến trúc microservices. 

126 

**Phát triển phần mềm hướng dịch vụ** 

# **TÀI LIỆU THAM KHẢO** 

[1] Phùng Đức Hòa (Chủ biên), Hoàng Quang Huy, Hoàng Văn Hoành, Nguyễn Đức Lưu , Trịnh Bá Quý (2019), _Giáo trình Nhập môn công nghệ phần mềm,_ Nhà xuất bản thống kê. 

[2] Nguyễn Bá Nghiễn (Chủ biên); Ngô Văn Bình; Vương Quốc Dũng; Đỗ Sinh Trường (2020), _Giáo trình Lập trình hướng đối tượng với Java,_ Nhà xuất bản thống kê. 

[3] Vũ Thị Dương, Phùng Đức Hòa, Nguyễn Thị Hương Lan (2015), _Giáo trình phân tích thiết kế hướng đối tượng,_ Nhà xuất bản Khoa học và kỹ thuật. 

[4] GeeksforGeeks (2022), _Web Development Using Java Technology For Beginners,_ truy cập ngày 14/11/2024, từ: <u>https://www.geeksforgeeks.org/ web-development-using-java-technology-for-beginners/</u> 

[5] GeeksforGeeks (2024), _Class Diagram | Unified Modeling Language (UML),_ truy cập ngày 05/11/2024, từ: https://www.geeksforgeeks.org/unifiedmodeling-language-uml-class-diagrams/ 

127 

