const Property = require('../models/Property');
const ApiError = require('../utils/ApiError');

// GET /api/properties
// Public feed — no auth required. Supports filtering by city and
// a price range via query params: ?city=Douala&minPrice=50000&maxPrice=200000
const getProperties = async (req, res, next) => {
  try {
    const { city, minPrice, maxPrice, propertyType } = req.query;
    const filter = {};

    if (city) {
      filter.city = { $regex: city, $options: 'i' }; // case-insensitive partial match
    }

    if (propertyType) {
      filter.propertyType = propertyType;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const properties = await Property.find(filter)
      .populate('owner', 'username avatarUrl')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      data: { properties },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/properties/mine
// Private feed — authenticated only, scoped strictly to req.userId.
const getMyProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({ owner: req.userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      data: { properties },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/properties/:id
const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'owner',
      'username avatarUrl'
    );

    if (!property) {
      throw new ApiError(404, 'Property not found');
    }

    res.status(200).json({
      success: true,
      data: { property },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/properties
const createProperty = async (req, res, next) => {
  try {
    const { title, description, price, city, country, propertyType, imageUrls } = req.body;

    const property = await Property.create({
      title,
      description,
      price,
      city,
      country,
      propertyType,
      imageUrls: imageUrls || [],
      owner: req.userId,
    });

    res.status(201).json({
      success: true,
      data: { property },
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/properties/:id
// Update is strictly ownership-gated server-side — the client's
// belief about who owns a listing is never trusted.
const updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      throw new ApiError(404, 'Property not found');
    }

    if (property.owner.toString() !== req.userId) {
      throw new ApiError(403, 'You are not authorized to modify this listing');
    }

    const editableFields = [
      'title',
      'description',
      'price',
      'city',
      'country',
      'propertyType',
      'imageUrls',
    ];
    editableFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        property[field] = req.body[field];
      }
    });

    await property.save();

    res.status(200).json({
      success: true,
      data: { property },
    });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/properties/:id
const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      throw new ApiError(404, 'Property not found');
    }

    if (property.owner.toString() !== req.userId) {
      throw new ApiError(403, 'You are not authorized to delete this listing');
    }

    await property.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Property deleted successfully',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
};
