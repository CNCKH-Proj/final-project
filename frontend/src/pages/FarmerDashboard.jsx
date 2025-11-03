import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FarmerDashboard.css';

const FarmerDashboard = () => {
  const navigate = useNavigate();

  // Sample data
  const farmerStats = {
    totalListings: 12,
    activeContracts: 5,
    cropShares: 3,
    totalEarnings: '₹2,45,000'
  };

  const handleSellCrops = () => {
    navigate('/farmer/produce');
  };

  const handleContractFarming = () => {
    // You can add navigation for other actions later
    console.log('Contract farming clicked');
  };

  const handleCropShares = () => {
    // You can add navigation for other actions later
    console.log('Crop shares clicked');
  };

  return (
    <div className="farmer-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-info">
            <h1>Welcome, Rajesh Kumar</h1>
            <p className="welcome-text">Manage your agricultural produce and earnings</p>
          </div>
          <div className="header-actions">
            <div className="user-profile">
              <div className="user-avatar">RK</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="stats-overview">
        <div className="stat-item">
          <div className="stat-icon">
            <span>🌾</span>
          </div>
          <div className="stat-details">
            <h3>{farmerStats.totalListings}</h3>
            <p>Active Listings</p>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-icon">
            <span>📝</span>
          </div>
          <div className="stat-details">
            <h3>{farmerStats.activeContracts}</h3>
            <p>Contracts</p>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-icon">
            <span>📈</span>
          </div>
          <div className="stat-details">
            <h3>{farmerStats.cropShares}</h3>
            <p>Crop Shares</p>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-icon">
            <span>💰</span>
          </div>
          <div className="stat-details">
            <h3>{farmerStats.totalEarnings}</h3>
            <p>Total Earnings</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2 className="section-title">Quick Actions</h2>
        <div className="action-buttons">
          <button 
            className="action-btn primary"
            onClick={handleSellCrops}
          >
            <span className="btn-icon">⚡</span>
            <span className="btn-text">
              <strong>Sell Crops</strong>
              <small>List produce for bidding</small>
            </span>
          </button>

          <button 
            className="action-btn secondary"
            onClick={handleContractFarming}
          >
            <span className="btn-icon">📄</span>
            <span className="btn-text">
              <strong>Contract Farming</strong>
              <small>Pre-harvest agreements</small>
            </span>
          </button>

          <button 
            className="action-btn secondary"
            onClick={handleCropShares}
          >
            <span className="btn-icon">🌱</span>
            <span className="btn-text">
              <strong>Crop Shares</strong>
              <small>Sell future harvest shares</small>
            </span>
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">🏪</div>
          <h3>Digital Mandi</h3>
          <p>Access transparent marketplace with competitive pricing and MSP guarantee</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🛡️</div>
          <h3>Secure Contracts</h3>
          <p>Blockchain-based smart contracts for guaranteed payments and terms</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Crop Analytics</h3>
          <p>Real-time market insights and price trends for better decisions</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>Logistics Support</h3>
          <p>Integrated transportation and storage solutions for your produce</p>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;