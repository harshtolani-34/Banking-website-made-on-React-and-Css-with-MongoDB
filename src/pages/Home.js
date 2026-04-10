// pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page">
      <div className="home-hero">
        <h1>Welcome to BankApp 💳</h1>
        <p>A simple and secure way to manage your money.</p>
        <div className="actions-home">
          <Link to="/register"><button className="btn btn-primary" style={{width:'auto'}}>Get Started</button></Link>
          <Link to="/login"><button className="btn" style={{background:'#e2e8f0',width:'auto'}}>Login</button></Link>
        </div>
      </div>

      <div style={{display:'flex', gap:'1.5rem', flexWrap:'wrap', justifyContent:'center'}}>
        {[
          { icon: '🔒', title: 'Secure', desc: 'Passwords hashed with bcrypt. JWT protected routes.' },
          { icon: '💰', title: 'Deposit & Withdraw', desc: 'Easily manage your funds anytime.' },
          { icon: '📋', title: 'History', desc: 'Full transaction history at a glance.' }
        ].map(f => (
          <div className="card" key={f.title} style={{flex:'1', minWidth:'200px', textAlign:'center'}}>
            <div style={{fontSize:'2rem', marginBottom:'0.5rem'}}>{f.icon}</div>
            <h3 style={{marginBottom:'0.5rem'}}>{f.title}</h3>
            <p style={{color:'#718096', fontSize:'0.9rem'}}>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
