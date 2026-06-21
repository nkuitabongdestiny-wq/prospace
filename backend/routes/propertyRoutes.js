const express = require('express');
const {
  getProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} = require('../controllers/propertyController');
const { protect } = require('../middleware/auth');
const { propertyRules, handleValidation } = require('../middleware/validators');

const router = express.Router();

// IMPORTANT: '/mine' must be declared before '/:id', otherwise
// Express matches it as an :id param and the route never resolves.
router.get('/mine', protect, getMyProperties);

router.get('/', getProperties); // public feed, no auth required
router.get('/:id', getPropertyById); // public single-property view

router.post('/', protect, propertyRules, handleValidation, createProperty);
router.put('/:id', protect, propertyRules, handleValidation, updateProperty);
router.delete('/:id', protect, deleteProperty);

module.exports = router;
