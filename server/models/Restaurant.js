const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
    // Basic info
    name: {
        type: String,
        required: true,
        trim: true
    },
    ownerName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },

    // Full address
    doorNo: {
        type: String,
        default: ''
    },
    street: {
        type: String,
        default: ''
    },
    area: {
        type: String,
        required: true,
        default: 'Main Road'
    },
    pincode: {
        type: String,
        default: ''
    },
    landmark: {
        type: String,
        default: ''
    },
    city: {
        type: String,
        required: true
    },
    lat: {
        type: Number,
        default: 0
    },
    lng: {
        type: Number,
        default: 0
    },

    // Food details
    cuisine: {
        type: String,
        default: 'South Indian'
    },
    tags: {
        type: [String],
        default: ['Local', 'Meals']
    },

    // Regulatory
    fssaiCertNo: {
        type: String,
        required: true
    },

    // Operational
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'approved'
    },
    rating: {
        type: Number,
        default: 4.0,
        min: 0,
        max: 5
    },
    deliveryTime: {
        type: String,
        default: '30-45 min'
    },
    minOrder: {
        type: Number,
        default: 100
    },
    priceForTwo: {
        type: Number,
        default: 300
    },
    openTime: {
        type: String,
        default: '08:00'
    },
    closeTime: {
        type: String,
        default: '22:00'
    },
    image: {
        type: String,
        default: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
    },

    // Link to user who registered
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    }
}, { timestamps: true });

const Restaurant = mongoose.model('Restaurant', restaurantSchema);
module.exports = Restaurant;
