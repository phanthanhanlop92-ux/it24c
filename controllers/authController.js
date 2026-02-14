// controllers/authController.js
const { getDb } = require('../config/database');

// Dữ liệu mẫu
const SEED_ITEMS = [
    { name: 'Vali TravelLink 24 inch', category: 'Vali', weight: 3.5, is_shopping: 0, assigned_to: 'Bố' },
    { name: 'Túi đựng mỹ phẩm', category: 'Phụ kiện', weight: 0.3, is_shopping: 1, assigned_to: 'Mẹ' },
    { name: 'Gối hơi kê cổ', category: 'Phụ kiện', weight: 0.1, is_shopping: 0, assigned_to: 'Tôi' },
    { name: 'Hộ chiếu', category: 'Ví', weight: 0.1, is_shopping: 0, assigned_to: 'Bố' },
];

const register = async (req, res) => {
    try {
        const db = getDb();
        const { username, password, fullname } = req.body;
        
        const existingUser = await db.get('SELECT * FROM users WHERE username = ?', [username]);
        if (existingUser) return res.status(400).json({ success: false, message: 'User tồn tại!' });

        const result = await db.run(
            'INSERT INTO users (username, password, fullname) VALUES (?, ?, ?)',
            [username, password, fullname]
        );

        // Nạp dữ liệu mẫu
        const newUserId = result.lastID;
        for (const item of SEED_ITEMS) {
            await db.run(
                'INSERT INTO items (user_id, name, category, weight, is_shopping, assigned_to) VALUES (?, ?, ?, ?, ?, ?)',
                [newUserId, item.name, item.category, item.weight, item.is_shopping, item.assigned_to]
            );
        }

        res.json({ success: true, message: 'Đăng ký thành công!' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const db = getDb();
        const { username, password } = req.body;
        const user = await db.get('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);

        if (user) {
            res.json({ success: true, user: { id: user.id, fullname: user.fullname, username: user.username } });
        } else {
            res.status(401).json({ success: false, message: 'Sai thông tin' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = { register, login };