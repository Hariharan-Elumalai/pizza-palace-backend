const express = require('express');
const { placeOrder, getMyOrders, getAllOrders, updateOrderStatus, cancelOrder } = require('../controllers/orderController');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

router.post('/', verifyToken, placeOrder);                             // Auth
router.get('/my', verifyToken, getMyOrders);                           // Auth
router.get('/', verifyToken, isAdmin, getAllOrders);                    // Admin
router.put('/:id/status', verifyToken, isAdmin, updateOrderStatus);    // Admin
router.delete('/:id', verifyToken, cancelOrder);                       // Auth

module.exports = router;
