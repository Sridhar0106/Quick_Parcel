const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    available: {
        type: Boolean,
        default: true
    },
    restaurantId: {
        type: String,
        required: true
    },
    category: {
        type: String,
        default: 'Meals & Biryani'
    },
    veg: {
        type: Boolean,
        default: true
    },
    popular: {
        type: Boolean,
        default: false
    },
    spice: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

const Food = mongoose.model('Food', foodSchema);
module.exports = Food;
