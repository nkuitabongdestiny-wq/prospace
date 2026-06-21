const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { signToken } = require('../utils/token');

// Strips fields we never want to send back to the client.
const sanitizeUser = (userDoc) => ({
  id: userDoc._id,
  username: userDoc.username,
  email: userDoc.email,
  phone: userDoc.phone,
  avatarUrl: userDoc.avatarUrl,
  createdAt: userDoc.createdAt,
});

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) {
      throw new ApiError(400, 'A user with that email or username already exists');
    }

    const user = await User.create({ username, email, password });
    const token = signToken(user._id);

    res.status(201).json({
      success: true,
      data: { user: sanitizeUser(user), token },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // select('+password') because the schema hides it by default
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const token = signToken(user._id);

    res.status(200).json({
      success: true,
      data: { user: sanitizeUser(user), token },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/me
const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: { user: sanitizeUser(req.user) },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe, sanitizeUser };
