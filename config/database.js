// config/database.js
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let dbInstance = null;

// Hàm kết nối và khởi tạo bảng
async function connectDB() {
    if (dbInstance) return dbInstance;

    try {
        dbInstance = await open({
            filename: 'database.sqlite',
            driver: sqlite3.Database
        });

        console.log('✅ Connected to SQLite.');

        // Tạo bảng Users
        await dbInstance.exec(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE,
                password TEXT,
                fullname TEXT
            )
        `);

        // Tạo bảng Items
        await dbInstance.exec(`
            CREATE TABLE IF NOT EXISTS items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                name TEXT,
                category TEXT,
                weight REAL,
                is_shopping INTEGER DEFAULT 0,
                assigned_to TEXT,
                packed INTEGER DEFAULT 0,
                FOREIGN KEY(user_id) REFERENCES users(id)
            )
        `);
        
        return dbInstance;
    } catch (error) {
        console.error('❌ DB Error:', error);
    }
}

// Hàm lấy instance DB để dùng ở các file khác
function getDb() {
    return dbInstance;
}

module.exports = { connectDB, getDb };