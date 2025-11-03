import React, { useState } from 'react';

const TraderDashboard = () => {
  const [activeTab, setActiveTab] = useState('bidding');
  const [selectedCrop, setSelectedCrop] = useState(null);

  // Sample data
  const availableCrops = [
    { id: 1, farmer: 'Rajesh Kumar', crop: 'Rice', quantity: '500 kg', basePrice: '₹15,000', quality: 'Grade A', location: 'Punjab', endTime: '2 hours' },
    { id: 2, farmer: 'Priya Sharma', crop: 'Wheat', quantity: '1000 kg', basePrice: '₹22,000', quality: 'Grade A', location: 'Haryana', endTime: '5 hours' },
    { id: 3, farmer: 'Mohan Patel', crop: 'Cotton', quantity: '300 kg', basePrice: '₹18,000', quality: 'Grade B', location: 'Gujarat', endTime: '1 hour' }
  ];

  const contractRequests = [
    { id: 1, crop: 'Tomatoes', quantity: '2000 kg', deliveryDate: '15 Dec 2025', qualityReq: 'Grade A', maxPrice: '₹40/kg' },
    { id: 2, crop: 'Onions', quantity: '5000 kg', deliveryDate: '20 Dec 2025', qualityReq: 'Grade A', maxPrice: '₹30/kg' }
  ];

  const cropShares = [
    { id: 1, farmer: 'Amit Singh', crop: 'Sugarcane', shareSize: '25%', expectedYield: '2500 kg', preLockPrice: '₹25,000', harvestDate: 'March 2026', location: 'UP' },
    { id: 2, farmer: 'Lakshmi Devi', crop: 'Rice', shareSize: '40%', expectedYield: '800 kg', preLockPrice: '₹20,000', harvestDate: 'January 2026', location: 'AP' },
    { id: 3, farmer: 'Suresh Reddy', crop: 'Maize', shareSize: '30%', expectedYield: '1200 kg', preLockPrice: '₹18,000', harvestDate: 'February 2026', location: 'Karnataka' }
  ];

  const [bidAmount, setBidAmount] = useState('');
  const [myBids, setMyBids] = useState([]);

  const handlePlaceBid = (crop) => {
    if (bidAmount) {
      setMyBids([...myBids, { cropId: crop.id, amount: bidAmount, crop: crop.crop, farmer: crop.farmer }]);
      alert(`Bid of ${bidAmount} placed for ${crop.crop}`);
      setBidAmount('');
      setSelectedCrop(null);
    }
  };

  const handleCreateContract = () => {
    alert('Contract creation form would open here');
  };

  const handleBuyShare = (share) => {
    alert(`Purchasing ${share.shareSize} share of ${share.crop} from ${share.farmer}`);
  };

  return (
    <div className="dashboard-container">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }

        .dashboard-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px;
        }

        .dashboard-header {
          background: white;
          padding: 20px 30px;
          border-radius: 15px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .dashboard-header h1 {
          color: #2d3748;
          font-size: 28px;
        }

        .trader-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .trader-info span {
          color: #4a5568;
          font-weight: 500;
        }

        .btn-profile {
          background: #667eea;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          transition: background 0.3s;
        }

        .btn-profile:hover {
          background: #5568d3;
        }

        .dashboard-nav {
          display: flex;
          gap: 15px;
          margin-bottom: 25px;
          background: white;
          padding: 15px;
          border-radius: 15px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .nav-btn {
          flex: 1;
          padding: 15px 25px;
          border: 2px solid #e2e8f0;
          background: white;
          color: #4a5568;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .nav-btn:hover {
          border-color: #667eea;
          color: #667eea;
          transform: translateY(-2px);
        }

        .nav-btn.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: transparent;
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .dashboard-content {
          background: white;
          border-radius: 15px;
          padding: 30px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          min-height: 500px;
        }

        .section-header {
          margin-bottom: 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .section-header h2 {
          color: #2d3748;
          font-size: 24px;
          margin-bottom: 5px;
        }

        .section-header p {
          color: #718096;
          font-size: 14px;
        }

        .btn-create {
          padding: 12px 24px;
          font-size: 16px;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 25px;
          margin-bottom: 30px;
        }

        .card {
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 20px;
          transition: all 0.3s;
          background: white;
        }

        .card:hover {
          border-color: #667eea;
          box-shadow: 0 8px 16px rgba(102, 126, 234, 0.2);
          transform: translateY(-5px);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          padding-bottom: 15px;
          border-bottom: 2px solid #f7fafc;
        }

        .card-header h3 {
          color: #2d3748;
          font-size: 20px;
        }

        .quality-badge, .status-badge, .share-badge {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .quality-badge {
          background: #48bb78;
          color: white;
        }

        .status-badge.active {
          background: #4299e1;
          color: white;
        }

        .share-badge {
          background: #ed8936;
          color: white;
        }

        .card-body {
          margin-bottom: 15px;
        }

        .card-body p {
          color: #4a5568;
          margin-bottom: 8px;
          font-size: 14px;
        }

        .card-body strong {
          color: #2d3748;
        }

        .time-left, .quotations, .insurance-info {
          color: #667eea !important;
          font-weight: 600;
          margin-top: 12px;
        }

        .card-footer {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .btn {
          padding: 10px 20px;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          flex: 1;
          min-width: 120px;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .btn-secondary {
          background: #e2e8f0;
          color: #4a5568;
        }

        .btn-secondary:hover {
          background: #cbd5e0;
        }

        .bid-input-group {
          display: flex;
          gap: 8px;
          width: 100%;
        }

        .bid-input {
          flex: 1;
          padding: 10px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          min-width: 0;
        }

        .bid-input:focus {
          outline: none;
          border-color: #667eea;
        }

        .my-bids-section {
          margin-top: 40px;
          padding-top: 30px;
          border-top: 2px solid #e2e8f0;
        }

        .my-bids-section h3 {
          color: #2d3748;
          margin-bottom: 20px;
          font-size: 20px;
        }

        .bids-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .bid-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 20px;
          background: #f7fafc;
          border-radius: 10px;
          border-left: 4px solid #667eea;
        }

        .bid-amount {
          font-weight: 700;
          color: #2d3748;
          font-size: 16px;
        }

        .bid-status {
          padding: 5px 15px;
          background: #fbb6ce;
          color: #702459;
          border-radius: 15px;
          font-size: 12px;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            text-align: center;
            gap: 15px;
          }

          .dashboard-nav {
            flex-direction: column;
          }

          .cards-grid {
            grid-template-columns: 1fr;
          }

          .section-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .bid-input-group {
            flex-direction: column;
          }

          .btn {
            min-width: 100%;
          }
        }
      `}</style>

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
                    <p><strong>Farmer:</strong> {crop.farmer}</p>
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
                      <span>{bid.crop} - {bid.farmer}</span>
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
                    <p><strong>Farmer:</strong> {share.farmer}</p>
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