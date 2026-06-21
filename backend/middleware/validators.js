const { body, validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');
const { PROPERTY_TYPES } = require('../models/Property');

// Runs after any validator chain below; converts validation failures
// into a 400 with a readable, combined message.
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors
      .array()
      .map((e) => e.msg)
      .join('. ');
    return next(new ApiError(400, message));
  }
  next();
};

const registerRules = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters'),
  body('email').trim().isEmail().withMessage('A valid email is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
];

const loginRules = [
  body('email').trim().isEmail().withMessage('A valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const updateProfileRules = [
  body('username')
    .optional()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters'),
  body('phone').optional().trim().isLength({ max: 20 }).withMessage('Phone number is too long'),
  body('avatarUrl').optional().trim().isURL().withMessage('Avatar must be a valid URL'),
];

const updatePasswordRules = [
  body('oldPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters long'),
];

const propertyRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 2000 }),
  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('country').trim().notEmpty().withMessage('Country is required'),
  body('propertyType')
    .notEmpty()
    .withMessage('Property type is required')
    .isIn(PROPERTY_TYPES)
    .withMessage(`Property type must be one of: ${PROPERTY_TYPES.join(', ')}`),
  body('imageUrls')
    .optional()
    .isArray()
    .withMessage('imageUrls must be an array of URL strings'),
];

module.exports = {
  handleValidation,
  registerRules,
  loginRules,
  updateProfileRules,
  updatePasswordRules,
  propertyRules,
};
