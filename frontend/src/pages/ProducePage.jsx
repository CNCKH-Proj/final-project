import React, { useState, useEffect } from 'react';
import './ProducePage.css';
import fetchFarmerActiveListingsWithDetails from "../smart-contracts/getLsitingbyid"
import { contract_write } from '../smart-contracts/SmartContract';


// CreateListingForm Component
const CreateListingForm = ({ onCreateListing }) => {
  const [listingForm, setListingForm] = useState({
    cropType: '',
    quantity: '',
    qualityScore: 8,
    minBidETH: '',
    durationHours: 72,
    listingTypeIndex: 0,
    mspFallback: true,
    ipfshash: "" 
    // Always true, removed from form
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setListingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API/blockchain call
      listingForm.minBidETH = listingForm.minBidETH * (10**18);
      const args = Object.values(listingForm);
      const txResponse = await contract_write.listProduce(...args);

      console.log(`Transaction Hash: ${txResponse.hash}`);
      console.log("Waiting for transaction to be mined...");

      // --- 5. Wait for Confirmation (Phase 2) ---
      
      // .wait() returns the Transaction Receipt when the transaction is confirmed
      const txReceipt = await txResponse.wait(); 

      if (txReceipt.status === 1) {
          console.log("✅ Transaction confirmed successfully!");
          console.log(`Mined in block: ${txReceipt.blockNumber}`);
          // You can now process events from txReceipt.logs if needed
          const newListingId = onCreateListing(listingForm);
      
      // Reset form
          setListingForm({
            cropType: '',
            quantity: '',
            qualityScore: 8,
            minBidETH: '',
            durationHours: 72,
            listingTypeIndex: 0,
            mspFallback: true,
            ipfshash: ""
          });
          alert(`Produce listed successfully! Listing ID: ${newListingId}`);
          return true;

      } else {
          // This case usually means the transaction failed during execution (reverted)
          console.error("❌ Transaction failed on-chain (reverted).");
          return false;
      }
      
      

      
    } catch (error) {
      console.log(error)
      alert('Error creating listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="create-listing-section">
      <h2>List Your Produce</h2>
      <form onSubmit={handleSubmit} className="listing-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="cropType">Crop Type *</label>
            <input
              type="text"
              id="cropType"
              name="cropType"
              value={listingForm.cropType}
              onChange={handleInputChange}
              placeholder="Enter crop type (e.g., Organic Apples)"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity (kg) *</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={listingForm.quantity}
              onChange={handleInputChange}
              placeholder="Enter quantity in kg"
              min="1"
              required
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="qualityScore">Quality Score (1-10)</label>
            <input
              type="number"
              id="qualityScore"
              name="qualityScore"
              value={listingForm.qualityScore}
              onChange={handleInputChange}
              min="1"
              max="10"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="minBidETH">Minimum Bid (ETH) *</label>
            <input
              type="number"
              id="minBidETH"
              name="minBidETH"
              value={listingForm.minBidETH}
              onChange={handleInputChange}
              placeholder="0.015"
              step="0.001"
              min="0.001"
              required
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="durationHours">Auction Duration (hours)</label>
            <input
              type="number"
              id="durationHours"
              name="durationHours"
              value={listingForm.durationHours}
              onChange={handleInputChange}
              min="1"
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Removed listing type selection - always "Bidding" */}
          <div className="form-group">
            <div className="fixed-value">
              Bidding
            </div>
          </div>
        </div>

        {/* Removed MSP Fallback checkbox - always true */}

        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Listing on Blockchain...' : 'List Produce on Blockchain'}
        </button>
      </form>
    </div>
  );
};

// ListingCard Component
const ListingCard = ({ listing, isOwner, onCancelListing }) => {
  const handleCancel = () => {
    if (window.confirm(`Are you sure you want to remove listing ${listing.listingId}?`)) {
      onCancelListing(listing.listingId);
    }
  };

  return (
    <div className="listing-card">
      <div className="listing-header">
        <span className="listing-id">LISTING: {listing.listingId}</span>
        <span className={`status ${listing.status}`}>{listing.status}</span>
      </div>
      
      <div className="listing-details">
        <h3>{listing.cropType}</h3>
        <div className="listing-info">
          <div className="info-item">
            <span className="label">Quantity:</span>
            <span className="value">{listing.quantity} kg</span>
          </div>
          <div className="info-item">
            <span className="label">Min Bid:</span>
            <span className="value">{listing.minBidETH} ETH</span>
          </div>
          <div className="info-item">
            <span className="label">Quality Score:</span>
            <span className="value">{listing.qualityScore}/10</span>
          </div>
          <div className="info-item">
            <span className="label">Duration:</span>
            <span className="value">{listing.durationHours} hours</span>
          </div>
          <div className="info-item">
            <span className="label">Type:</span>
            <span className="value">Bidding</span> {/* Always shows "Bidding" */}
          </div>
          <div className="info-item">
            <span className="label">MSP Fallback:</span>
            <span className="value">Yes</span> {/* Always shows "Yes" */}
          </div>
          <div className="info-item">
            <span className="label">Listed:</span>
            <span className="value">{listing.timestamp}</span>
          </div>
        </div>
      </div>

      <div className="listing-actions">
        {isOwner && (
          <button 
            onClick={handleCancel}
            className="cancel-btn"
          >
            Remove Listing
          </button>
        )}
        <button className="view-details-btn">
          View Details
        </button>
      </div>
    </div>
  );
};

// ListingsGrid Component
const ListingsGrid = ({ activeListings, myListings, onCancelListing }) => {
  return (
    <div className="listings-display-section">
      <div className="active-listings">
        <h2>Active Produce Listings</h2>
        <div className="listings-grid">
          {activeListings.map(listing => (
            <ListingCard
              key={listing.listingId}
              listing={listing}
              isOwner={myListings.some(myListing => myListing.listingId === listing.listingId)}
              onCancelListing={onCancelListing}
            />
          ))}
        </div>
        
        {activeListings.length === 0 && (
          <div className="no-listings">
            <p>No active produce listings available</p>
          </div>
        )}
      </div>
    </div>
  );
};


// Main ProducePage Component
const ProducePage = () => {
  const [activeListings, setActiveListings] = useState([]);
  const [myListings, setMyListings] = useState([]);

  // Mock data for demonstration
        
        const loadListings = async () => {
            const data = await fetchFarmerActiveListingsWithDetails(); 
            // Call the async function
            setActiveListings(data);
        };
        
        loadListings();
        
        // Optional: Call loadListings() again after a successful write transaction 
        // to instantly update the list without a manual refresh.s
  
  const createProductListing = (listingData) => {
    // Generate unique listing ID (in real app, this would come from blockchain)
    const newListingId = `LIST${String(activeListings.length + 1).padStart(3, '0')}`;
    
    const newListing = {
      listingId: newListingId,
      ...listingData,
      timestamp: new Date().toISOString().split('T')[0],
      status: 'active',
      listingTypeIndex: 1, // Always set to 1 for "Bidding"
      mspFallback: true // Always true
    };

    // Add to active listings and my listings
    setActiveListings(prev => [newListing, ...prev]);
    setMyListings(prev => [newListing, ...prev]);

    return newListingId;
  };

  const cancelListing = (listingId) => {
    setActiveListings(prev => prev.filter(listing => listing.listingId !== listingId));
    setMyListings(prev => prev.filter(listing => listing.listingId !== listingId));
  };

  return (
    <div className="produce-container">
      <div className="produce-header">
        <h1>Digital Mandi Produce Listings</h1>
        <p>List your agricultural produce for transparent trading on blockchain</p>
      </div>

      <div className="produce-content">
        <CreateListingForm 
          onCreateListing={createProductListing}
        />
        
        <ListingsGrid 
          activeListings={activeListings}
          myListings={myListings}
          onCancelListing={cancelListing}
        />
      </div>
    </div>
  );
};

export default ProducePage;