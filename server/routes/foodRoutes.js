const express = require('express');
const router = express.Router();
const {
    getFoodItems,
    getFoodById,
    createFoodItem,
    updateFoodItem,
    deleteFoodItem
} = require('../controllers/foodController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getFoodItems).post(protect, admin, createFoodItem);
router
    .route('/:id')
    .get(getFoodById)
    .put(protect, admin, updateFoodItem)
    .delete(protect, admin, deleteFoodItem);

module.exports = router;
