import React, { useState } from 'react';
import './FarmerDashboard.css';

const FarmerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');

  // Sample data
  const stats = {
    totalListings: 12,
    activeContracts: 5,
    cropShares: 3,
    totalEarnings: '₹2,45,000'
  };

  const recentActivities = [
    { id: 1, type: 'bid', crop: 'Rice', quantity: '50 quintals', status: 'Active', date: '2 hours ago' },
    { id: 2, type: 'contract', crop: 'Wheat', quantity: '100 quintals', status: 'Completed', date: '1 day ago' },
    { id: 3, type: 'share', crop: 'Sugarcane', quantity: '2 acres', status: 'Active', date: '3 days ago' }
  ];

  const openModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
  };

  return (
    <div className="farmer-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>Farmer Dashboard</h1>
            <p className="welcome-text">Welcome back, Rajesh Kumar</p>
          </div>
          <div className="header-actions">
            <button className="btn-notification">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M15 6.66667C15 5.34058 14.4732 4.06881 13.5355 3.13113C12.5979 2.19345 11.3261 1.66667 10 1.66667C8.67392 1.66667 7.40215 2.19345 6.46447 3.13113C5.52678 4.06881 5 5.34058 5 6.66667C5 12.5 2.5 14.1667 2.5 14.1667H17.5C17.5 14.1667 15 12.5 15 6.66667Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M11.4417 17.5C11.2952 17.7526 11.0849 17.9622 10.8319 18.1079C10.5789 18.2537 10.292 18.3304 10 18.3304C9.70802 18.3304 9.42112 18.2537 9.16813 18.1079C8.91514 17.9622 8.70484 17.7526 8.55833 17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="notification-badge">3</span>
            </button>
            <div className="user-profile">
              <div className="user-avatar">RK</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon listings">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 11L12 14L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-info">
            <p className="stat-label">Total Listings</p>
            <h3 className="stat-value">{stats.totalListings}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon contracts">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-info">
            <p className="stat-label">Active Contracts</p>
            <h3 className="stat-value">{stats.activeContracts}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon shares">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M21 16V8C20.9996 7.64927 20.9071 7.30481 20.7315 7.00116C20.556 6.69752 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69752 3.26846 7.00116C3.09294 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.9979 12 21.9979C12.3511 21.9979 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3.27 6.96L12 12.01L20.73 6.96" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 22.08V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-info">
            <p className="stat-label">Crop Shares</p>
            <h3 className="stat-value">{stats.cropShares}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon earnings">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 1V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-info">
            <p className="stat-label">Total Earnings</p>
            <h3 className="stat-value">{stats.totalEarnings}</h3>
          </div>
        </div>
      </div>

      {/* Main Action Cards */}
      <div className="main-actions">
        <h2 className="section-title">What would you like to do today?</h2>
        <div className="action-cards">
          <div className="action-card bidding" onClick={() => openModal('bidding')}>
            <div className="action-card-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M44 20H28L32 8H16L12 20H4L8 32H12L14 44H34L36 32H40L44 20Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Sell Crops (Bidding)</h3>
            <p>List your produce for traders to bid on. Get the best market price through competitive bidding.</p>
            <ul className="feature-list">
              <li>Competitive bidding system</li>
              <li>MSP fallback guarantee</li>
              <li>Transparent pricing</li>
            </ul>
            <button className="action-btn">List Crop for Bidding</button>
          </div>

          <div className="action-card contract" onClick={() => openModal('contract')}>
            <div className="action-card-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M28 4H12C10.9391 4 9.92172 4.42143 9.17157 5.17157C8.42143 5.92172 8 6.93913 8 8V40C8 41.0609 8.42143 42.0783 9.17157 42.8284C9.92172 43.5786 10.9391 44 12 44H36C37.0609 44 38.0783 43.5786 38.8284 42.8284C39.5786 42.0783 40 41.0609 40 40V16L28 4Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M28 4V16H40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M32 26H16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M32 34H16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20 18H18H16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Contract Farming</h3>
            <p>Enter into pre-harvest contracts with traders. Secure guaranteed buyers before planting.</p>
            <ul className="feature-list">
              <li>Pre-agreed pricing</li>
              <li>Quality assurance checks</li>
              <li>Reduced market risk</li>
            </ul>
            <button className="action-btn">Create Contract</button>
          </div>

          <div className="action-card shares" onClick={() => openModal('shares')}>
            <div className="action-card-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M42 32V16C41.9991 15.2985 41.8142 14.6096 41.4629 14.0023C41.1117 13.395 40.6073 12.8907 40 12.54L26 4.54C25.3918 4.18892 24.7022 4.00409 24 4.00409C23.2978 4.00409 22.6082 4.18892 22 4.54L8 12.54C7.39268 12.8907 6.88825 13.395 6.53706 14.0023C6.18588 14.6096 6.00092 15.2985 6 16V32C6.00092 32.7015 6.18588 33.3904 6.53706 33.9977C6.88825 34.605 7.39268 35.1093 8 35.46L22 43.46C22.6082 43.8111 23.2978 43.9959 24 43.9959C24.7022 43.9959 25.3918 43.8111 26 43.46L40 35.46C40.6073 35.1093 41.1117 34.605 41.4629 33.9977C41.8142 33.3904 41.9991 32.7015 42 32Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6.54004 13.92L24 24.02L41.46 13.92" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M24 44.16V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Crop Shares</h3>
            <p>Sell shares of your future harvest. Get upfront capital while sharing the harvest risk.</p>
            <ul className="feature-list">
              <li>Upfront investment capital</li>
              <li>Shared risk with traders</li>
              <li>PMFBY integration</li>
            </ul>
            <button className="action-btn">List Crop Shares</button>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="recent-activities">
        <h2 className="section-title">Recent Activities</h2>
        <div className="activities-list">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="activity-item">
              <div className={`activity-icon ${activity.type}`}>
                {activity.type === 'bid' && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M18.3334 8.33333H11.6667L13.3334 3.33333H6.66671L5.00004 8.33333H1.66671L3.33337 13.3333H5.00004L5.83337 18.3333H14.1667L15 13.3333H16.6667L18.3334 8.33333Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
                {activity.type === 'contract' && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M11.6667 1.66667H5.00004C4.55801 1.66667 4.13409 1.84226 3.82153 2.15482C3.50897 2.46738 3.33337 2.89131 3.33337 3.33334V16.6667C3.33337 17.1087 3.50897 17.5326 3.82153 17.8452C4.13409 18.1577 4.55801 18.3333 5.00004 18.3333H15C15.4421 18.3333 15.866 18.1577 16.1786 17.8452C16.4911 17.5326 16.6667 17.1087 16.6667 16.6667V6.66667L11.6667 1.66667Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M11.6667 1.66667V6.66667H16.6667" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
                {activity.type === 'share' && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M17.5 13.3333V6.66667C17.4997 6.2914 17.4059 5.92201 17.2263 5.59263C17.0467 5.26325 16.7864 4.98614 16.4709 4.78584L10.8042 1.45251C10.4883 1.25206 10.1255 1.14652 9.75587 1.14652C9.38627 1.14652 9.02345 1.25206 8.70754 1.45251L3.04087 4.78584C2.72537 4.98614 2.46506 5.26325 2.2854 5.59263C2.10575 5.92201 2.01198 6.2914 2.01171 6.66667V13.3333C2.01198 13.7086 2.10575 14.078 2.2854 14.4074C2.46506 14.7368 2.72537 15.0139 3.04087 15.2142L8.70754 18.5475C9.02345 18.7479 9.38627 18.8535 9.75587 18.8535C10.1255 18.8535 10.4883 18.7479 10.8042 18.5475L16.4709 15.2142C16.7864 15.0139 17.0467 14.7368 17.2263 14.4074C17.4059 14.078 17.4997 13.7086 17.5 13.3333Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <div className="activity-details">
                <h4>{activity.crop}</h4>
                <p>{activity.quantity}</p>
              </div>
              <div className="activity-meta">
                <span className={`status ${activity.status.toLowerCase()}`}>{activity.status}</span>
                <span className="date">{activity.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <h2>
              {modalType === 'bidding' && 'List Crop for Bidding'}
              {modalType === 'contract' && 'Create Contract'}
              {modalType === 'shares' && 'List Crop Shares'}
            </h2>
            <p className="modal-description">Form to {modalType} will be implemented here</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerDashboard;