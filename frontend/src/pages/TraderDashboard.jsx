import React, { useState } from 'react';
import "./TraderDashboard.css"

const TraderDashboard = () => {
  const [activeTab, setActiveTab] = useState('bidding');
  const [selectedCrop, setSelectedCrop] = useState(null);

  // Sample data without farmer names
  const availableCrops = [
    { id: 1, crop: 'Rice', quantity: '500 kg', basePrice: '₹15,000', quality: 'Grade A', location: 'Punjab', endTime: '2 hours' },
    { id: 2, crop: 'Wheat', quantity: '1000 kg', basePrice: '₹22,000', quality: 'Grade A', location: 'Haryana', endTime: '5 hours' },
    { id: 3, crop: 'Cotton', quantity: '300 kg', basePrice: '₹18,000', quality: 'Grade B', location: 'Gujarat', endTime: '1 hour' }
  ];

  const contractRequests = [
    { id: 1, crop: 'Tomatoes', quantity: '2000 kg', deliveryDate: '15 Dec 2025', qualityReq: 'Grade A', maxPrice: '₹40/kg' },
    { id: 2, crop: 'Onions', quantity: '5000 kg', deliveryDate: '20 Dec 2025', qualityReq: 'Grade A', maxPrice: '₹30/kg' }
  ];

  const cropShares = [
    { id: 1, crop: 'Sugarcane', shareSize: '25%', expectedYield: '2500 kg', preLockPrice: '₹25,000', harvestDate: 'March 2026', location: 'UP' },
    { id: 2, crop: 'Rice', shareSize: '40%', expectedYield: '800 kg', preLockPrice: '₹20,000', harvestDate: 'January 2026', location: 'AP' },
    { id: 3, crop: 'Maize', shareSize: '30%', expectedYield: '1200 kg', preLockPrice: '₹18,000', harvestDate: 'February 2026', location: 'Karnataka' }
  ];

  const [bidAmount, setBidAmount] = useState('');
  const [myBids, setMyBids] = useState([]);

  const handlePlaceBid = (crop) => {
    if (bidAmount) {
      setMyBids([...myBids, { cropId: crop.id, amount: bidAmount, crop: crop.crop }]);
      alert(`Bid of ${bidAmount} placed for ${crop.crop}`);
      setBidAmount('');
      setSelectedCrop(null);
    }
  };

  const handleCreateContract = () => {
    alert('Contract creation form would open here');
  };

  const handleBuyShare = (share) => {
    alert(`Purchasing ${share.shareSize} share of ${share.crop}`);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>🌾 Trader Dashboard - Digi-Mandi</h1>
        <div className="trader-info">
          <span>Welcome, Trader</span>
          <button className="btn-profile">👤 Profile</button>
        </div>
      </header>

      <nav className="dashboard-nav">
        <button 
          className={`nav-btn ${activeTab === 'bidding' ? 'active' : ''}`}
          onClick={() => setActiveTab('bidding')}
        >
          📊 Bidding
        </button>
        <button 
          className={`nav-btn ${activeTab === 'contracts' ? 'active' : ''}`}
          onClick={() => setActiveTab('contracts')}
        >
          📝 Contracts
        </button>
        <button 
          className={`nav-btn ${activeTab === 'shares' ? 'active' : ''}`}
          onClick={() => setActiveTab('shares')}
        >
          🤝 Crop Shares
        </button>
      </nav>

      <main className="dashboard-content">
        {/* BIDDING TAB */}
        {activeTab === 'bidding' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Available Crops for Bidding</h2>
              <p>Place your bids on fresh produce. Highest bid wins!</p>
            </div>
            
            <div className="cards-grid">
              {availableCrops.map(crop => (
                <div key={crop.id} className="card crop-card">
                  <div className="card-header">
                    <h3>{crop.crop}</h3>
                    <span className="quality-badge">{crop.quality}</span>
                  </div>
                  <div className="card-body">
                    <p><strong>Quantity:</strong> {crop.quantity}</p>
                    <p><strong>Base Price:</strong> {crop.basePrice}</p>
                    <p><strong>Location:</strong> {crop.location}</p>
                    <p className="time-left">⏱️ Ends in: {crop.endTime}</p>
                  </div>
                  <div className="card-footer">
                    {selectedCrop === crop.id ? (
                      <div className="bid-input-group">
                        <input 
                          type="number" 
                          placeholder="Enter bid amount"
                          value={bidAmount}
                          onChange={(e) => setBidAmount(e.target.value)}
                          className="bid-input"
                        />
                        <button 
                          onClick={() => handlePlaceBid(crop)}
                          className="btn btn-primary"
                        >
                          Confirm Bid
                        </button>
                        <button 
                          onClick={() => setSelectedCrop(null)}
                          className="btn btn-secondary"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setSelectedCrop(crop.id)}
                        className="btn btn-primary"
                      >
                        Place Bid
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {myBids.length > 0 && (
              <div className="my-bids-section">
                <h3>My Active Bids</h3>
                <div className="bids-list">
                  {myBids.map((bid, index) => (
                    <div key={index} className="bid-item">
                      <span>{bid.crop}</span>
                      <span className="bid-amount">₹{bid.amount}</span>
                      <span className="bid-status">Pending</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* CONTRACTS TAB */}
        {activeTab === 'contracts' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Contract-Based Purchasing</h2>
              <p>Post your requirements and receive quotations from farmers</p>
              <button onClick={handleCreateContract} className="btn btn-primary btn-create">
                + Create New Contract
              </button>
            </div>

            <div className="cards-grid">
              {contractRequests.map(contract => (
                <div key={contract.id} className="card contract-card">
                  <div className="card-header">
                    <h3>{contract.crop}</h3>
                    <span className="status-badge active">Active</span>
                  </div>
                  <div className="card-body">
                    <p><strong>Quantity Needed:</strong> {contract.quantity}</p>
                    <p><strong>Delivery Date:</strong> {contract.deliveryDate}</p>
                    <p><strong>Quality Required:</strong> {contract.qualityReq}</p>
                    <p><strong>Max Price:</strong> {contract.maxPrice}</p>
                    <p className="quotations">📨 3 Quotations Received</p>
                  </div>
                  <div className="card-footer">
                    <button className="btn btn-primary">View Quotations</button>
                    <button className="btn btn-secondary">Edit Contract</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CROP SHARES TAB */}
        {activeTab === 'shares' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Crop Share Investment</h2>
              <p>Invest in future harvests at locked-in prices. Protected by PMFBY.</p>
            </div>

            <div className="cards-grid">
              {cropShares.map(share => (
                <div key={share.id} className="card share-card">
                  <div className="card-header">
                    <h3>{share.crop}</h3>
                    <span className="share-badge">{share.shareSize} Share</span>
                  </div>
                  <div className="card-body">
                    <p><strong>Expected Yield:</strong> {share.expectedYield}</p>
                    <p><strong>Pre-Lock Price:</strong> {share.preLockPrice}</p>
                    <p><strong>Harvest Date:</strong> {share.harvestDate}</p>
                    <p><strong>Location:</strong> {share.location}</p>
                    <p className="insurance-info">🛡️ PMFBY Protected</p>
                  </div>
                  <div className="card-footer">
                    <button 
                      onClick={() => handleBuyShare(share)}
                      className="btn btn-primary"
                    >
                      Buy Share
                    </button>
                    <button className="btn btn-secondary">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default TraderDashboard;