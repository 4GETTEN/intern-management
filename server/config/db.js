/**
 * MongoDB Database Connection Configuration
 * This file handles the connection to your MongoDB database using Mongoose.
 * 
 * How to use:
 * 1. Make sure you have MongoDB installed locally or use MongoDB Atlas (cloud)
 * 2. Create a .env file in the server folder with your MongoDB URI
 * 3. Import and call this function in your server.js
 * 
 * Example .env file:
 * MONGODB_URI=mongodb://localhost:27017/stagiaires_db
 * PORT=5000
 */

const mongoose = require('mongoose');

/**
 * Connects to MongoDB database
 * Uses the MONGODB_URI from environment variables or defaults to local MongoDB
 */
const connectDB = async () => {
  try {
    // Get MongoDB URI from environment variables or use default local URL
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/stagiaires_db';
    
    // Connect to MongoDB with Mongoose
    const conn = await mongoose.connect(mongoURI);
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Log error and exit process if connection fails
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
