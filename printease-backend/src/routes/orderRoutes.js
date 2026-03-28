const express = require('express');
const router = express.Router();
const { createOrder, getOrders } = require('../controllers/orderController');

// Define the endpoints
router.post('/', createOrder); // POST /api/orders
router.get('/', getOrders);    // GET /api/orders

module.exports = router;