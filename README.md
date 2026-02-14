# Msquare TravelMate - Đồ Án Node.js

Ứng dụng quản lý hành lý du lịch, hỗ trợ tính năng đăng ký, đăng nhập và checklist đồ đạc.
Sử dụng kiến trúc MVC (Model-View-Controller).

## 🛠 Công nghệ sử dụng
- **Backend:** Node.js, Express.js
- **Database:** SQLite (Không cần cài đặt, tự động tạo file)
- **Frontend:** HTML5, CSS3, JavaScript (Fetch API)

## 📂 Cấu trúc dự án
.
├── config/             # Cấu hình kết nối Database
├── controllers/        # Xử lý logic nghiệp vụ (Auth, Items)
├── routes/             # Định tuyến API
├── index.html          # Giao diện người dùng
└── server.js           # File khởi chạy server

## 🚀 Hướng dẫn cài đặt & Chạy
1. Cài đặt thư viện:
   npm install

2. Chạy Server:
   node server.js

3. Truy cập Web:
   Mở trình duyệt vào: http://localhost:3000

## 👤 Tài khoản Demo
Bạn có thể đăng ký tài khoản mới, hệ thống sẽ tự động nạp dữ liệu mẫu.