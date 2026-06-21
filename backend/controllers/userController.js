const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { sanitizeUser } = require('./authController');

// PUT /api/users/me
// Profile read/write: name, phone, avatar. Email/password are
// deliberately excluded here — password has its own verified flow,
// and email changes would need re-verification in a fuller system.
const updateProfile = async (req, res, next) => {
  try {
    const { username, phone, avatarUrl } = req.body;

    if (username && username !== req.user.username) {
      const taken = await User.findOne({ username });
      if (taken) {
        throw new ApiError(400, 'That username is already taken');
      }
      req.user.username = username;
    }

    if (phone !== undefined) req.user.phone = phone;
    if (avatarUrl !== undefined) req.user.avatarUrl = avatarUrl;

    await req.user.save();

    res.status(200).json({
      success: true,
      data: { user: sanitizeUser(req.user) },
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/me/password
// Security adjustment: requires the old password before allowing
// a new one — never let a logged-in session alone authorize this.
const updatePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select('+password');

    const isMatch = await user.comparePassword(oldPassword);
    if (!isMatch) {
      throw new ApiError(401, 'Current password is incorrect');
    }

    user.password = newPassword; // pre-save hook re-hashes automatically
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password updated successfully',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { updateProfile, updatePassword };
