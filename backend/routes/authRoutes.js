const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { registerRules, loginRules, handleValidation } = require('../middleware/validators');

const router = express.Router();

// Routes layer only wires path -> middleware -> controller.
// No business logic lives here.
router.post('/register', registerRules, handleValidation, register);
router.post('/login', loginRules, handleValidation, login);
router.get('/me', protect, getMe);

module.exports = router;
