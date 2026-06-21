const express = require('express');
const { updateProfile, updatePassword } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const {
  updateProfileRules,
  updatePasswordRules,
  handleValidation,
} = require('../middleware/validators');

const router = express.Router();

router.put('/me', protect, updateProfileRules, handleValidation, updateProfile);
router.put('/me/password', protect, updatePasswordRules, handleValidation, updatePassword);

module.exports = router;
