let mongoose = require('mongoose');

require('dotenv').config(); // Load environment variables from .env file
let connectDB=async()=> {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}

module.exports = connectDB;