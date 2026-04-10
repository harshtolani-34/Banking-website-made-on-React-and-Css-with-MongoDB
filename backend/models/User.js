// models/User.js - MongoDB schema for users
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,      // No duplicate emails
    lowercase: true
  },
  password: {
    type: String,
    required: true     // Will be stored as bcrypt hash
  },
  balance: {
    type: Number,
    default: 0         // New users start with $0
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
