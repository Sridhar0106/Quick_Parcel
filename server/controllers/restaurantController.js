const Restaurant = require('../models/Restaurant');

// @desc    Get all approved restaurants
// @route   GET /api/restaurants
// @access  Public
const getRestaurants = async (req, res) => {
    try {
        const { city } = req.query;
        const filter = { status: 'approved' };
        if (city) {
            filter.city = { $regex: new RegExp(`^${city}$`, 'i') };
        }

        const restaurants = await Restaurant.find(filter)
            .select('-fssaiCertNo -userId -__v')
            .sort({ createdAt: -1 });

        // Normalize to match the static RESTAURANTS shape expected by the frontend
        const normalized = restaurants.map(r => ({
            id: r._id.toString(),
            name: r.name,
            cuisine: r.cuisine,
            rating: r.rating,
            deliveryTime: r.deliveryTime,
            image: r.image,
            tags: r.tags,
            city: r.city,
            area: r.area,
            // Full address details
            doorNo: r.doorNo || '',
            street: r.street || '',
            pincode: r.pincode || '',
            landmark: r.landmark || '',
            lat: r.lat,
            lng: r.lng,
            openTime: r.openTime,
            closeTime: r.closeTime,
            minOrder: r.minOrder,
            priceForTwo: r.priceForTwo,
            createdAt: r.createdAt
        }));

        res.json(normalized);
    } catch (error) {
        console.error('getRestaurants error:', error);
        res.status(500).json({ message: 'Failed to fetch restaurants' });
    }
};

// @desc    Create a restaurant (called internally from auth registration)
// @route   POST /api/restaurants
// @access  Public (internal)
const createRestaurant = async (req, res) => {
    try {
        const {
            name, ownerName, email, phone,
            city, area, lat, lng,
            cuisine, tags, fssaiCertNo, userId
        } = req.body;

        if (!name || !ownerName || !email || !phone || !city || !fssaiCertNo) {
            return res.status(400).json({ message: 'Missing required restaurant fields' });
        }

        const restaurant = await Restaurant.create({
            name, ownerName, email, phone,
            city, area: area || 'Main Road',
            lat: lat || 0, lng: lng || 0,
            cuisine: cuisine || 'South Indian',
            tags: tags || ['Local', 'Meals'],
            fssaiCertNo, userId: userId || null
        });

        res.status(201).json(restaurant);
    } catch (error) {
        console.error('createRestaurant error:', error);
        res.status(500).json({ message: 'Failed to create restaurant' });
    }
};

// @desc    Get all restaurants including pending (admin only in future)
// @route   GET /api/restaurants/all
// @access  Private/Admin
const getAllRestaurantsAdmin = async (req, res) => {
    try {
        const restaurants = await Restaurant.find({}).sort({ createdAt: -1 });
        res.json(restaurants);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch restaurants' });
    }
};

// @desc    Update restaurant status
// @route   PUT /api/restaurants/:id/status
// @access  Private/Admin
const updateRestaurantStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!['pending', 'approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status value' });
        }
        const restaurant = await Restaurant.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
        res.json(restaurant);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update status' });
    }
};

module.exports = {
    getRestaurants,
    createRestaurant,
    getAllRestaurantsAdmin,
    updateRestaurantStatus
};
