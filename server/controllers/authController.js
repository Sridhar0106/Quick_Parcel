const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const {
        name, email, phone, password, role,
        // Restaurant-specific fields
        restaurantName, fssaiCertNo,
        city, area, lat, lng, cuisine, tags,
        // Full address
        doorNo, street, pincode, landmark,
        // Shop image (URL or base64 data URL)
        shopImage
    } = req.body;

    if (!name || !email || !phone || !password) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    // Validate admin-specific required fields
    if (role === 'admin') {
        if (!restaurantName) {
            return res.status(400).json({ message: 'Restaurant name is required for admin registration' });
        }
        if (!fssaiCertNo) {
            return res.status(400).json({ message: 'FSSAI certificate number is required' });
        }
        if (!city) {
            return res.status(400).json({ message: 'City is required for restaurant registration' });
        }
    }

    let restaurantId = null;

    // If registering as admin/restaurant, create a Restaurant document first
    if (role === 'admin' && restaurantName) {
        try {
            const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80';
            const restaurant = await Restaurant.create({
                name: restaurantName,
                ownerName: name,
                email,
                phone,
                city,
                area: area || 'Main Road',
                lat: lat || 0,
                lng: lng || 0,
                // Full address
                doorNo: doorNo || '',
                street: street || '',
                pincode: pincode || '',
                landmark: landmark || '',
                cuisine: cuisine || 'South Indian',
                tags: tags ? (Array.isArray(tags) ? tags : [tags]) : ['Local', 'Meals'],
                fssaiCertNo,
                image: shopImage || DEFAULT_IMAGE,
                status: 'approved'
            });
            restaurantId = restaurant._id.toString();
        } catch (err) {
            console.error('Failed to create restaurant record:', err);
            return res.status(500).json({ message: 'Failed to create restaurant entry. Please try again.' });
        }
    }

    const user = await User.create({
        name,
        email,
        phone,
        password,
        role: role || 'user',
        restaurantId
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            restaurantId: user.restaurantId,
            token: generateToken(user._id)
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            restaurantId: user.restaurantId,
            token: generateToken(user._id)
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    res.status(200).json(req.user);
};

module.exports = {
    registerUser,
    loginUser,
    getMe
};
