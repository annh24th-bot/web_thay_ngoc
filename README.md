# 🐻 Bear Cần Giuộc - Food & Beverage Application (HTML/CSS/JS Standard)

Chào mừng bạn đến với phiên bản **HTML, CSS, và JavaScript truyền thống** cực kỳ tinh gọn của **Bear Cần Giuộc**! 

Để hỗ trợ bạn học tập tốt nhất, toàn bộ ứng dụng đã được gộp lại chỉ trong **3 tệp tin chính** ở thư mục gốc:
1. 📄 **`index.html`** (Giao diện cấu trúc trang web)
2. 🎨 **`style.css`** (Định dạng kiểu dáng, hiệu ứng và hoạt họa mượt mà)
3. ⚡ **`script.js`** (Tất cả logic xử lý, quản lý giỏ hàng, đặt hàng, trợ lý AI và trang Admin quản trị)

Bạn **không cần** cài đặt Node.js hay biên dịch phức tạp gì nữa. Bây giờ bạn hoàn toàn có thể click chuột phải vào tệp `index.html` và chọn **Open with Live Server** trong VS Code, ứng dụng sẽ chạy ngay lập tức mà **KHÔNG bị trắng trang**!

---

## ✨ Các Tính Năng Nổi Bật

1. **Thực đơn phong phú (Product Catalog)**: Bộ lọc phân loại thông minh (Cà phê, Trà hoa quả, Trà sữa, Nước ép), cùng thanh tìm kiếm thời gian thực.
2. **Giỏ hàng tiện lợi (Shopping Cart)**: Hỗ trợ cộng/trừ số lượng, xóa món, tự động tính tổng tiền và tự động miễn phí giao hàng cho hóa đơn trên 150.000 VNĐ.
3. **Mã ưu đãi BISTRO10**: Nhập mã giảm giá để nhận ngay ưu đãi giảm 10% tổng hóa đơn thanh toán trực tuyến.
4. **Liên kết Đặt hàng nhanh qua CukCuk**: Nút đặt nhanh chuyển thẳng sang trang đặt hàng của quán.
5. **Góc khách hàng đánh giá (Reviews)**: Khách hàng có thể bình luận và chấm điểm chất lượng bằng hệ thống sao trực quan. Đánh giá được lưu trữ và hiển thị trực tiếp.
6. **Mẫu lời nhắn liên hệ (Contact Form)**: Tiếp nhận phản hồi, góp ý từ khách hàng gửi về quán.
7. **Trợ lý ảo AI trực tuyến**: Tư vấn bán chạy, nguồn gốc nguyên liệu hữu cơ, ưu đãi của quán bằng ngôn ngữ tự nhiên (chạy qua Gemini API của Google).
8. **Hệ thống Quản trị Admin Dashboard**:
   - Đăng nhập bảo mật với tài khoản mặc định: 
     - **Tên đăng nhập**: `admin`
     - **Mật khẩu**: `123456`
   - **Quản lý Đơn hàng**: Xem chi tiết thông tin thanh toán, địa chỉ, SĐT, danh sách món đặt và cập nhật trạng thái đơn (Chờ xử lý, Đang nấu, Đã giao, Đã hủy).
   - **Quản lý Thực đơn**: Thêm mới món ăn/thức uống, cập nhật giá, chỉnh sửa mô tả, áp dụng ảnh mẫu hoặc đình chỉ trạng thái phục vụ.
   - **Duyệt tin nhắn**: Xem phản hồi, góp ý từ khách hàng gửi về.
9. **Duyệt không lỗi Sandbox**: Toàn bộ cửa sổ bật lên đều sử dụng các Hộp thoại tùy chỉnh (Custom Dialog) và Hệ thống thông báo nổi (Custom Toast Notifications) thay cho hàm `alert()` truyền thống để mang lại trải nghiệm tối ưu nhất.

---

## 🛠️ Hướng Dẫn Chạy Trên VS Code (Bằng Live Server)

Bạn có thể chạy dự án này trên máy tính cá nhân chỉ với 2 bước cực kỳ đơn giản:

### Bước 1: Mở dự án trong VS Code
1. Giải nén thư mục dự án bạn tải về từ Google AI Studio.
2. Mở phần mềm **Visual Studio Code (VS Code)**.
3. Vào `File` -> `Open Folder...` và chọn thư mục vừa giải nén.

### Bước 2: Bật Live Server
1. Cài đặt tiện ích mở rộng **Live Server** của VS Code (nhấn phím `Ctrl + Shift + X`, tìm "Live Server" và bấm *Install*).
2. Click chuột phải trực tiếp vào tệp tin **`index.html`** ở thanh bên trái của VS Code.
3. Chọn **`Open with Live Server`** (hoặc nhấn tổ hợp phím `Alt + L` sau đó bấm `Alt + O`).
4. Trình duyệt sẽ tự động mở ra địa chỉ `http://127.0.0.1:5500/index.html` và hiển thị website hoàn mỹ 100%!

---

## 🚀 Trợ Lý Trực Tuyến AI Hoạt Động Như Thế Nào?

Khi bạn chạy trực tiếp bằng **Live Server** trong VS Code, Trợ lý ảo AI sẽ tự động hoạt động ở chế độ **Ngoại tuyến (Offline Mode) thông minh**. Nó vẫn có thể trả lời trôi chảy các câu hỏi về:
- Các món bán chạy của quán (Best Seller).
- Cam kết về nguyên liệu sạch organic VietGAP.
- Các chương trình khuyến mãi và phí ship.

Khi được đưa lên máy chủ hỗ trợ Node.js (như trong môi trường Google AI Studio này), trợ lý sẽ tự động kết nối với API Gemini trực tuyến để trả lời mọi cuộc hội thoại một cách tự nhiên và thông thái nhất!

---

## 📂 Tổ Chức Tệp Tin Của Dự Án

Thư mục dự án đã được rút gọn tối đa để bạn dễ dàng tìm hiểu và học tập:

```text
├── index.html             # Cấu trúc HTML & Giao diện chính của Bear Cần Giuộc
├── style.css              # Tệp định dạng màu sắc, bố cục và hiệu ứng hoạt họa
├── script.js              # Tệp xử lý toàn bộ logic tương tác (được viết bằng JS thuần)
└── server.ts              # Máy chủ phụ để duy trì API AI trực tuyến trên AI Studio
```

Chúc bạn học tập thật tốt và xây dựng được nhiều trang web tuyệt vời cùng **Bear Cần Giuộc**! 🐻🍹
