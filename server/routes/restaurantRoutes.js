const express = require('express');
const router = express.Router();
const {
    getRestaurants,
    createRestaurant,
    getAllRestaurantsAdmin,
    updateRestaurantStatus
} = require('../controllers/restaurantController');
const { protect } = require('../middleware/authMiddleware');

// Public — get all approved restaurants (optional ?city= filter)
router.get('/', getRestaurants);

// Public — create a restaurant (called during admin registration)
router.post('/', createRestaurant);

// Admin — get all restaurants (including pending/rejected)
router.get('/all', protect, getAllRestaurantsAdmin);

// Admin — update restaurant status (approve / reject)
router.put('/:id/status', protect, updateRestaurantStatus);

module.exports = router;
