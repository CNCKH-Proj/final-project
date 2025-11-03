import React, { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Call login endpoint
      const result = await authService.login(
        formData.email,
        formData.password
      );

      if (result.user) {
        console.log('Login successful:', result);
        
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(result.user));
        
        // Redirect based on user type
        if (result.user.userType === 'farmer') {
          navigate('/farmer/dashboard');
        } else if (result.user.userType === 'trader') {
          navigate('/trader/dashboard');
        } else {
          navigate('/farmer/dashboard'); // fallback
        }
      } else {
        throw new Error(result.error || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError(error.message || 'Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleWalletConnect = () => {
    console.log('Connect Wallet clicked');
    // Add your wallet connection logic here
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Digital Mandi</h2>
        
        {/* Error Message */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your email"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>

          <div className="wallet-section">
            <button 
              type="button" 
              className="wallet-button"
              onClick={handleWalletConnect}
              disabled={loading}
            >
              Connect Wallet
            </button>
          </div>
          
          <button 
            type="submit" 
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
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