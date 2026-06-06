const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is mandatory'],
        trim: true,
        minlength: [3, 'Name atleast consist of 3 characters'],
        maxlength: [100, 'Name characters should not exceed 100']
    },
    description: {
        type: String,
        required: [true, 'Description is mandatory'],
        minlength: [10, 'Description atleast consist of 10 characters'],
        maxlength: [1000, 'Description characters should not exceed 1000']
    },
    price: {
        type: Number,
        required: [true, 'Price is mandatory'],
        min: [0, 'Price should not be negative'],
        max: [1000000, 'Price should not exceed 1 million']
    },
    discountPrice: {
        type: Number,
        default: 0,
        min: [0, 'Discount price should not be negative']
    },
    category: {
        type: String,
        required: [true, 'Category is mandatory'],
        enum: ['electronics', 'clothing', 'food', 'books', 'other']
    },
    image: {
        type: String,
        default: 'default-product.jpg'
    },
    images: [{
        type: String
    }],
    stock: {
        type: Number,
        required: true,
        min: [0, 'Stock should not be negative'],
        default: 0
    },
    ratings: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    numReviews: {
        type: Number,
        default: 0
    },
    reviews: [{
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        name: String,
        rating: { type: Number, min: 1, max: 5 },
        comment: String,
        createdAt: { type: Date, default: Date.now }
    }],
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true  // createdAt aur updatedAt automatic
});

module.exports = mongoose.model('Product', ProductSchema);