require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db'); // 👈 Import the connection

const app = express();
const orderRoutes = require('./routes/orderRoutes');
// Connect to Database
connectDB(); // 👈 Call it here
app.use(express.json());

// Routes
app.use('/api/orders', orderRoutes);
// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get('/', (req, res) => {
    res.send('PrintEase Backend is Running & Connected to DB! 🚀');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});