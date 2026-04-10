// pages/Dashboard.js - Main banking page
import React, { useState, useEffect, useCallback } from 'react';
import API from '../api/axios';

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [balance, setBalance]           = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [depositAmt, setDepositAmt]     = useState('');
  const [withdrawAmt, setWithdrawAmt]   = useState('');
  const [message, setMessage]           = useState({ text: '', type: '' });

  // Show a temp message
  const notify = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  // Fetch balance and transactions from backend
  const fetchData = useCallback(async () => {
    try {
      const [balRes, txRes] = await Promise.all([
        API.get('/balance'),
        API.get('/transactions')
      ]);
      setBalance(balRes.data.balance);
      setTransactions(txRes.data);
    } catch (err) {
      notify('Failed to load data', 'error');
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Handle Deposit
  const handleDeposit = async () => {
    if (!depositAmt || depositAmt <= 0) return notify('Enter a valid amount', 'error');
    try {
      const res = await API.post('/deposit', { amount: Number(depositAmt) });
      setBalance(res.data.balance);
      setDepositAmt('');
      fetchData();
      notify(`✅ Deposited $${depositAmt} successfully`);
    } catch (err) {
      notify(err.response?.data?.message || 'Deposit failed', 'error');
    }
  };

  // Handle Withdraw
  const handleWithdraw = async () => {
    if (!withdrawAmt || withdrawAmt <= 0) return notify('Enter a valid amount', 'error');
    try {
      const res = await API.post('/withdraw', { amount: Number(withdrawAmt) });
      setBalance(res.data.balance);
      setWithdrawAmt('');
      fetchData();
      notify(`✅ Withdrew $${withdrawAmt} successfully`);
    } catch (err) {
      notify(err.response?.data?.message || 'Withdraw failed', 'error');
    }
  };

  return (
    <div className="page">
      <h2 style={{ marginBottom: '1.5rem' }}>Welcome back, {user.name || 'User'} 👋</h2>

      {/* Alert Message */}
      {message.text && (
        <div className={`alert ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      {/* Balance Card */}
      <div className="balance-card">
        <h2>Current Balance</h2>
        <div className="amount">${balance.toFixed(2)}</div>
      </div>

      {/* Deposit & Withdraw */}
      <div className="actions">
        {/* Deposit Box */}
        <div className="action-box">
          <h3>💵 Deposit Money</h3>
          <div className="form-group">
            <input
              type="number"
              placeholder="Enter amount"
              value={depositAmt}
              onChange={(e) => setDepositAmt(e.target.value)}
              min="1"
            />
          </div>
          <button className="btn btn-green" onClick={handleDeposit} style={{width:'100%'}}>
            Deposit
          </button>
        </div>

        {/* Withdraw Box */}
        <div className="action-box">
          <h3>🏧 Withdraw Money</h3>
          <div className="form-group">
            <input
              type="number"
              placeholder="Enter amount"
              value={withdrawAmt}
              onChange={(e) => setWithdrawAmt(e.target.value)}
              min="1"
            />
          </div>
          <button className="btn btn-red" onClick={handleWithdraw} style={{width:'100%'}}>
            Withdraw
          </button>
        </div>
      </div>

      {/* Transaction History */}
      <div className="tx-list">
        <h3>📋 Transaction History</h3>
        {transactions.length === 0 ? (
          <p style={{ color: '#718096', marginTop: '1rem' }}>No transactions yet.</p>
        ) : (
          transactions.map((tx) => (
            <div className="tx-item" key={tx._id}>
              <div>
                <div className={`tx-type ${tx.type === 'deposit' ? 'tx-deposit' : 'tx-withdraw'}`}>
                  {tx.type === 'deposit' ? '⬆ Deposit' : '⬇ Withdraw'}
                </div>
                <div className="tx-date">
                  {new Date(tx.date).toLocaleString()}
                </div>
              </div>
              <div className={`tx-amount ${tx.type === 'deposit' ? 'tx-deposit' : 'tx-withdraw'}`}>
                {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toFixed(2)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
