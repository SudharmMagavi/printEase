const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    // Link to a User (We'll handle Auth later, for now just a name/phone)
    userName: { type: String, required: true },
    userPhone: { type: String, required: true },

    // The Document details from your Mobile App
    document: {
        name: { type: String, required: true },
        uri: { type: String, required: true }, // Local path for now
        pageCount: { type: Number, required: true },
        format: { type: String, default: 'pdf' }
    },

    // The Print Options selected in the UI
    options: {
        paperSize: { type: String, default: 'A4' },
        colorMode: { type: String, default: 'bw' },
        printSide: { type: String, default: 'single' },
        copies: { type: Number, default: 1 }
    },

    // The Price calculated in the Frontend
    pricing: {
        printCost: { type: Number, required: true },
        platformFee: { type: Number, required: true },
        totalAmount: { type: Number, required: true }
    },

    // Status tracking for the Shop Owner
    status: {
        type: String,
        enum: ['pending', 'accepted', 'printing', 'ready', 'completed'],
        default: 'pending'
    },

    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);