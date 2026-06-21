const mongoose = require('mongoose');

// Establishes a single MongoDB connection for the whole app.
// Keeping this isolated means controllers/services never talk to
// the raw driver directly — they go through Mongoose models instead.
const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/propspace';
    await mongoose.connect(uri);
    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
