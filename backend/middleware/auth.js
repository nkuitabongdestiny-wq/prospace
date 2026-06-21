const { verifyToken } = require('../utils/token');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');

// Protects routes by requiring a valid, non-expired Bearer token.
// On success, attaches the authenticated user's id (and doc) to req.
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';

    if (!authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'No authorization token provided');
    }

    const token = authHeader.split(' ')[1];

    let decoded;
    try {
      decoded = verifyToken(token);
    } catch (err) {
      // Covers both malformed and expired tokens distinctly enough
      // for the client, while still returning a clean 401.
      throw new ApiError(401, 'Invalid or expired token');
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      throw new ApiError(401, 'User belonging to this token no longer exists');
    }

    req.user = user; // full doc, used by controllers for profile updates
    req.userId = user._id.toString(); // convenience for ownership checks
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { protect };
