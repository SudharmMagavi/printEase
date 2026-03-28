const Order = require('../models/Order');

// Create a new order
exports.createOrder = async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        const savedOrder = await newOrder.save();

        res.status(201).json({
            success: true,
            message: "Order placed successfully! 🖨️",
            order: savedOrder
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to create order",
            error: error.message
        });
    }
};

// Get all orders (for the Shop Dashboard later)
exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
