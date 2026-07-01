const Food = require('../models/Food');

// @desc    Get all food items (supports optional ?restaurantId= filter)
// @route   GET /api/food
// @access  Public
const getFoodItems = async (req, res) => {
    try {
        const { restaurantId } = req.query;
        const filter = {};
        if (restaurantId) {
            filter.restaurantId = restaurantId;
        }
        const food = await Food.find(filter).sort({ createdAt: -1 });
        res.json(food);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch food items' });
    }
};

// @desc    Get single food item
// @route   GET /api/food/:id
// @access  Public
const getFoodById = async (req, res) => {
    const food = await Food.findById(req.params.id);

    if (food) {
        res.json(food);
    } else {
        res.status(404).json({ message: 'Food not found' });
    }
};

// @desc    Create a food item
// @route   POST /api/food
// @access  Private/Admin
const createFoodItem = async (req, res) => {
    try {
        const { name, description, price, image, available, category, veg, popular, spice } = req.body;

        // Auto-extract restaurantId from the logged-in admin user's restaurant profile
        const restaurantId = req.body.restaurantId || (req.user && req.user.restaurantId);

        if (!restaurantId) {
            return res.status(400).json({ message: 'No associated restaurant found for this admin.' });
        }

        const food = new Food({
            name,
            description,
            price,
            image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
            available: available !== undefined ? available : true,
            restaurantId,
            category: category || 'Meals & Biryani',
            veg: veg !== undefined ? veg : true,
            popular: popular !== undefined ? popular : false,
            spice: spice || 0
        });

        const createdFood = await food.save();
        res.status(201).json(createdFood);
    } catch (error) {
        console.error('createFoodItem error:', error);
        res.status(500).json({ message: 'Failed to create food item' });
    }
};

// @desc    Update a food item
// @route   PUT /api/food/:id
// @access  Private/Admin
const updateFoodItem = async (req, res) => {
    try {
        const { name, description, price, image, available, category, veg, popular, spice } = req.body;

        const food = await Food.findById(req.params.id);

        if (food) {
            food.name = name || food.name;
            food.description = description || food.description;
            food.price = price !== undefined ? price : food.price;
            food.image = image || food.image;
            food.available = available !== undefined ? available : food.available;
            food.category = category || food.category;
            food.veg = veg !== undefined ? veg : food.veg;
            food.popular = popular !== undefined ? popular : food.popular;
            food.spice = spice !== undefined ? spice : food.spice;

            const updatedFood = await food.save();
            res.json(updatedFood);
        } else {
            res.status(404).json({ message: 'Food not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Failed to update food item' });
    }
};

// @desc    Delete a food item
// @route   DELETE /api/food/:id
// @access  Private/Admin
const deleteFoodItem = async (req, res) => {
    const food = await Food.findById(req.params.id);

    if (food) {
        await food.deleteOne();
        res.json({ message: 'Food removed' });
    } else {
        res.status(404).json({ message: 'Food not found' });
    }
};

module.exports = {
    getFoodItems,
    getFoodById,
    createFoodItem,
    updateFoodItem,
    deleteFoodItem
};
