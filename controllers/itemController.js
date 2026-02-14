// controllers/itemController.js
const { getDb } = require('../config/database');

const getItems = async (req, res) => {
    const db = getDb();
    const userId = req.headers['x-user-id'];
    if (!userId) return res.status(401).json({ error: 'Chưa login' });

    const items = await db.all('SELECT * FROM items WHERE user_id = ? ORDER BY id DESC', [userId]);
    res.json(items);
};

const addItem = async (req, res) => {
    const db = getDb();
    const userId = req.headers['x-user-id'];
    const { name, category, weight, is_shopping, assigned_to } = req.body;

    await db.run(
        'INSERT INTO items (user_id, name, category, weight, is_shopping, assigned_to) VALUES (?,?,?,?,?,?)',
        [userId, name, category, weight, is_shopping, assigned_to]
    );
    res.json({ success: true });
};

const toggleItem = async (req, res) => {
    const db = getDb();
    const userId = req.headers['x-user-id'];
    const itemId = req.params.id;

    const item = await db.get('SELECT packed FROM items WHERE id=? AND user_id=?', [itemId, userId]);
    if (item) {
        const newStatus = item.packed ? 0 : 1;
        await db.run('UPDATE items SET packed = ? WHERE id = ?', [newStatus, itemId]);
        res.json({ success: true, packed: newStatus });
    } else {
        res.status(404).json({ error: 'Not found' });
    }
};

const deleteItem = async (req, res) => {
    const db = getDb();
    const userId = req.headers['x-user-id'];
    await db.run('DELETE FROM items WHERE id = ? AND user_id = ?', [req.params.id, userId]);
    res.json({ success: true });
};

module.exports = { getItems, addItem, toggleItem, deleteItem };