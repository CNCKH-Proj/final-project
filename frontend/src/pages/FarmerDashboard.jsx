import React, { useState } from 'react';
import './FarmerDashboard.css';

const FarmerDashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');

  // Sample data
  const farmerStats = {
    totalListings: 12,
    activeContracts: 5,
    cropShares: 3,
    totalEarnings: '₹2,45,000'
  };

  const openActionModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
  };

  const getModalTitle = () => {
    const titles = {
      bidding: 'List Crop for Bidding',
      contract: 'Create Farming Contract', 
      shares: 'List Crop Shares'
    };
    return titles[modalType] || 'Action';
  };

  const getActionDescription = () => {
    const descriptions = {
      bidding: 'List your produce for competitive bidding to get the best market price.',
      contract: 'Enter into pre-harvest contracts with guaranteed buyers and pricing.',
      shares: 'Sell shares of your future harvest to get upfront capital investment.'
    };
    return descriptions[modalType] || '';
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
            onClick={() => openActionModal('bidding')}
          >
            <span className="btn-icon">⚡</span>
            <span className="btn-text">
              <strong>Sell Crops</strong>
              <small>List produce for bidding</small>
            </span>
          </button>

          <button 
            className="action-btn secondary"
            onClick={() => openActionModal('contract')}
          >
            <span className="btn-icon">📄</span>
            <span className="btn-text">
              <strong>Contract Farming</strong>
              <small>Pre-harvest agreements</small>
            </span>
          </button>

          <button 
            className="action-btn secondary"
            onClick={() => openActionModal('shares')}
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

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-header">
              <h2>{getModalTitle()}</h2>
              <p className="modal-description">{getActionDescription()}</p>
            </div>
            <div className="modal-body">
              <p>This feature will be implemented in the next phase.</p>
              <div className="modal-actions">
                <button className="btn-cancel" onClick={closeModal}>
                  Close
                </button>
                <button className="btn-confirm">
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerDashboard;