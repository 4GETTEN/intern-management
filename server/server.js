/**
 * Main Express Server File
 * This is the entry point for the backend API server.
 * 
 * Features:
 * - Express.js for the web framework
 * - CORS enabled for frontend-backend communication
 * - MongoDB connection using Mongoose
 * - Routes for Stagiaire CRUD operations
 * 
 * How to run:
 * 1. Install dependencies: npm install
 * 2. Make sure MongoDB is running
 * 3. Start server: node server.js
 */

require('dotenv').config();  // Load environment variables from .env file
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes
const stagiaireRoutes = require('./routes/stagiaireRoutes');

// Initialize Express app
const app = express();

// Middleware
// ============================================

// CORS - Allows the frontend (running on Vite) to communicate with this backend
// By default, allows all origins. In production, you might want to restrict this.
app.use(cors({
  origin: '*',  // In production, replace with: ['http://localhost:5173', 'https://yourdomain.com']
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body Parser - Parse incoming JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
// ============================================

// Mount Stagiaire routes at /api/stagiaires
app.use('/api/stagiaires', stagiaireRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running!',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Stagiaires API',
    endpoints: {
      getAll: 'GET /api/stagiaires',
      getOne: 'GET /api/stagiaires/:id',
      create: 'POST /api/stagiaires',
      update: 'PUT /api/stagiaires/:id',
      delete: 'DELETE /api/stagiaires/:id'
    }
  });
});

// Error handling middleware
// ============================================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Connect to MongoDB and start server
// ============================================
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    
    // Start the Express server
    app.listen(PORT, () => {
      console.log(`\n🚀 Server running on http://localhost:${PORT}`);
      console.log(`📡 API available at http://localhost:${PORT}/api/stagiaires`);
      console.log(`❤️  Health check at http://localhost:${PORT}/api/health\n`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();
