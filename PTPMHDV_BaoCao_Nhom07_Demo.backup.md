## **ĐẠI HỌC CÔNG NGHIỆP HÀ NỘI TRƯỜNG CÔNG NGHỆ THÔNG TIN VÀ TRUYỀN THÔNG** 

BÁO CÁO BÀI TẬP LỚN HỌC PHẦN PHÁT TRIỂN PHẦN MỀM HƯỚNG DỊCH VỤ 

**XÂY DỰNG ỨNG DỤNG QUẢN LÝ ĐẶT VÉ XEM PHIM** 

GVHD: ThS. Hoàng Quang Huy Nhóm: 07 

Sinh viên: Hoàng Thanh Diệu Lường Thị Linh Đan Đào Gia Huy Lê Quang Hiếu 

Lớp: 20261IT6151005 Khóa: 19 

Hà Nội, tháng 10 năm 2026 

# **LỜI NÓI ĐẦU** 

Trong bối cảnh Cách mạng công nghiệp 4.0, chuyển đổi số đang diễn ra mạnh mẽ trong nhiều lĩnh vực, trong đó có ngành công nghiệp điện ảnh và dịch vụ giải trí. Nhu cầu xem phim tại rạp ngày càng đa dạng, đòi hỏi các hệ thống quản lý và bán vé phải đáp ứng được yêu cầu về tốc độ xử lý, tính tiện lợi và trải nghiệm người dùng. Tuy nhiên, các hệ thống quản lý đặt vé truyền thống, đặc biệt là những hệ thống được xây dựng theo kiến trúc nguyên khối, thường gặp nhiều hạn chế về khả năng mở rộng, bảo trì và tích hợp các dịch vụ mới khi quy mô hệ thống ngày càng phát triển. 

Nhận thức được những vấn đề trên, nhóm chúng em đã lựa chọn đề tài “ **Xây dựng ứng dụng quản lý đặt vé xem phim** ” dựa trên kiến trúc Microservices. Đây là một hướng tiếp cận trong thiết kế phần mềm, cho phép phân chia hệ thống thành các dịch vụ độc lập, có khả năng phát triển, triển khai và mở rộng riêng biệt. Mục tiêu của báo cáo là trình bày quá trình phân tích, thiết kế và xây dựng hệ thống quản lý dặt vé xem phim theo kiến trúc Microservices. Hệ thống tập trung vào các chức năng chính như quản lý người dùng, xác thực và phân quyền, quản lý phim, rạp chiếu, lịch chiếu, đặt vé, thanh toán trực tuyến, quản lý dịch vụ bắp nước, khuyến mãi và đánh giá phim. Các chức năng giao tiếp thông qua RESTful API và sử dụng Message Broker. Bên cạnh đó, hệ thống ứng dụng các thành phần như API Gateway và Service Discovery nhằm hỗ trợ định tuyến yêu cầu, quản lý và khám phá các dịch vụ. 

Tuy nhiên, do thời gian thực hiện và kinh nghiệm thực tế còn hạn chế, quá trình nghiên cứu và xây dựng hệ thống khó tránh khỏi những thiếu sót. Vì vậy, nhóm chúng em rất mong nhận được những ý kiến nhận xét, đánh giá và đóng góp từ thầy để tiếp tục hoàn thiện báo cáo cũng như sản phẩm của nhóm. 

Nhóm chúng em xin chân thành cảm ơn! 

# **MỤC LỤC** 

|DANH MỤC KÝ HIỆU VÀ CHỮ VIẾT TẮT|i|
|---|---|
|DANH MỤC HÌNH VẼ|ii|
|DANH MỤC BẢNG BIỂU|iii|
|CHƯƠNG 1. TỔNG QUAN VÀ CƠ SỞ LÝ THUYẾT|1|
|1.1 Đặt vấn đề và tổng quan dự án....................................................|........................1|
|1.2 Mục tiêu của dự án......................................................................|.........................1|
|1.3 Cơ sở lý thuyết và công nghệ áp dụng.........................................|........................2|
|1.3.1 Kiến trúc microservices............................................................|........................2|
|1.3.2 Các công nghệ triển khai..........................................................|........................2|
|1.4 Phương pháp thực hiện................................................................|........................3|
|1.5 Cấu trúc bài báo...........................................................................|........................ 3|
|CHƯƠNG 2. PHÂN TÍCH VÀ ĐẶC TẢ YÊU CẦU|4|
|2.1 Mô tả bài toán..............................................................................|........................4|
|2.2 Đặc tả yêu cầu chức năng............................................................|........................4|
|2.2.1 Mô tả yêu cầu chức năng phía khách hàng...............................|........................4|
|2.2.2 Mô tả yêu cầu chức năng phía nhân viên.................................|.........................4|
|2.2.3 Mô tả yêu cầu chức năng phía người quản trị..........................|.........................5|
|2.3 Đặc tả yêu cầu dữ liệu.................................................................|.........................5|
|2.3.1 Xác thực và phân quyền...........................................................|.........................5|
|2.3.2 Quản lý người dùng..................................................................|........................6|
|2.3.3 Quản lý rạp, phim và lịch chiếu................................................|........................6|
|2.3.4 Bắp nước, khuyến mãi và đánh giá...........................................|........................6|
|2.3.5 Quản lý đặt vé...........................................................................|........................6|



|2.3.6 Quản lý thanh toán.................................................................|...........................6|
|---|---|
|2.4 Yêu cầu phi chức năng..............................................................|...........................7|
|2.5 Mô hình hóa chức năng............................................................|...........................7|
|2.5.1 Biểu đồ use case tổng quan....................................................|...........................7|
|2.5.2 Biểu đồ use case phân rã phía khách hàng.............................|...........................7|
|2.5.3 Biểu đồ use case phân rã phía nhân viên...............................|...........................7|
|2.5.4 Biểu đồ use case phân rã phía người quản trị........................|...........................7|
|CHƯƠNG 3. THIẾT KẾ HỆ THỐNG|8|
|3.1 Thiết kế cơ sở dữ liệu...............................................................|...........................8|
|3.2 Thiết kế Backend......................................................................|...........................8|
|3.3 Thiết kế Frontend......................................................................|...........................8|
|CHƯƠNG 4. CÀI ĐẶT KIỂM THỬ DỰ ÁN|9|
|4.1 Phần cài đặt...............................................................................|...........................9|
|4.2 Phần kiểm thử chức năng..........................................................|...........................9|
|4.3 Phần kiểm thử hiệu năng..........................................................|...........................9|
|KẾT LUẬN VÀ KIẾN NGHỊ|10|
|TÀI LIỆU THAM KHẢO|11|



**DANH MỤC KÝ HIỆU VÀ CHỮ VIẾT TẮT** 

IGFHDB 

1 

**DANH MỤC HÌNH VẼ** 

### FGH 

2 

**DANH MỤC BẢNG BIỂU** 

Fygh 

3 

**CHƯƠNG 1. TỔNG QUAN VÀ CƠ SỞ LÝ THUYẾT** 

## **1.1 Đặt vấn đề và tổng quan dự án** 

Trong bối cảnh chuyển đổi số, ngành công nghiệp điện ảnh ngày càng chú trọng nâng cao chất lượng phục vụ và tối ưu hóa quy trình quản lý. Các hệ thống quản lý bán vé được xây dựng theo kiến trúc nguyên khối, còn tồn tại nhiều hạn chế như khó mở rộng khi lượng truy cập tăng đột biến, nguy cơ ảnh hưởng toàn bộ hệ thống khi một thành phần gặp sự cố và khó khăn trong việc bảo trì, nâng cấp hoặc tích hợp các dịch vụ mới. 

Xuất phát từ thực tế đó, đề tài “Xây dựng ứng dụng quản lý đặt vé xem phim” dựa trên kiến trúc Microservices. Thay vì xây dựng một ứng dụng nguyên khối, hệ thống được phân chia thành các dịch vụ độc lập. Các dịch vụ giao tiếp với nhau thông qua RESTful API và Message Broker, kết hợp với API Gateway và Service Discover. 

Dự án không chỉ tập trung giải quyết các bài toán nghiệp vụ trong hoạt động quản lý và bán vé xem phim như quản lý phim, lịch chiếu, đặt vé, lựa chọn ghế ngồi, thanh toán trực tuyến, quản lý dịch vụ bắp nước, chương trình khuyến mãi và đánh giá phim mà còn hướng đến xây dựng một hệ thống có tính năng nâng cao như hệ thống gợi ý phim, phân tích hành vi người dùng. 

## **1.2 Mục tiêu của dự án** 

Xây dựng một hệ thống quản lý đặt vé xem phim trực tuyến dựa trên kiến trúc Microservices, đảm bảo tính sẵn sàng cao, khả năng chịu lỗi và khả năng mở rộng, nhằm đáp ứng nhu cầu quản lý, đặt vé và thanh toán trực tuyến của người dùng, đồng thời nâng cao hiệu quả vận hành của các rạp chiếu phim. 

Kiến trúc hệ thống: Phân tách các nghiệp vụ cốt lõi thành những Microservices độc lập. Tích hợp API Gateway, Service Discovery và Message Broker để hỗ trợ giao tiếp, quản lý và điều phối hoạt động giữa các dịch vụ. 

Trải nghiệm người dùng: Xây dựng giao diện trực quan, dễ sử dụng, đáp ứng nhu cầu của khách hàng, nhân viên và người quản trị 

1 

An toàn và dữ liệu: Áp dụng cơ chế xác thực và phân quyền dựa trên JWT để bảo vệ thông tin người dùng và kiểm soát quyền truy cập. Đồng thời, đảm bảo tính nhất quán dữ liệu trong quá trình đặt vé, khóa ghế và thanh toán, hạn chế tình trạng đặt trùng ghế hoặc phát sinh giao dịch không hợp lệ. 

Tự động hóa quy trình: Tích hợp các cổng thanh toán điện tử như VNPay hoặc MoMo. Ứng dụng hệ thống thông báo tự động làm giảm thiểu thao tác thủ công. 

Khả năng mở rộng và bảo trì: Thiết kế các dịch vụ có khả năng phát triển, triển khai và nâng cấp độc lập, tạo điều kiện thuận lợi cho việc mở rộng chức năng, tối ưu hiệu năng và tích hợp các công nghệ mới trong tương lai. 

## **1.3 Cơ sở lý thuyết và công nghệ áp dụng** 

Để giải quyết bài toán đặt ra, nhóm nghiên cứu đã lựa chọn các công nghệ và kiến trúc tiên tiến nhất hiện nay, đảm bảo tính ổn định và hiệu năng cao. 

### **_1.3.1 Kiến trúc microservices_** 

Microservices là kiến trúc phân chia một ứng dụng lớn thành tập hợp các dịch vụ nhỏ, độc lập về quy trình và dữ liệu. 

Lý do lựa chọn cho dự án: 

- Tính độc lập: Nếu dịch vụ Đặt vé bị lỗi, dịch vụ Tra cứu phim vẫn hoạt động bình thường, không làm tê liệt toàn bộ phòng khám. 

- Khả năng mở rộng: Vào thời điểm nhiều bộ phim cùng ra mắt, ta có thể nhân bản riêng dịch vụ. Đặt vé để chịu tải mà không cần nâng cấp toàn bộ hệ thống. 

- Công nghệ đa dạng: Các dịch vụ khác nhau có thể được tối ưu bằng các công nghệ khác nhau (ví dụ: Chatbot dùng Python AI, Backend nghiệp vụ dùng Java). 

### **_1.3.2 Các công nghệ triển khai_** 

_Bảng 1.1 Các công nghệ triển khai_ 

|**Thành phần**|**Công nghệ**|**Phiên bản**|**Giấy phép**|**Lý do lựa chọn**|
|---|---|---|---|---|
|Backend|Spring Boot|4.1.1|Apache 2.0|Xây dựng các RESTful API|
|Framework||||cho từng Microservice.|



2 

|Frontend<br>Framework|ReactJS,<br>TypeScript||MIT|Xây dựng giao diện mượt mà,<br>hạn chế tải lại trang.|
|---|---|---|---|---|
|Thư viện đồ họa|Tailwind|||Tăng tốc độ thiết kế giao diện<br>và đảm bảo tính thẩm mỹ|
|Cơ sở dữ liệu|MySQL||GPLv2|Lưu trữ và quản lý dữ liệu giao<br>dịch thanh toán.|
||PostgreSQL||PostgreSQL<br>License|Lưu trữ dữ liệu quan hệ, hỗ trợ<br>giao dịch ACID và đảm bảo<br>tính toàn vẹn dữ liệu.|
|Message Broker|RabbitMQ||MLP 2.0|Hỗ trợ giao tiếp bất đồng bộ và<br>trao đổi sự kiện.|
|Hệ điều hành|Ubuntu<br>Linux|24.04 LTS|Nhiều giấy<br>phép|Cung cấp môi trường phát<br>triển, kiểm thử và sử dụng các<br>|
||Windows|11|Proprietary|công cụ lập trình.|
|Hệ sinh thái<br>Cloud|Spring<br>Cloud|||Cung cấp các mẫu thiết kế hệ<br>thống phân tán:Eureka,API<br>Gateway, OpenFeign.|



## **1.4 Phương pháp thực hiện** 

Dự án tuân theo quy trình phát triển phần mềm linh hoạt (Agile/Scrum), chia làm các giai đoạn: 

1. Phân tích yêu cầu và thiết kế kiến trúc tổng thể. 

2. Phát triển dịch vụ lõi (User, Movie, Booking, Payment). 

3. Phát triển các dịch vụ vệ tinh (Auth, Notification, Conssesion). 

4. Tích hợp Frontend và Backend. 

5. Kiểm thử tích hợp và triển khai. 

3 

## **1.5 Cấu trúc bài báo** 

Báo cáo sẽ được chia thành các chương từ Phân tích và đặc tả yêu cầu Website quản lí đặt vé xem phim, Thiết kế giao diện, cài đặt và kiểm thử Website, nhằm cung cấp cái nhìn tổng quát về quá trình thực hiện dự án. 

4 

**CHƯƠNG 2. PHÂN TÍCH VÀ ĐẶC TẢ YÊU CẦU** 

## **2.1 Mô tả bài toán** 

Hệ thống Quản lý đặt vé xem phim là một nền tảng phần mềm toàn diện, được xây dựng để giải quyết các thách thức trong quản lý rạp chiếu phim và cung cấp dịch vụ đặt vé trực tuyến. Hệ thống đóng vai trò trung tâm kết nối ba đối tượng chính: khách hàng, nhân viên và người quản trị. 

- Quy trình nghiệp vụ tổng thể được mô tả như sau: 

- + Đối với Khách hàng: Hệ thống cung cấp khả năng tự phục vụ cho phép khách hàng đăng ký, đăng nhập tài khoản, tìm kiếm phim, xem thông tin rạp và lịch chiếu, lựa chọn ghế ngồi và đặt vé trực tuyến. Khách hàng có thể áp dụng mã khuyến mãi, lựa chọn các dịch vụ bắp nước đi kèm và thực hiện thanh toán thông qua các cổng thanh toán điện tử như VNPay hoặc MoMo. Sau khi thanh toán thành công, khách hàng có thể xem thông tin vé, lịch sử đặt vé và thực hiện đánh giá phim. 

+ Đối với Nhân viên: Hệ thống cung cấp các công cụ hỗ trợ nghiệp vụ bán vé và phục vụ khách hàng tại rạp. Nhân viên có thể tra cứu thông tin phim, lịch chiếu, tình trạng ghế ngồi, hỗ trợ đặt vé và kiểm tra thông tin vé của khách hàng. Ngoài ra, nhân viên có thể hỗ trợ xử lý các yêu cầu liên quan đến đơn đặt vé, dịch vụ bắp nước và xác nhận vé khi khách hàng đến rạp. 

+ Đối với Người quản trị: Hệ thống cung cấp chức năng quản trị và điều hành hoạt động kinh doanh của rạp chiếu phim. Người quản trị có thể quản lý danh mục phim, thể loại, rạp chiếu, phòng chiếu, sơ đồ ghế và lịch chiếu; quản lý tài khoản người dùng, dịch vụ bắp nước, combo và chương trình khuyến mãi. Đồng thời, hệ thống hỗ trợ theo dõi các đơn đặt vé, giao dịch thanh toán, đánh giá phim và thống kê doanh thu nhằm phục vụ công tác quản lý, ra quyết định. 

- Hệ thống bao gồm các tác nhân chính sau: 

+ Khách hàng: Người sử dụng hệ thống để tìm kiếm thông tin phim, đặt vé, thanh toán trực tuyến và sử dụng các dịch vụ đi kèm. 

5 

+ Nhân viên: Người thực hiện các nghiệp vụ bán vé, kiểm tra vé, hỗ trợ khách hàng và xử lý các hoạt động phục vụ tại rạp chiếu phim. 

+ Người quản trị: Người chịu trách nhiệm quản lý, cấu hình và vận hành hệ thống, bao gồm quản lý phim, rạp chiếu, lịch chiếu, người dùng, dịch vụ, khuyến mãi và theo dõi hoạt động kinh doanh. 

## **2.2 Đặc tả yêu cầu chức năng** 

- **_2.2.1 Mô tả yêu cầu chức năng phía khách hàng_** 

- _2.2.1.1 Mô tả chức năng đăng ký tài khoản_ 

1. Tên use case: Đăng ký tài khoản 

2. Mô tả vắn tắt: Use case này cho phép người dùng đăng ký tài khoản khách hàng trên hệ thống. 

3. Luồng sự kiện: 

   - 3.1. Luồng cơ bản: 

      - 1) Use case này bắt đầu khi người dùng kích chuột vào nút “Đăng ký” trên thanh menu. Hệ thống hiển thị yêu cầu nhập thông tin đăng ký bao gồm tên họ và tên, email, số điện thoại, mật khẩu, xác nhận mật khẩu. 

      - 2) Khách hàng sẽ nhập thông tin tài khoản, kích chọn nút đồng ý với điều khoản dịch vụ sau đó kích nút “Tạo tài khoản”. Hệ thống sẽ kiểm tra thông tin đăng ký và tạo một tài khoản mới trong bảng users. 

Use case kết thúc. 

- 3.2. Luồng rẽ nhánh: 

   - 1) Tại bước 2 trong luồng cơ bản, nếu người dùng không nhập đầy đủ thông tin hoặc không đồng ý với điều khoản dịch vụ thì hệ thống sẽ hiển thị một thông báo lỗi yêu cầu nhập thêm thông tin còn thiếu. 

   - 2) Tại bước 2 trong luồng cơ bản, nếu người dùng nhập thông tin tài khoản không hợp lệ thì hệ thống sẽ hiển thị một thông báo lỗi yêu cầu nhập lại. Người dùng có thể nhập lại để tiếp tục hoặc kích vào nút “Hủy bỏ’ và use case kết thúc. 

   - 3) Tại bước 2 trong luồng cơ bản, nếu người dùng kích vào nút “Đăng nhập” thì hệ thống chuyển hướng đến use case Đăng nhập và use case kết thúc. 

6 

4) Tại bước 2 trong luồng cơ bản, nếu hệ thống tìm thấy email người dùng đã tồn tại trong cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi “Email đã tồn tại”. Người dùng cần nhập lại để tiếp tục. 

   - 5) Tại bất kỳ thời điểm nào trong quá trình thực hiện nếu use case không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

4. Các yêu cầu đặc biệt: 

Không có 

5. Tiền điều kiện: 

Không có 

6. Hậu điều kiện: 

Use case này kết thúc thì thông tin về tài khoản và khách hàng sẽ được cập nhật trong cơ sở dữ liệu. 

7. Điểm mở rộng 

Không có. 



<!-- Start of picture text -->
Đāng Nhp Dāng Ky<br>To tài khon mói<br>Tham gia cng chúng tôi đè đt vé xem phim d dàng<br>Ho và tên<br>Vui long nhàp ho tēn!<br>hoangdieu100506@gmail.com<br>Só din thoai (VD: 0901234567)<br>Vui lóng nhåp só đin thoai!<br>Xác nhn mt khu<br>Vui lòng xác nhn mt khǎu!<br>Ti đā đc và đng  vi Điu khon đich v và Chinh<br>sách bão mt<br>To tài khoàn<br>Đā có tài khoàn? Đāng nhp ngay<br><!-- End of picture text -->

- _2.2.1.2 Mô tả chức năng Đăng nhập_ 

1. Tên use case: Đăng nhập 

2. Mô tả vắn tắt: Use case này cho phép người dùng đăng nhập vào hệ thống với tài 

khoản đã có. 

3. Luồng sự kiện: 

   - 3.1. Luồng cơ bản: 

7 

1) Use case này bắt đầu khi người dùng kích chuột vào nút “Đăng nhập” trên thanh menu. Hệ thống hiển thị yêu cầu nhập thông tin đăng nhập bao gồm email, mật khẩu. 

2) Khách hàng sẽ nhập thông tin tài khoản sau đó kích nút “Đăng nhập”. Hệ thống sẽ kiểm tra thông tin đăng nhập trong bảng users và thông báo đăng nhập thành công. 

Use case kết thúc. 

3.2. Luồng rẽ nhánh: 

- 1) Tại bước 2 trong luồng cơ bản, nếu người dùng không nhập đầy đủ thông tin thì hệ thống sẽ hiển thị một thông báo lỗi yêu cầu nhập thêm thông tin còn thiếu. 2) Tại bước 2 trong luồng cơ bản, nếu người dùng nhập email không hợp lệ thì hệ thống sẽ hiển thị một thông báo lỗi yêu cầu nhập lại. Người dùng có thể nhập lại để tiếp tục hoặc kích vào nút “Hủy bỏ’ và use case kết thúc. 

- 3) Tại bước 2 trong luồng cơ bản, nếu người dùng kích vào nút “Đăng ký” thì hệ thống chuyển hướng đến use case Đăng ký và use case kết thúc. 

4) Tại bất kỳ thời điểm nào trong quá trình thực hiện nếu use case không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

4. Các yêu cầu đặc biệt: 

Không có 

5. Tiền điều kiện: 

Không có 

6. Hậu điều kiện: 

Không có 

7. Điểm mở rộng: 

Không có 

- _2.2.1.3 Mô tả chức năng xem chi tiết phim_ 

1. Tên use case: Xem chi tiết phim 

2. Mô tả vắn tắt: Use case này cho phép khách hàng xem chi tiết một bộ phim. 

3. Luồng sự kiện: 

8 

- 3.1. Luồng cơ bản: 

   - 1) Khách hàng kích chuột vào hình ảnh phim trên danh sách phim. Hệ thống lấy đoạn phim giới thiệu, tên phim, hình ảnh poster, thời lượng, ngày khởi chiếu, giới hạn độ tuổi, trạng thái phim, tên các thể loại phim, đạo diễn, diễn viên và mô tả từ bảng movies, movies_genres, genres; danh sách suất chiếu của phim đó được truy vấn từ bảng showtimes. Sau đó hiển thị lên màn hình. Use case kết thúc. 

- 3.2. Luồng rẽ nhánh: 

1) Tại bước 1 trong luồng cơ bản, nếu khách hàng kích chuột vào hình ảnh poster của một bộ phim trong danh sách phim gợi ý thì hệ thống chuyển hướng use case xem chi tiết phim của phim đó. Use case kết thúc. 

2) Tại bước 1 trong luồng cơ bản, nếu khách hàng kích vào thời gian chiếu phim theo rạp, hệ thống chuyển hướng đến use case chọn ghế và use case kết thúc. 3) Tại bất kỳ thời điểm nào trong quá trình thực hiện nếu use case không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

4. Các yêu cầu đặc biệt: 

Không có 

5. Tiền điều kiện: 

Không có 

6. Hậu điều kiện: 

Không có 

7. Điểm mở rộng 

Không có. 

9 



<!-- Start of picture text -->
|PHIM Đang chiu Sâp chiu Phim IMAX Toàn quőc<br>ClNGUyEN<br>TOP KINH DI NHAT TA RAP<br>NGAY 23.10.2026<br>Mua vé<br>O Trailer<br>ÁN MANG<br>KARAÓKE<br>30.10.202 7.2<br>SUT CHIÉU DC BI 0 18:00  21.10.2026<br>T16 T18<br><!-- End of picture text -->

Án Mng Karaoke 

Cõi Nguyn 

ÁNMANGCO MOT GIONG HÁT BÁNG CHET? KARAÓKE SUAT CHIEU DÄC BIÊT T18:00 NGAY 21.10.2026 



<!-- Start of picture text -->
| PHIM DANG CHIU<br>Án Mng Karaoke T16<br>①96 Phút21/10/2026<br>7.2 (90 voles)<br>Quóc gia: Vit Nam ÁNMANG<br>Nhà sàn xuát: Đang cp nht KARAOKE<br>Thé loai: Kinh Di<br>ANMANG<br>KARAOKE Dao diên: Hoàng Lé T16<br>SUAT CHÉU BC BIÉT8.002L0.202830.10.202 Diēn viên: Dai Nghia Doàn Thiên Än Vän Dung Thanh Sdn Án Mang Karaoke<br>Trinh Thão Quynh Lý Ta Lâm Phudng Dung<br>Cōl NGuyEN<br>Ni Dung Phim<br>Án Mng Karaoke ké vé tnh huőng trd trěu khi ngui phu n mê hát karaoke trò thành nan nhån trong mt vy án mang.<br>Khi ngui hàang xóm m hát karaoke bát ngà bi sát hi trong cän homestay thién bit Lp trên núi, chuyén hành hung ca mt xóm nhó bibin thành trò chdi dáu ti bát dc di... 7.1<br>Phim mdi Án Mng Karaoke suát chiéu sdm tù 21-25.10 (không áp dung Movie voucher), du kién khdi chiéu 30.10.2026 tąi các rap chiéu TOP<br>phim toàn quóc.<br>Ci Nguyén<br><!-- End of picture text -->

#### Ni Dung Phim 

Án Mng Karaoke ké vé tnh huőng trd trěu khi ngui phu n mê hát karaoke trò thành nan nhån trong mt vy án mang. Khi ngui hàang xóm m hát karaoke bát ngà bi sát hi trong cän homestay thién bit Lp trên núi, chuyén hành hung ca mt xóm nhó bibin thành trò chdi dáu ti bát dc di... bin thành trò chdi dáu ti bát dc di... Phim mdi Án Mng Karaoke suát chiéu sdm tù 21-25.10 (không áp dung Movie voucher), du kién khdi chiéu 30.10.2026 tąi các rap chiéu phim toàn quóc. 

### _2.2.1.4 Mô tả chức năng tìm kiếm phim_ 

1. Tên use case: Tìm kiếm phim 

2. Mô tả vắn tắt: Use case này cho phép khách hàng tìm kiếm phim bằng từ khóa. 

3. Luồng sự kiện: 

   - 3.1. Luồng cơ bản 

10 

1) Use case này bắt đầu khi khách hàng nhập từ khóa tìm kiếm theo tên phim hoặc chọn bộ lọc trên giao diện tìm kiếm phim và kích vào nút “Tìm kiếm”. Hệ thống ghi nhận các tiêu chí tìm kiếm, thực hiện truy vấn bảng movies, movies_genres và genres trong cơ sở dữ liệu để lọc danh sách các phim và hiển thị thông tin phim bao gồm: tên phim, hình ảnh poster, thời lượng, ngày khởi chiếu, giới hạn độ tuổi, trạng thái phim và tên các thể loại phim lên màn hình. 

2) Khách hàng kích chọn một phim cụ thể để xem thông tin chi tiết. Hệ thống truy cập bảng movies, movies_genres và genres và lấy các thông tin gồm mô tả, ngôn ngữ, trailer, đạo diễn, diễn viên cũng như danh sách suất chiếu của phim đó được truy vấn từ bảng showtimes và hiển thị lên màn hình. 

Use case kết thúc. 

- 3.2. Luồng rẽ nhánh 

   - 1) Tại bước 1 trong luồng cơ bản, nếu hệ thống không tìm thấy phim nào phù hợp từ khóa thì hệ thống sẽ thông báo “Không tìm thấy kết quả cho từ khóa” và use case kết thúc. 

   - 2) Tại bước 2 trong luồng cơ bản, nếu người dùng kích chọn vào nút một suất chiếu trong danh sách suất chiếu thì hệ thống chuyển hướng sang use case Chọn ghế và use case này kết thúc. 

3) Tại bất kỳ thời điểm nào trong quá trình thực hiện nếu use case không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

4. Các yêu cầu đặc biệt 

Không có 

5. Tiền điều kiện 

Không có 

6. Hậu điều kiện 

Không có 

7. Điểm mở rộng 

Không có 

11 



<!-- Start of picture text -->
shi chi em em<br>Ch Ch Em Em 3<br>Chính Kich<br>★ 10 (DANG CHIÉU<br>Chi Chi Em Em 2<br>Chính Kich, Gay Cn<br>★ 8.1<br>chi chi em em<br>mo Q 三<br>Ch Ch Em Em 3<br>Chi Chj Em Em 3 2026 122 phút<br>★ 10 18+ Đô tuói<br>Khän già túr 18 tudi<br>Mt mng nhn tinh ái không li thoát!<br> Mua vé ngay ☆Xem review<br>NÔI DUNG<br>Giūa xā hi Bác B cū đay l gišo và nhāng khuón phép khđt khe,<br>nhang mái quan h chōng chéo và nhāng lya chon trai vdi khuōn phép dan tao nên mt mng nhn tinh cm<br>rāi ren, noi mi ngui đēu có mt bí mļt môt toan tính và môt ngui khōng th goi tēn. Khi tinh ylu và danh dy<br>khōng thé càng tn tai lu ai sē là ngui thoát khi mng nhn āy – và ai sē phäi trá giá cho th tinh cm minh<br>khōng thé cung li? Thu gon<br>NGAY CHIÉU quÓc GIA THÉ LONI<br>30/10/2026 Vit Nam Chính kjch<br>Ljch chiu Chj Chj Em Em3 © Ho Chi Minh ④ Gin byn<br>THÜ4 THÚ S THÜ6 TH07 CHÚ NHAT THÜ2 THÜ3 THÜ4 THÜ5<br><27 28 29 30 31 2 3 4 5<br><!-- End of picture text -->

### _2.2.1.5 Mô tả chức năng đặt vé xem phim_ 

- 2.2.1.5.1 Đặc tả use case Chọn rạp chiếu, phim và suất chiếu 

1. Tên use case: Chọn rạp chiếu, phim và suất chiếu 

2. Mô tả vắn tắt: Use case này cho phép khách hàng chọn suất chiếu phim trên hệ thống. 

3. Luồng sự kiện 

   - 3.1. Luồng cơ bản 

      - 1) Use case này bắt đầu khi khách hàng kích vào nút “Mua vé” trên thanh menu. Hệ thống hiển thị màn hình yêu cầu nhập hoặc chọn các thông tin bao gồm rạp chiếu, phim và suất chiếu lên màn hình. 

      - 2) Khách hàng kích vào thanh “Chọn rạp chiếu”. Hệ thống lấy tên các rạp chiếu từ bảng cinemas và hiển thị lên màn hình. 

12 

3) Khách hàng chọn một rạp chiếu trong danh sách rạp chiếu và kích vào thanh “Chọn phim”. Hệ thống lấy tên, hình ảnh poster các bộ phim đang chiếu từ bảng movies và hiển thị lên màn hình. 

4) Khách hàng kích chọn một bộ phim trong danh sách phim và kích vào thanh “Chọn suất”. Hệ thống lấy ngày chiếu và thời gian chiếu theo ngày của bộ phim và rạp phim đã chọn từ bảng showtimes và hiển thị lên màn hình. 

5) Khách hàng chọn một ngày chiếu và thời gian chiếu trong danh sách suất chiếu. Hệ thống ghi nhận và hiển thị suất chiếu khách hàng đã chọn Use case kết thúc. 

- 3.2. Luồng rẽ nhánh 

1) Tại bước 2, 3, 4 trong luồng cơ bản, nếu hệ thống không tìm thấy dữ liệu tương ứng trong cơ sở dữ liệu thì báo lỗi “Không tìm thấy dữ liệu phù hợp” và use case kết thúc. 

2) Tại bước 5 trong luồng cơ bản, nếu khách hàng kích nút “Tiếp tục”. Hệ thống sẽ chuyển hướng sang use case Chọn ghế và use case này kết thúc. 3) Tại bất kỳ thời điểm nào trong quá trình thực hiện nếu use case không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

4. Các yêu cầu đặc biệt 

5. Tiền điều kiện 

Khách hàng phải đăng nhập vào hệ thống để có thể đặt vé. 

6. Hậu điều kiện 

7. Điểm mở rộng 

Không có 





13 

Chon phim / Rp/ Suát Chon gh Chon thúc ǎn Thanh toán Xác nhn 



<!-- Start of picture text -->
CHICHI Ch Ch Em Em 3 Galaxy CineO Vincom Đan Phung - RAP<br>EhM 2D Ph Đ - T18 2<br>3010.2026 Suát: 18:00- Th Năm, 29/10/2026<br>Chn v trí - Hà Ni<br>TP H Chí Minh Hà Ni Đà Näng An Giang Bà Ra - Vūng Tu Bén Tre Cà Mau<br>Đåk Läk Häi Phòng Khánh Hòa Ngh An Tây Ninh Tha Thiên Hu<br>Chn phim - Ch Ch Em Em 3<br>Chon sut<br><!-- End of picture text -->

- 2.2.1.5.2 Đặc tả use case Chọn ghế 

1. Tên use case: Chọn ghế 

2. Mô tả vắn tắt: Use case này cho phép khách hàng chọn ghế ngồi với suất chiếu đã chọn trước khi thực hiện use case này. 

3. Luồng sự kiện 

   - 3.1. Luồng cơ bản 

      - 1) Use case này bắt đầu khi khách hàng kích chọn suất chiếu. Hệ thống lấy sơ đồ ghế từ bảng rooms, vị trí ghế từ bảng seats, trạng thái và giá vé showtimes_seats và hiển thị lên màn hình. 

      - 2) Khách hàng chọn một hoặc nhiều ghế trống. Hệ thống ghi nhận lựa chọn, cập nhật thông tin ghế tạm thời trong bảng showtimes_seats, thêm một bản ghi trong bảng bookings và bắt đầu tính thời gian giữ ghế sau đó hiển thị lên màn hình ghế và thời gian giữ ghế còn lại. 

Use case kết thúc. 

- 3.2. Luồng rẽ nhánh 

   - 1) Tại bước 2 trong luồng cơ bản, nếu khách hàng kích chọn nút “Tiếp tục” thì hệ thống sẽ chuyển hướng đến use case Chọn bắp nước và use case này kết thúc. 

14 

   - 2) Tại bất kỳ thời điểm nào trong quá trình thực hiện nếu use case không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

4. Các yêu cầu đặc biệt 

5. Tiền điều kiện 

Khách hàng phải đăng nhập vào hệ thống và đã chọn suất chiếu. 

6. Hậu điều kiện 

Không có. 

7. Điểm mở rộng 

Không có 



<!-- Start of picture text -->
Hoàng Thanh Diu<br>★ Mua Vé Phim CineTag# Góc Đin AnhSu Kin Rap/Giá Vé Rap Đšc Bit CINEG<br>GalaxyCinema 0 Stars<br>Chon phim / Rp / Sut Chon ghě Chon th�c ǎnThanh toán Xác nhn<br>Đi sut chiu 18:00 20:15 22:30<br>Chj Chj Em Em 3<br>2D Phų Đé<br>ET VT 12 11 10 6<br>17 16 15 10<br>15 12 11 10<br>15 Galaxy CineO Vincom ĐDan Phung - RAP 2<br>Sut: 18:00 - Th Năm, 29/10/2026<br>15 1413 11 10<br>18 17 15 13 12 11 10 Ghé: E91x Ghé don 70.000<br>18 17 16 15 1413121110<br>18 17 16 15 14 13 12 11 10 9 Tóng cng 70.000d<br>Quay lai Tiép tψc<br>Ghé dā bán Ghé dang chon Gh VIP Ghé ddn Gh đôi Ghé ba<br><!-- End of picture text -->

- 2.2.1.5.3 Đặc tả use case Thanh toán 

1. Tên use case: Thanh toán 

2. Mô tả vắn tắt: Use case này cho phép khách hàng thực hiện thanh toán vẽ đã đặt trên hệ thống. 

3. Luồng sự kiện 

   - 3.1. Luồng cơ bản 

      - 1) Use case này bắt đầu khi khách hàng chọn phương thức thanh toán trong danh sách phương thức thanh toán và kích chọn nút “Thanh toán” từ màn hình đặt vé. Hệ thống lấy thông tin đặt vé bao gồm tên phim, giới hạn độ tuổi và hình ảnh poster từ bảng movies; tên rạp chiếu từ bảng cinemas; thời gian chiếu, ngày chiếu 

15 

từ bảng showtimes; số lượng ghế từ bảng bookings; loại ghế và vị trí ghế từ bảng seats; combo và bắp nước từ bảng consessions, hệ thống tính toán tổng tiền vé; ô checkbox xác nhận điều khoản dịch vụ sau đó hiển thị lên màn hình. 

2) Khách hàng kích vào nút “Thanh toán”. Hệ thống hiển thị màn hình thanh toán theo phương thức mà khách hàng đã chọn, cập nhật trạng thái thanh toán trong bảng payments trong cơ sở dữ liệu. 

3) Khách hàng thực hiện thanh toán. Hệ thống cập nhật trạng thái thanh toán thành công trong bảng payments và hiển thị thông báo lên màn hình. Use case kết thúc. 

- 3.2. Luồng rẽ nhánh 

1) Tại bước 3 trong luồng cơ bản, khách hàng không thực hiện thanh toán theo phương thức đã chọn mà chọn về màn hình chọn phương thức thì hệ thống sẽ hiển thị thông báo lỗi. 

- 2) Tại bước 3 trong luồng cơ bản, khách hàng không thực hiện thanh toán trong thời gian giữ ghế thì hệ thống sẽ thông báo lỗi và use case kết thúc. 

3) Tại bất kỳ thời điểm nào trong quá trình thực hiện nếu use case không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

4. Các yêu cầu đặc biệt 

5. Tiền điều kiện 

Khách hàng phải đăng nhập vào hệ thống để có thể thanh toán. 

6. Hậu điều kiện 

Nếu use case thành công thì cơ sở dữ liệu sẽ lưu thông tin trạng thái thanh toán thành công. 

7. Điểm mở rộng 

Không có 

16 



<!-- Start of picture text -->
Thài gian gi gh: 02:07<br>Ch Ch Em Em 3<br>CHICHI<br>2D Phu Đ T18<br>Ehg<br>Galaxy CineO Vincom Đan Ph�ng - RAP 2<br>Sut: 18:00 - Th Năm, 29/10/2026<br>1x Nguoi Lon 70.000d<br>Ghé: E9<br>Tng cng 70.000 d<br>Quay lai Thanh Toán<br>Hu giao dich x<br>GalaxyCinema<br>Chn phim / Rp / Suát Chon ghé Chon thc än Thanh toán<br>Khuyn mãi<br>Mā khuyén mäi Áp Dung THÔNG TIN ĐÄT VÉ Ch Ch Em Em 3<br>2D Phų Đé  T18<br>Phim Ch Ch Em Em 3<br>Khuyn mãi ca ban  2D Phy D6 T18<br>Bn dang có 0 Stars<br>Rap Galaxy CineO Vincom Dan Phung<br>18:00 - Th Näm, 29/10/2026<br>Galaxy CineO Vincom Đan Phung - RAP 2<br>Ph�dng thc thanh toán RAP 2 Sut: 18:00 - Th Nãm, 29/10/2026<br>OnePay - Visa, Master, JCB../ATM / QR Ngân hàng / Nguoi Lon E9<br>1x Nguoi Lon 70.000 d<br>Vi ShopeePay - Giäm đén 20% ti da 50K Tóng 70.000 VND Ghé: E9<br>Tóng cng 70.000 d<br>Ti xác nhn các thông tin đt vé dă chính xác<br>Ti đng ý các Diu khon dch vų và Chinh<br>Zalopay - Nhp mã GIAMBK �u đãi bn mđi Cinemasách bo måt & Chia sé thông tin ca Galaxy Thanh Toán<br>Thanh Toán<br>Snipping Tool<br>Screenshot copied to clipbo<br><!-- End of picture text -->

17 



<!-- Start of picture text -->
https://onepay.vn/paygate/token/?id=INV--1QU7xNhSKmH6lKtnpbEJw&locale=vi ☆4<br>Problems - LeetCo... CSES PTPMHDV - Googl... TAI LIEU - Google... Tai li�u CNTT - Go... Practice Problems |.. AIO-Exam-Quiz-Bo.. AIO_Exercise_Book..<br>1900 633 927 (07h00 - 24h00)<br>support@onepay.vn<br>GalaxyCinema<br>Chon ph�r�ng thc thanh toán Thông tin đon hàng  04:54<br>Apple Pay Pay VISA3 Đon vi cháp nhn thanh toán<br>GALAXY CINEMA<br>Thè tín dng / Ghi nVISA Mā don hàng<br>1035_ONL_2513810<br>Google PayGPay Só tin thanh toán 70,000 VND<br>Samsung Pay SAMSUNG<br>Thè ATM / Tài khon ngàn hàng ATM<br>Thanh toán mã QR vói Úng dung di đng<br>× Hùy giao dich<br><!-- End of picture text -->

- _2.2.1.6 Mô tả chức năng mua bắp nước, combo_ 

1. Tên use case: Mua bắp nước 

2. Mô tả vắn tắt: Use case này cho phép khách hàng mua bắp nước sau khi chọn suất chiếu trên hệ thống. 

3. Luồng sự kiện 

   - 3.1. Luồng cơ bản 

      - 1) Use case này bắt đầu khi khách hàng số lượng combo, bắp nước trong danh sách từ màn hình chọn combo, bắp nước. Hệ thống ghi nhận lựa chọn của khách hàng, tính toán tổng tiền và hiển thị tên, số lượng, vị, giá bán của bắp nước đã chọn. Use case kết thúc. 

   - 3.2. Luồng rẽ nhánh 

      - 1) Tại bước 1 trong luồng cơ bản, nếu khách hàng kích vào nút chọn vị tại mỗi combo hoặc sản phẩm thì hệ thống hiển thị danh sách vị với mỗi sản phẩm. Khách hàng chọn 1 vị cho mỗi sản phẩm. Hệ thống tính toán tổng tiền và hiển thị lên màn hình. 

      - 2) Tại bước 1 chọn luồng cơ bản, nếu khách hàng kích nút “Tiếp tục”, hệ thống chuyển hướng đến use case Thanh toán và use case này kết thúc. 

      - 3) Tại bất kỳ thời điểm nào trong quá trình thực hiện nếu use case không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

4. Các yêu cầu đặc biệt 

18 

### 5. Tiền điều kiện 

Khách hàng phải đăng nhập vào hệ thống để có thực hiện use case này. 

### 6. Hậu điều kiện 

Không có. 

### 7. Điểm mở rộng 

### Không có 



<!-- Start of picture text -->
GalaxyCinema<br><!-- End of picture text -->



<!-- Start of picture text -->
Chon phim /Rap / Suát Chon ghé Chon thc ǎn Thanh toán Xác nhân<br>Chon Combo / Sán phám Thài gian gi ghé 06:19<br>Combo 4<br>"Thêm ban, thêm vuil Combo 4 mang đén 3 båp rang bd. 4 Pepsi mát lanh- tiét kim hdn 95,000 Ch Ch Em Em 3<br>Giá: 229.000 d CHICHI 2D Phu Đé T18<br>Chua chon combo - chua chon vi båp - chua chon đ ung Chon vi<br>Combo 1 Big<br>"Thǒa män cdn thèm" vđi 1 phán båp rang bo thdm ngon và 1 Pepsi mát lanh!<br>Galaxy CineO Vincom Đan Phung - RAP 2<br>Giá: 90.000<br>Suát: 18:00 - Th Näm. 29/10/2026<br>Chua chon combo - ch�a chon vi båp - chua chon đ ung Chon vi G433491x Nguoi Lon 70.000d<br>Combo 2 Big 1x Combo 1 Ovaltine 90.000 d<br>"Nhân đôi s sång khodi! Combo gm 1 báp rang bo ldn, 2 Pepsi cð ldn – tiét kim han 28,000!<br>Giá: 109.000 g Tóng cng 160.000 d<br>Ch�a chon combo - ch�a chon v bp - ch�a chon đ ung Chon vi Quay lai Tiép tc<br>Combo 1 Ovaltine<br>1 Báp ngot + 1 Ovaltine 22oz<br>Giá: 90.000 d<br><!-- End of picture text -->

19 

#### Chn Combo / Sån phám 



<!-- Start of picture text -->
Ch Ch Em Em 3<br>YUANSYUAE gói snack tu chon!<br>Giá: 110.000  2D Ph Đě - T18<br>Combo 1 Big Extra x1 · Ngot x1 · Mirinda Cam x1 · chua chon món snack<br>Thu gon<br>Bn đã chon vi, vui lòng chon đ các thành phn còn li đé tip tc.<br>Chon vi bp (1/1)<br>Galaxy CineO Vincom Đan Phung - RAP 2<br>Ngot Cheese 0 Sut: 18:00 - Th Năm, 29/10/2026<br>0d +12.000d<br>Caramel 0 Matcha 0 Ghé E91x Nguoi Lon 70.000 d<br>+12.000d +12.000 d<br>Rong Bién 1x Combo 1 Big Extra1x Nigot 110.000 d<br>+12.000 d 1x Mirinda Cam<br>1x Combo 2 Big Extra 129.000 d<br>Chon đ ung (1/1)<br>Tóng cng 309.000<br>Pepsi 0 Pepsi Không Calo 0<br>Dd od<br>dnz 0 Mirinda Cam 1 Quay lai Tiép tμc<br>0d od<br>Lipton Trà Chanh Aquafina 0<br>0d Od<br>Chn món snack (0/1) Vui lèng hon chon mán snack<br>Ovaltine Marshmallow 0 Snack nui giòn Rec Rec 0<br>0d Od<br>Bánh gao cun rong bin<br>Od<br><!-- End of picture text -->

### _2.2.1.7 Mô tả chức năng áp dụng mã giảm giá_ 



<!-- Start of picture text -->
Khuyn mãi Thdi gian giū ghé: 05:57<br>Mä khuyn mäi<br>Ch Ch Em Em 3<br>Ap Dung<br>2D Phy ĐDé  T18<br>Luu y: Có thé áp dyng nhiéu vouchers vào 1 Län thanh toán<br>Khuyěn mäi ca ban<br>Bąn dang có 0 Stars<br>Galaxy CineO Vincom Đan Phung - RAP 2<br>Phudng thc thanh toán<br>Suát: 18:00 - Th Näm, 29/10/2026<br>Ornaay OnePay - Visa, Master, JCB.../ ATM / QR Ngân hàng/ Apple Pay<br>1x Nguoi Lon 70.000<br>Vi ShopeePay - Giàm đén 20% ti đa 50K Gh 3E9<br>1x iCombo 1 Ovaltine 90.000<br>Virna    '    g     -    -    n<br>Tóng cng 160.000 g<br>Zalo Zalopay - Nhp mã GIAM8K �u đãi bn mđi<br>pay<br>HSBC/Payoo - ATM/VISA/MASTER/JCB/QRCODE - Uu dãi 30% khi thanh toán bång thė JCB Quay lai Thanh Toán<br>(*) Bäng vic click/cham vào THANH TOÁN bên phái, ban đā xác nhân hiéu rō các Quy Đinh Giao Dich Truc Tuyn ca Galaxy Cinema.<br><!-- End of picture text -->

### 1. Tên use case: Áp dụng mã giảm giá 

2. Mô tả vắn tắt: Use case này cho phép khách hàng áp dụng mã giảm giá sau khi chọn suất chiếu trên hệ thống. 

### 3. Luồng sự kiện 

20 

   - 3.1. Luồng cơ bản 

      - 1) Use case này bắt đầu khi khách hàng số lượng combo, bắp nước trong danh sách từ màn hình chọn combo, bắp nước. Hệ thống ghi nhận lựa chọn của khách hàng, tính toán tổng tiền và hiển thị tên, số lượng, vị, giá bán của bắp nước đã chọn. Use case kết thúc. 

   - 3.2. Luồng rẽ nhánh 

      - 1) Tại bước 1 trong luồng cơ bản, nếu khách hàng kích vào nút chọn vị tại mỗi combo hoặc sản phẩm thì hệ thống hiển thị danh sách vị với mỗi sản phẩm. Khách hàng chọn 1 vị cho mỗi sản phẩm. Hệ thống tính toán tổng tiền và hiển thị lên màn hình. 

      - 2) Tại bước 1 chọn luồng cơ bản, nếu khách hàng kích nút “Tiếp tục”, hệ thống chuyển hướng đến use case Thanh toán và use case này kết thúc. 

      - 3) Tại bất kỳ thời điểm nào trong quá trình thực hiện nếu use case không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị thông báo lỗi và use case kết thúc. 

4. Các yêu cầu đặc biệt 

5. Tiền điều kiện 

Khách hàng phải đăng nhập vào hệ thống để có thực hiện use case này. 

6. Hậu điều kiện 

Không có. 

7. Điểm mở rộng 

Không có 

21 

- _2.2.1.8 Mô tả chức năng hủy vé_ 

- _2.2.1.9 Mô tả chức năng xem lịch sử đặt vé_ 

- _2.2.1.10Mô tả chức năng đánh giá phim_ 

- _2.2.1.11Mô tả chức năng cập nhật thông tin cá nhân_ 

- **_2.2.2 Mô tả yêu cầu chức năng phía nhân viên_** 

- _2.2.2.1 Mô tả chức năng kiểm tra vé_ 

- _2.2.2.2 Mô tả chức năng in vé_ 

- _2.2.2.3 Mô tả chức năng hủy vé theo yêu cầu_ 

_2.2.2.4 Mô tả chức năng quản lý bình luận_ 

- Xem, xóa bình luận 

### **_2.2.3 Mô tả yêu cầu chức năng phía người quản trị_** 

_2.2.3.1 Mô tả chức năng quản lý người dùng_ 

# **I.Mô tả UC Xem danh sách khách hàng(Customer)** 

- 1.Tên 

UC: Xem danh sách khách hàng 

2.Mô tả vắn tắt 

Use case này cho phép admin xem danh sách khách hàng đã đăng kí tài khoản trong hệ thống. 

3.Luồng sự kiện 

- 3.1.Luồng chính 

Use case bắt đầu khi admin chọn chức năng xem danh dách khách hàng. 

3.1.1. Hệ thống truy xuất vào bảng users để lấy danh sách khách hàng và hiển thị danh sách khách hàng ra màn hình. Use case kết thúc. 

- 3.2.Luồng rẽ nhánh 

- -Tại bất kỳ thời điểm nào trong quá trình thực hiện use case nếu không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị một thông báo lỗi và use case kết thúc. 

4.Các yêu cầu đặc biệt 

22 

-Không có 5.Tiền điều kiện -Admin đã đăng nhập thành công vào hệ thống 6.Hậu điều kiện -Thông tin khách hàng được hiển thị chính xác, đúng với thông tin hệ thống đã lưu trữ 7.Điểm mở rộng -Không có **II.Mô tả UC xem thông tin chi tiết khách hàng** 1.Tên UC: Xem thông tin chi tiết khách hàng 2.Mô tả vắn tắt 

Use case này cho phép admin xem danh sách khách hàng và thông tin chi tiết về khách hàng đã đăng kí tài khoản trong hệ thống. 3.Luồng sự kiện 3.1.Luồng chính Use case bắt đầu khi admin chọn chức năng xem danh sách khách hàng. 

3.1.1. Hệ thống truy xuất vào bảng users để lấy danh sách khách hàng và hiển thị danh sách khách hàng ra màn hình. 3.1.2.Admin chọn một khách hàng cần xem chi tiết. Hệ thống lấy thông tin chi tiết về khách hàng bao gồm: mã khách hàng, họ tên, email,vai trò và hiển thị ra màn hình. Use case kết thúc. 

3.2.Luồng rẽ nhánh 

-Tại bất kỳ thời điểm nào trong quá trình thực hiện use case nếu không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị một thông báo lỗi và use case kết thúc. 

4.Các yêu cầu đặc biệt 

-Không có 

5.Tiền điều kiện -Admin đã đăng nhập thành công vào hệ thống 

6.Hậu điều kiện 

-Thông tin khách hàng được hiển thị đúng với thông tin hệ thống lưu trữ về khách hàng 7.Điểm mở rộng -Không có 

23 

# **III.Mô tả UC cập nhật khách hàng** 

1.Tên 

UC: Cập nhật khách hàng 2.Mô tả vắn tắt 

Use case này cho phép admin xem danh sách khách hàng, xem thông tin chi tiết và cập nhật thông tin của khách hàng trong hệ thống. 3.Luồng sự kiện 

3.1.Luồng chính 

Use case bắt đầu khi admin chọn chức năng cập nhật khách hàng. 3.1.1.Hệ thống truy xuất cơ sở dữ liệu, lấy danh sách khách hàng từ bảng users và hiển thị danh sách khách hàng lên màn hình. 3.1.2. 

Admin chọn một khách hàng cần cập nhật. Hệ thống lấy thông tin chi tiết của khách hàng, bao gồm: mã khách hàng, họ tên, email và vai trò, sau đó hiển thị lên màn hình. 

3.1.3. Admin chỉnh sửa các thông tin cần cập nhật của khách hàng và nhấn lưu 

3.1.4.Hệ thống kiểm tra tính hợp lệ của thông tin. Nếu thông tin hợp lệ, hệ thống cập nhật thông tin khách hàng vào bảng users trong cơ sở dữ liệu. 

3.1.5.Hệ thống hiển thị thông báo đã cập nhật. Use case kết thúc. 

3.2.Luồng rẽ nhánh 

-Tại bước 3.1.4 nếu thông tin nhập vào không hợp lệ, hệ thống hiển thị thông báo lỗi và quay trở lại bước 3.1.3. 

-Tại bước 3.1.3 nếu cập nhật thông tin khách hàng thất bại, hệ thống hiển thị thông báo cập nhật không thành công và use case kết thúc. 

- -Tại bất kỳ thời điểm nào trong quá trình thực hiện use case nếu không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị một thông báo lỗi và use case kết thúc. 

4.Các yêu cầu đặc biệt 

-Không có 

5.Tiền điều kiện -Admin đã đăng nhập thành công vào hệ thống 

- 6.Hậu điều kiện 

24 

-Nếu cập nhật thành công, thông tin khách hàng được lưu vào cơ sở dữ liệu và hiển thị chính xác trên màn hình. 

-Nếu cập nhật thất bại, thông tin khách hàng hiện tại không bị thay đổi. 7.Điểm mở rộng -Không có **IV.Mô tả UC xoá khách hàng** 1.Tên UC: Xoá khách hàng 2.Mô tả vắn tắt 

Use case này cho phép admin xem danh sách khách hàng, xem thông tin chi tiết và xoá thông tin của khách hàng trong hệ thống. 3.Luồng sự kiện 3.1.Luồng chính 

Use case bắt đầu khi admin chọn chức năng xoá khách hàng. 3.1.1. Hệ thống truy xuất cơ sở dữ liệu, lấy danh sách khách hàng từ bảng users và hiển thị danh sách khách hàng lên màn hình. 3.1.2. Admin chọn một khách hàng cần xoá. Hệ thống lấy thông tin chi tiết của khách hàng, bao gồm: mã khách hàng, họ tên, email và vai trò, sau đó hiển thị lên màn hình. 

3.1.3. Admin chọn chức năng xóa 3.1.4. Hệ thống hiển thị thông báo yêu cầu admin xác nhận việc xóa khách hàng. 

3.1.5.Admin chọn xoá.Hệ thống xoá người dùng và hiển thị danh sách khách hàng sau khi xoá khách hàng. Use case kết thúc. 

3.2.Luồng rẽ nhánh 

-Tại bước 3.1.5: Nếu admin chọn hủy xóa, hệ thống giữ nguyên thông tin người dùng và quay lại danh sách khách hàng. 

-Tại bước 3.1.6: Nếu xóa người dùng thất bại, hệ thống hiển thị thông báo xóa người dùng không thành công và use case kết thúc. 

-Tại bất kỳ thời điểm nào trong quá trình thực hiện use case nếu không kết nối được với cơ sở dữ liệu thì hệ thống sẽ hiển thị một thông báo lỗi và use case kết thúc. 

4.Các yêu cầu đặc biệt 

25 

-Không có 

5.Tiền điều kiện -Admin đã đăng nhập thành công vào hệ thống 

6.Hậu điều kiện 

- -Không có 

_2.2.3.2 Mô tả chức năng quản lý rạp chiếu_ 

**Luồng cơ bản:** 

1. Use case này bắt đầu khi quản trị viên kích vào nút “Quản lý rạp chiếu” trên menu quản trị. Hệ thống trích xuất dữ liệu danh sách rạp chiếu gồm: mã rạp, tên rạp, địa chỉ, thành phố, số điện thoại từ bảng CINEMAS trong cơ sở dữ liệu và hiển thị lên màn hình. 

2. Thêm rạp chiếu: 

   - a) Quản trị viên kích vào nút “Thêm rạp chiếu”. Hệ thống hiển thị biểu mẫu nhập thông tin gồm: tên rạp, địa chỉ, thành phố, và số điện thoại. b) Quản trị viên nhập đầy đủ thông tin rạp và kích vào nút “Lưu”. Hệ thống lưu thông tin rạp chiếu mới vào bảng CINEMAS cùng với thời gian khởi tạo, sau đó hiển thị danh sách các rạp chiếu đã cập nhật. 

3. Sửa thông tin rạp chiếu: 

   - a) Quản trị viên kích vào nút “Sửa” trên dòng rạp chiếu tương ứng. Hệ thống lấy thông tin chi tiết của rạp từ bảng CINEMAS và danh sách phòng chiếu thuộc rạp từ bảng ROOMS, sau đó hiển thị lên màn hình chỉnh sửa. 

   - b) Quản trị viên nhập thông tin mới: tên rạp, địa chỉ, thành phố, số điện thoại và kích vào nút “Cập nhật”. Hệ thống tiến hành cập nhật dữ liệu trong bảng CINEMAS, hiển thị thông báo thành công cùng danh sách rạp chiếu đã được cập nhật. 

4. Xóa rạp chiếu: a) Quản trị viên kích vào nút “Xóa” trên dòng rạp chiếu cần xóa. Hệ thống hiển thị hộp thoại yêu cầu xác nhận xóa. 

26 

b) Quản trị viên kích vào nút “Đồng ý”. Hệ thống kiểm tra các ràng buộc liên quan trong bảng ROOMS. Nếu không phát sinh lỗi ràng buộc, hệ thống tiến hành xóa rạp chiếu được chọn khỏi bảng CINEMAS và cập nhật lại danh sách rạp chiếu hiển thị trên màn hình. 

Use case kết thúc. 

- _2.2.3.3 Mô tả chức năng quản lý phòng chiếu_ 

- _2.2.3.4 Mô tả chức năng quản lý ghế_ 

- _2.2.3.5 Mô tả chức năng quản lý phim_ 

   - Xem, thêm, sửa, xóa 

## **Luồng cơ bản:** 

1. Use case này bắt đầu khi quản trị viên kích vào nút “Quản lý phim” trên menu quản trị. Hệ thống lấy thông tin chi tiết danh sách các phim gồm: mã phim, tiêu đề, thời lượng, ngày khởi chiếu, độ tuổi giới hạn, trạng thái, đạo diễn từ bảng MOVIES và các thể loại từ bảng GENRES, sau đó hiển thị danh sách phim lên màn hình. 

2. Thêm phim mới: 

   - a) Quản trị viên kích vào nút “Thêm phim”. Hệ thống hiển thị màn hình biểu mẫu nhập liệu bao gồm các trường: tiêu đề, mô tả, thời lượng, ngôn ngữ, ngày khởi chiếu, đường dẫn poster, đường dẫn trailer, giới hạn độ tuổi, trạng thái, đạo diễn, diễn viên và danh sách các thể loại phim. b) Quản trị viên điền đầy đủ thông tin, chọn thể loại phù hợp và kích nút “Lưu”. Hệ thống kiểm tra tính hợp lệ của dữ liệu, tạo bản ghi mới trong bảng MOVIES, đồng thời thêm các bản ghi liên kết vào bảng MOVIE_GENRES. Sau đó, hệ thống hiển thị thông báo thành công và cập nhật lại danh sách phim. 

3. Sửa thông tin phim: 

27 

a) Quản trị viên kích vào nút “Sửa” trên một dòng phim. Hệ thống lấy dữ liệu cũ của phim được chọn từ bảng MOVIES và danh sách thể loại tương ứng từ bảng MOVIE_GENRES, hiển thị lên màn hình chỉnh sửa. 

b) Quản trị viên chỉnh sửa các thông tin cần thay đổi và kích vào nút “Cập nhật”. Hệ thống cập nhật dữ liệu mới vào bảng MOVIES, làm mới danh sách thể loại liên kết trong bảng MOVIE_GENRES, sau đó hiển thị danh sách phim đã cập nhật. 

4. Xóa phim: 

   - a) Quản trị viên kích vào nút “Xóa” trên dòng phim tương ứng. Hệ thống hiển thị màn hình yêu cầu xác nhận xóa. 

b) Quản trị viên kích vào nút “Đồng ý”. Hệ thống kiểm tra ràng buộc dữ liệu liên quan trong bảng showtimes. Nếu không có vướng mắc, hệ thống xóa các bản ghi liên kết trong bảng MOVIE_GENRES và xóa phim khỏi bảng MOVIES, sau đó hiển thị danh sách các phim đã cập nhật. 

Use case kết thúc. 

- _2.2.3.6 Mô tả chức năng quản lý suất chiếu_ 

   - Xem, thêm, sửa, xóa 

- _2.2.3.7 Mô tả chức năng quản lý bắp nước, combo_ 

   - Xem, thêm, sửa, xóa 

- _2.2.3.8 Mô tả chức năng quản lý khuyến mãi_ 

   - Xem, thêm, sửa, xóa 

- _2.2.3.9 Mô tả chức năng xem báo cáo thống kê_ 

      - Thống kê lựa chọn của khách hàng 

      - Thống kê số vé 

      - Thống kê doanh thu 

      - Thống kê tỷ lệ xem từng phim 

28 

## **2.3 Đặc tả yêu cầu dữ liệu** 

### **_2.3.1 Xác thực và phân quyền_** 

   - Bảng accounts 

      - Enum roles: 

   - Bảng invalidated_tokens 

- **_2.3.2 Quản lý người dùng_** 

   - Bảng users 

      - Enum roles 

- **_2.3.3 Quản lý rạp, phim và lịch chiếu_** 

      - Bảng movies: address, image; 

      - Bảng genres, 

      - Bảng movie_genres 

      - Bảng cinemas, 

      - Bảng rooms 

      - Bảng seats 

   - Bảng showtimes: room_id, movie_id (Không có 1 phim chiếu 2 phòng 1 thời điểm) 

      - Bảng showtime_seats 

- **_2.3.4 Bắp nước, khuyến mãi và đánh giá_** 

      - Bảng reviews 

      - Bảng concessions 

   - Bảng combos 

      - Bảng combo_items 

   - Bảng promotions 

- **_2.3.5 Quản lý đặt vé_** 

   - Bảng bookings: showtime_id 

   - Bảng booking_details 

29 

- **_2.3.6 Quản lý thanh toán_** 

   - Bảng payments: id, booking_id, amount, method, status, idempotency_key, created_at 

- **2.4 Yêu cầu phi chức năng** 

- **2.5 Mô hình hóa chức năng** 

- **_2.5.1 Biểu đồ use case tổng quan_** 

- **_2.5.2 Biểu đồ use case phân rã phía khách hàng_** 

- **_2.5.3 Biểu đồ use case phân rã phía nhân viên_** 

- **_2.5.4 Biểu đồ use case phân rã phía người quản trị_** 

30 

**CHƯƠNG 3. THIẾT KẾ HỆ THỐNG** 

- **3.1 Thiết kế cơ sở dữ liệu** 

- **3.2 Thiết kế Backend** 

- **3.3 Thiết kế Frontend** 

31 

**CHƯƠNG 4. CÀI ĐẶT KIỂM THỬ DỰ ÁN** 

- **4.1 Phần cài đặt** 

- **4.2 Phần kiểm thử chức năng** 

- **4.3 Phần kiểm thử hiệu năng** 

32 

**KẾT LUẬN VÀ KIẾN NGHỊ** 

33 

**TÀI LIỆU THAM KHẢO** 

34 

