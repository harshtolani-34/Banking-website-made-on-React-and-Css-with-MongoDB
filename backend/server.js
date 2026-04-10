// server.js - Main entry point for the backend
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());                        // Allow frontend to talk to backend
app.use(express.json());               // Parse JSON request bodies

// Import Routes
const authRoutes = require('./routes/auth');
const bankingRoutes = require('./routes/banking');

// Use Routes
app.use('/api', authRoutes);           // /api/register, /api/login
app.use('/api', bankingRoutes);        // /api/deposit, /api/withdraw, /api/transactions

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Error:', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
