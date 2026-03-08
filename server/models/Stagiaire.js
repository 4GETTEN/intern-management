/**
 * Stagiaire (Intern) Mongoose Model
 * This defines the schema for storing intern/trainee data in MongoDB.
 * 
 * Fields match the frontend form:
 * - nom: Last name
 * - prenom: First name  
 * - email: Email address (also used as username for messaging)
 * - genre: Gender (Masculin/Féminin)
 * - nationalite: Nationality
 * - customNationalite: Custom nationality (if "Autre" is selected)
 * - mobile: Phone number (8 digits)
 * - numeroPiece: ID card number (8 digits)
 * - institut: Institute/School name
 * - departement: Department
 * - customDepartement: Custom department (if "Autre" is selected)
 * - statut: Status (En cours/Terminé)
 * - dateStart: Internship start date
 * - dateEnd: Internship end date
 * - numberDays: Calculated duration in days
 * - numberMonths: Calculated duration in months
 * - password: User password
 * - username: Username (set to email for messaging)
 */

const mongoose = require('mongoose');

// Define the Stagiaire schema
const StagiaireSchema = new mongoose.Schema({
  // Personal Information
  nom: {
    type: String,
    required: [true, 'Le nom est requis'],
    trim: true
  },
  prenom: {
    type: String,
    required: [true, 'Le prénom est requis'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'L\'email est requis'],
    unique: true,  // Each intern must have a unique email
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Veuillez entrer un email valide']
  },
  
  // Gender
  genre: {
    type: String,
    required: [true, 'Le genre est requis'],
    enum: ['Masculin', 'Féminin']
  },
  
  // Nationality
  nationalite: {
    type: String,
    required: [true, 'La nationalite est requise']
  },
  customNationalite: {
    type: String,
    default: ''
  },
  
  // Contact
  mobile: {
    type: String,
    required: [true, 'Le mobile est requis'],
    match: [/^[0-9]{8}$/, 'Le mobile doit contenir 8 chiffres']
  },
  numeroPiece: {
    type: String,
    required: [true, 'Le numéro de pièce est requis'],
    match: [/^[0-9]{8}$/, 'Le numéro de pièce doit contenir 8 chiffres']
  },
  
  // Education/Institute
  institut: {
    type: String,
    required: [true, 'L\'institut est requis']
  },
  
  // Department
  departement: {
    type: String,
    required: [true, 'Le département est requis']
  },
  customDepartement: {
    type: String,
    default: ''
  },
  
  // Status
  statut: {
    type: String,
    required: [true, 'Le statut est requis'],
    enum: ['En cours', 'Terminé']
  },
  
  // Dates
  dateStart: {
    type: String,  // Using String to match frontend format (YYYY-MM-DD)
    required: [true, 'La date de début est requise']
  },
  dateEnd: {
    type: String,  // Using String to match frontend format (YYYY-MM-DD)
    required: [true, 'La date de fin est requise']
  },
  
  // Calculated durations
  numberDays: {
    type: String,
    default: ''
  },
  numberMonths: {
    type: String,
    default: ''
  },
  
  // Authentication
  password: {
    type: String,
    required: [true, 'Le mot de passe est requis'],
    default: '12345'  // Default password
  },
  
  // Username for messaging (set to email)
  username: {
    type: String,
    default: function() {
      return this.email;
    }
  }
}, {
  // Add timestamps for createdAt and updatedAt
  timestamps: true
});

// Create and export the Stagiaire model
const Stagiaire = mongoose.model('Stagiaire', StagiaireSchema);

module.exports = Stagiaire;
