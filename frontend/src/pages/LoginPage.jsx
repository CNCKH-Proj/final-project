import React, { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom'


const Login = () => {
  const [formData, setFormData] = useState({
    username: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login data:', formData);
    // You would typically send this data to your backend
  };

  const handleWalletConnect = () => {
    // Handle wallet connection logic here
    console.log('Connect Wallet clicked');
    // Add your wallet connection logic (MetaMask, WalletConnect, etc.)
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Digital Mandi</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your username"
              required
            />
          </div>
          <div className="wallet-section">
          <button 
            type="button" 
            className="wallet-button"
            onClick={handleWalletConnect}
          >
            Connect Wallet
          </button>
        </div>
          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>

        

        <div className="login-footer">
          <p className="footer-text">
            Don't have an account? <a href="/signup" className="footer-link">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;