import React, { useState, useEffect } from 'react';
import "./TraderDashboard.css";
import { contract, contract_write } from '../smart-contracts/SmartContract';
import { ethers } from 'ethers';

const TraderDashboard = () => {
  const [activeTab, setActiveTab] = useState('bidding');
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [availableCrops, setAvailableCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bidAmount, setBidAmount] = useState('');
  const [myBids, setMyBids] = useState([]);

  // Fetch active listings from blockchain with full details
  useEffect(() => {
    const fetchActiveListingsWithDetails = async () => {
      try {
        setLoading(true);
        
        // 1. Get all active listing IDs
        const listingIDs = await contract.getActiveListings();
        console.log(`Found ${listingIDs.length} active listing IDs:`, listingIDs);

        const detailedListings = [];
        
        // 2. Loop through each ID and fetch the full struct details
        for (const id of listingIDs) {
          try {
            // Call the auto-generated 'listings' getter function
            const rawDetails = await contract.listings(id);
            console.log(`Raw details for ID ${id}:`, rawDetails);

            // Let's debug the actual structure first
            console.log(`Number of fields returned: ${rawDetails.length}`);
            
            // Log each field to see what we're getting
            for (let i = 0; i < rawDetails.length; i++) {
              console.log(`Field ${i}:`, rawDetails[i]);
            }

            // Based on common struct patterns, try this order:
            // Most likely order: id, farmer, cropType, quantity, qualityScore, minBid, duration, etc.
            const listingObject = {
              id: rawDetails[0]?.toString() || id.toString(),
              farmer: rawDetails[1] || 'Unknown',
              cropType: rawDetails[2] || 'Unknown Crop',
              quantity: rawDetails[3]?.toString() || '0',
              qualityScore: rawDetails[4]?.toString() || '0',
              minBid: rawDetails[5] ? ethers.formatEther(rawDetails[5]) : '0',
              duration: rawDetails[6]?.toString() || '0', // This should be duration
              listingType: rawDetails[7]?.toString() || '0',
              mspFallback: rawDetails[8] || false,
              ipfsHash: rawDetails[9] || '',
              status: rawDetails[10]?.toString() || '0',
              highestBid: rawDetails[11] ? ethers.formatEther(rawDetails[11]) : '0',
              highestBidder: rawDetails[12] || '0x0'
            };
            
            console.log(`Processed listing ${id}:`, listingObject);
            detailedListings.push(listingObject);
          } catch (error) {
            console.error(`Error fetching details for listing ID ${id}:`, error);
          }
        }

        console.log("All detailed listings:", detailedListings);

        // Transform to UI format
        const transformedListings = detailedListings.map(listing => ({
          id: listing.id,
          crop: listing.cropType,
          quantity: `${listing.quantity} kg`,
          basePrice: `${listing.minBid} ETH`,
          quality: `Score ${listing.qualityScore}`,
          location: 'Blockchain',
          endTime: `${listing.duration} hours`,
          deadline: `${listing.duration} hours`,
          mspFallback: listing.mspFallback,
          rawData: listing
        }));

        console.log("Transformed listings for UI:", transformedListings);
        
        setAvailableCrops(transformedListings);
      } catch (error) {
        console.error('Error fetching active listings:', error);
        // Fallback to sample data if blockchain call fails
        setAvailableCrops([
          { 
            id: '1', 
            crop: 'Rice', 
            quantity: '500 kg', 
            basePrice: '0.015 ETH', 
            quality: 'Score 8', 
            location: 'Punjab', 
            endTime: '72 hours', 
            deadline: '72 hours',
            mspFallback: true,
            rawData: { id: '1', minBid: '0.015' }
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchActiveListingsWithDetails();
  }, []);

  const contractRequests = [
    { id: 1, crop: 'Tomatoes', quantity: '2000 kg', deliveryDate: '15 Dec 2025', qualityReq: 'Grade A', maxPrice: '₹40/kg' },
    { id: 2, crop: 'Onions', quantity: '5000 kg', deliveryDate: '20 Dec 2025', qualityReq: 'Grade A', maxPrice: '₹30/kg' }
  ];

  const cropShares = [
    { id: 1, crop: 'Sugarcane', shareSize: '25%', expectedYield: '2500 kg', preLockPrice: '₹25,000', harvestDate: 'March 2026', location: 'UP' },
    { id: 2, crop: 'Rice', shareSize: '40%', expectedYield: '800 kg', preLockPrice: '₹20,000', harvestDate: 'January 2026', location: 'AP' },
    { id: 3, crop: 'Maize', shareSize: '30%', expectedYield: '1200 kg', preLockPrice: '₹18,000', harvestDate: 'February 2026', location: 'Karnataka' }
  ];

  const handlePlaceBid = async (crop) => {
    if (bidAmount) {
      try {
        // Here you would call your smart contract to place a bid
        await contract_write.placeBid(crop.rawData.id, { value: ethers.parseEther(bidAmount) });
        
        // For now, we'll simulate the bid
        setMyBids([...myBids, { 
          cropId: crop.id, 
          amount: bidAmount, 
          crop: crop.crop,
          listingId: crop.rawData?.id 
        }]);
        alert(`Bid of ${bidAmount} ETH placed for ${crop.crop}`);
        setBidAmount('');
        setSelectedCrop(null);
      } catch (error) {
        console.error('Error placing bid:', error);
        alert('Failed to place bid. Please try again.');
      }
    }
  };

  const handleCreateContract = () => {
    alert('Contract creation form would open here');
  };

  const handleBuyShare = (share) => {
    alert(`Purchasing ${share.shareSize} share of ${share.crop}`);
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading available crops...</p>
        </div>
      </div>
    );
  }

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
          📊 Bidding ({availableCrops.length})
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
              <div className="stats-info">
                <span className="stat-badge">{availableCrops.length} Active Listings</span>
              </div>
            </div>
            
            {availableCrops.length === 0 ? (
              <div className="no-listings">
                <p>No active crop listings available at the moment.</p>
              </div>
            ) : (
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
                      <p className="time-left">⏱️ Ends in: {Math.floor(parseInt(crop.rawData[7]?.toString())) || '72'} hours</p>
                      {crop.mspFallback && (
                        <p className="msp-badge">🛡️ MSP Protected</p>
                      )}
                      <p><small>Listing ID: {crop.id}</small></p>
                    </div>
                    <div className="card-footer">
                      {selectedCrop === crop.id ? (
                        <div className="bid-input-group">
                          <input 
                            type="number" 
                            placeholder="Enter bid amount (ETH)"
                            value={bidAmount}
                            onChange={(e) => setBidAmount(e.target.value)}
                            className="bid-input"
                            step="0.001"
                            min={crop.rawData?.minBid || '0.001'}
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
            )}

            {myBids.length > 0 && (
              <div className="my-bids-section">
                <h3>My Active Bids</h3>
                <div className="bids-list">
                  {myBids.map((bid, index) => (
                    <div key={index} className="bid-item">
                      <span>{bid.crop}</span>
                      <span className="bid-amount">{bid.amount} ETH</span>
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
