/**
 * Stagiaire Routes - Express Router
 * This file defines all the API endpoints for Stagiaire (intern) CRUD operations.
 * 
 * Endpoints:
 * - GET    /api/stagiaires     - Get all interns
 * - GET    /api/stagiaires/:id - Get single intern by ID
 * - POST   /api/stagiaires     - Create new intern
 * - PUT    /api/stagiaires/:id - Update existing intern
 * - DELETE /api/stagiaires/:id - Delete intern
 */

const express = require('express');
const router = express.Router();
const Stagiaire = require('../models/Stagiaire');

/**
 * GET /api/stagiaires
 * Get all interns from the database
 * Returns: Array of all Stagiaire objects
 */
router.get('/', async (req, res) => {
  try {
    // Fetch all interns, sort by creation date (newest first)
    const stagiaires = await Stagiaire.find().sort({ createdAt: -1 });
    res.json(stagiaires);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * GET /api/stagiaires/:id
 * Get a single intern by ID
 * Returns: Single Stagiaire object
 */
router.get('/:id', async (req, res) => {
  try {
    // Find intern by ID
    const stagiaire = await Stagiaire.findById(req.params.id);
    
    // If not found, return 404
    if (!stagiaire) {
      return res.status(404).json({ message: 'Stagiaire non trouvé' });
    }
    
    res.json(stagiaire);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * POST /api/stagiaires
 * Create a new intern
 * Body: Stagiaire object with required fields
 * Returns: The created Stagiaire object
 */
router.post('/', async (req, res) => {
  try {
    // Extract data from request body
    const {
      nom,
      prenom,
      email,
      genre,
      nationalite,
      customNationalite,
      mobile,
      numeroPiece,
      institut,
      departement,
      customDepartement,
      statut,
      dateStart,
      dateEnd,
      numberDays,
      numberMonths,
      password
    } = req.body;

    // Set username to email for messaging
    const username = email;

    // Create new Stagiaire instance
    const newStagiaire = new Stagiaire({
      nom,
      prenom,
      email,
      genre,
      nationalite,
      customNationalite,
      mobile,
      numeroPiece,
      institut,
      departement,
      customDepartement,
      statut,
      dateStart,
      dateEnd,
      numberDays,
      numberMonths,
      password,
      username
    });

    // Save to database
    const savedStagiaire = await newStagiaire.save();
    
    // Return the created intern
    res.status(201).json(savedStagiaire);
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    // Handle duplicate email error
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Cet email existe déjà' });
    }
    res.status(500).json({ message: error.message });
  }
});

/**
 * PUT /api/stagiaires/:id
 * Update an existing intern
 * Body: Stagiaire object with updated fields
 * Returns: The updated Stagiaire object
 */
router.put('/:id', async (req, res) => {
  try {
    // Extract data from request body
    const {
      nom,
      prenom,
      email,
      genre,
      nationalite,
      customNationalite,
      mobile,
      numeroPiece,
      institut,
      departement,
      customDepartement,
      statut,
      dateStart,
      dateEnd,
      numberDays,
      numberMonths,
      password
    } = req.body;

    // Update the intern in database
    const updatedStagiaire = await Stagiaire.findByIdAndUpdate(
      req.params.id,
      {
        nom,
        prenom,
        email,
        genre,
        nationalite,
        customNationalite,
        mobile,
        numeroPiece,
        institut,
        departement,
        customDepartement,
        statut,
        dateStart,
        dateEnd,
        numberDays,
        numberMonths,
        password,
        username: email  // Update username to match new email
      },
      { 
        new: true,        // Return the updated document
        runValidators: true  // Run validation on update
      }
    );

    // If not found, return 404
    if (!updatedStagiaire) {
      return res.status(404).json({ message: 'Stagiaire non trouvé' });
    }

    res.json(updatedStagiaire);
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    // Handle duplicate email error
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Cet email existe déjà' });
    }
    res.status(500).json({ message: error.message });
  }
});

/**
 * DELETE /api/stagiaires/:id
 * Delete an intern by ID
 * Returns: Success message
 */
router.delete('/:id', async (req, res) => {
  try {
    // Find and delete the intern
    const deletedStagiaire = await Stagiaire.findByIdAndDelete(req.params.id);

    // If not found, return 404
    if (!deletedStagiaire) {
      return res.status(404).json({ message: 'Stagiaire non trouvé' });
    }

    res.json({ message: 'Stagiaire supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
