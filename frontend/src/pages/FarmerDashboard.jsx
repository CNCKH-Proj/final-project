import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FarmerDashboard.css';

const FarmerDashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [farmerStats, setFarmerStats] = useState({
    totalListings: 0,
    activeContracts: 0,
    cropShares: 0,
    totalEarnings: '₹0'
  });

  // Fetch user data from localStorage and database
  useEffect(() => {
    const listingIDs = async function getActiveFarmerListings() {
    try {
        // The call uses the connected user's wallet as msg.sender
        const listingIDs = await contract.getActiveListingsByFarmer();
        
        console.log("Farmer's active listing IDs:", listingIDs); 
        return listingIDs;
    } catch (error) {
        console.error("Error fetching listings:", error);
    }
    }
    const fetchUserData = async () => {
      try {
        // Get user data from localStorage (set during login/signup)
        const storedUser = JSON.parse(localStorage.getItem('user'));
        
        if (storedUser) {
          setUserData(storedUser);
          
          // If you want to fetch fresh data from the database, you can call your backend API here
          // For now, we'll use the stored data and simulate some stats
          setFarmerStats({
            totalListings: listingIDs.length,
            activeContracts: 5,
            cropShares: 3,
          });
        } else {
          // If no user data found, redirect to login
          navigate('/login');
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  // Function to get display name
  const getDisplayName = () => {
    if (!userData) return 'Farmer';
    
    // Return username if available, otherwise use email
    return userData.username || userData.email?.split('@')[0] || 'Farmer';
  };

  // Function to get user initials for avatar
  const getUserInitials = () => {
    if (!userData) return 'F';
    
    const name = userData.username || userData.email || 'Farmer';
    return name.charAt(0).toUpperCase();
  };

  const handleSellCrops = () => {
    navigate('/farmer/produce');
  };

  const handleContractFarming = () => {
    console.log('Contract farming clicked');
  };

  const handleCropShares = () => {
    console.log('Crop shares clicked');
  };

  // Show loading state
  if (loading) {
    return (
      <div className="farmer-dashboard">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="farmer-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-info">
            <h1>Welcome, {getDisplayName()}</h1>
            <p className="welcome-text">Manage your agricultural produce and earnings</p>
            {userData && userData.userType && (
              <div className="user-type-badge">
                {userData.userType.charAt(0).toUpperCase() + userData.userType.slice(1)}
              </div>
            )}
          </div>
          <div className="header-actions">
            <div className="user-profile">
              <div className="user-avatar">{getUserInitials()}</div>
              <div className="user-details">
                <span className="user-name">{getDisplayName()}</span>
                {userData?.email && (
                  <span className="user-email">{userData.email}</span>
                )}
              </div>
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