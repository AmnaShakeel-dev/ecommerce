const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },
        name: String,
        image: String,
        price: { type: Number, required: true },
        quantity: {
            type: Number,
            required: true,
            min: [1, 'Quantity should be at least 1']
        }
    }],
    shippingAddress: {
        street: { type: String, required: true },
        city: { type: String, required: true },
        province: { type: String, required: true },
        postalCode: { type: String, required: true },
        country: { type: String, default: 'Pakistan' }
    },
    paymentMethod: {
        type: String,
        enum: ['cod', 'jazzcash', 'easypaisa', 'card'],
        default: 'cod'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed'],
        default: 'pending'
    },
    itemsPrice: { type: Number, required: true },
    shippingPrice: { type: Number, default: 200 },
    totalPrice: { type: Number, required: true },
    status: {
        type: String,
        enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'pending'
    },
    deliveredAt: { type: Date },
}, {
    timestamps: true
});

module.exports = mongoose.model('Order', OrderSchema);