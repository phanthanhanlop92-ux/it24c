/**
 * SERVER.JS - TRAVELMATE (MODULAR VERSION)
 * Cấu trúc: MVC Pattern (Config - Route - Controller)
 */

const express = require('express');
const path = require('path');
const { connectDB } = require('./config/database'); // Import Database

const authRoutes = require('./routes/authRoutes'); // Import Route Auth
const itemRoutes = require('./routes/itemRoutes'); // Import Route Items

const app = express();
const port = 3000;

// 1. Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '.'))); // Phục vụ file tĩnh (index.html)

// 2. Kết nối Database
connectDB().then(() => {
    console.log('🚀 Database ready!');
});

// 3. Định nghĩa Routes
app.use('/api', authRoutes);       // Các API bắt đầu bằng /api/login, /api/register
app.use('/api/items', itemRoutes); // Các API bắt đầu bằng /api/items

// 4. Route trang chủ
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 5. Chạy Server
app.listen(port, () => {
    console.log(`==========================================`);
    console.log(`🚀 Server đang chạy tại: http://localhost:${port}`);
    console.log(`📂 Cấu trúc: Modular (Routes + Controllers)`);
    console.log(`==========================================`);
});