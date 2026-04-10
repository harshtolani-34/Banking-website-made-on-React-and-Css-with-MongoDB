// routes/banking.js - Deposit, Withdraw, Transaction History
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// ─── MIDDLEWARE: Verify JWT Token ────────────────────────────
// This runs before any protected route to check if user is logged in
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: 'No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;   // Attach userId to the request
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// ─── DEPOSIT ─────────────────────────────────────────────────
// POST /api/deposit
router.post('/deposit', verifyToken, async (req, res) => {
  try {
    const { amount } = req.body;
    if (amount <= 0) return res.status(400).json({ message: 'Amount must be positive' });

    // Add amount to user balance
    const user = await User.findByIdAndUpdate(
      req.userId,
      { $inc: { balance: amount } },   // $inc adds to the existing balance
      { new: true }                      // Return the updated document
    );

    // Save the transaction record
    await new Transaction({ userId: req.userId, type: 'deposit', amount }).save();

    res.json({ message: 'Deposit successful', balance: user.balance });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ─── WITHDRAW ────────────────────────────────────────────────
// POST /api/withdraw
router.post('/withdraw', verifyToken, async (req, res) => {
  try {
    const { amount } = req.body;
    if (amount <= 0) return res.status(400).json({ message: 'Amount must be positive' });

    // Check if user has enough balance
    const user = await User.findById(req.userId);
    if (user.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Deduct amount from balance
    user.balance -= amount;
    await user.save();

    // Save the transaction record
    await new Transaction({ userId: req.userId, type: 'withdraw', amount }).save();

    res.json({ message: 'Withdrawal successful', balance: user.balance });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ─── TRANSACTIONS ────────────────────────────────────────────
// GET /api/transactions
router.get('/transactions', verifyToken, async (req, res) => {
  try {
    // Get all transactions for this user, newest first
    const transactions = await Transaction.find({ userId: req.userId })
      .sort({ date: -1 });

    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ─── GET BALANCE ─────────────────────────────────────────────
// GET /api/balance
router.get('/balance', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('name balance');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
