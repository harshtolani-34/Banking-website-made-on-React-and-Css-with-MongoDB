// models/Transaction.js - MongoDB schema for transactions
const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true     // Links transaction to a specific user
  },
  type: {
    type: String,
    enum: ['deposit', 'withdraw'],   // Only these two types allowed
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Transaction', transactionSchema);
