// routes/itemRoutes.js
const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

router.get('/', itemController.getItems);
router.post('/', itemController.addItem);
router.patch('/:id', itemController.toggleItem);
router.delete('/:id', itemController.deleteItem);

module.exports = router;