import React, { useState, useEffect } from 'react';
import './ProducePage.css';

// CreateListingForm Component
const CreateListingForm = ({ onCreateListing }) => {
  const [listingForm, setListingForm] = useState({
    produceType: '',
    quantity: '',
    unit: 'kg',
    price: '',
    qualityGrade: 'A',
    location: '',
    harvestDate: ''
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
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newListingId = onCreateListing(listingForm);
      
      // Reset form
      setListingForm({
        produceType: '',
        quantity: '',
        unit: 'kg',
        price: '',
        qualityGrade: 'A',
        location: '',
        harvestDate: ''
      });

      alert(`Produce listed successfully! Listing ID: ${newListingId}`);
    } catch (error) {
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
            <label htmlFor="produceType">Produce Type *</label>
            <select
              id="produceType"
              name="produceType"
              value={listingForm.produceType}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
            >
              <option value="">Select Produce</option>
              <option value="Wheat">Wheat</option>
              <option value="Rice">Rice</option>
              <option value="Cotton">Cotton</option>
              <option value="Sugarcane">Sugarcane</option>
              <option value="Corn">Corn</option>
              <option value="Pulses">Pulses</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity *</label>
            <div className="quantity-input">
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={listingForm.quantity}
                onChange={handleInputChange}
                placeholder="Enter quantity"
                min="1"
                required
                disabled={isSubmitting}
              />
              <select
                name="unit"
                value={listingForm.unit}
                onChange={handleInputChange}
                disabled={isSubmitting}
              >
                <option value="kg">kg</option>
                <option value="quintal">Quintal</option>
                <option value="ton">Ton</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Price per kg (₹) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={listingForm.price}
              onChange={handleInputChange}
              placeholder="Enter price per kg"
              min="1"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="qualityGrade">Quality Grade</label>
            <select
              id="qualityGrade"
              name="qualityGrade"
              value={listingForm.qualityGrade}
              onChange={handleInputChange}
              disabled={isSubmitting}
            >
              <option value="A+">A+ (Premium)</option>
              <option value="A">A (Good)</option>
              <option value="B">B (Standard)</option>
              <option value="C">C (Fair)</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={listingForm.location}
              onChange={handleInputChange}
              placeholder="Enter location/region"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="harvestDate">Harvest Date</label>
            <input
              type="date"
              id="harvestDate"
              name="harvestDate"
              value={listingForm.harvestDate}
              onChange={handleInputChange}
              disabled={isSubmitting}
            />
          </div>
        </div>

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
        <h3>{listing.produceType}</h3>
        <div className="listing-info">
          <div className="info-item">
            <span className="label">Quantity:</span>
            <span className="value">{listing.quantity} {listing.unit}</span>
          </div>
          <div className="info-item">
            <span className="label">Price:</span>
            <span className="value">₹{listing.price}/kg</span>
          </div>
          <div className="info-item">
            <span className="label">Quality:</span>
            <span className={`value grade-${listing.qualityGrade}`}>
              {listing.qualityGrade}
            </span>
          </div>
          <div className="info-item">
            <span className="label">Location:</span>
            <span className="value">{listing.location}</span>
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
  useEffect(() => {
    const mockListings = [
      {
        listingId: 'LIST001',
        produceType: 'Wheat',
        quantity: '1000',
        unit: 'kg',
        price: '25',
        qualityGrade: 'A',
        location: 'Punjab',
        timestamp: '2025-01-15',
        status: 'active'
      },
      {
        listingId: 'LIST002',
        produceType: 'Rice',
        quantity: '500',
        unit: 'kg',
        price: '35',
        qualityGrade: 'B',
        location: 'Haryana',
        timestamp: '2025-01-16',
        status: 'active'
      },
      {
        listingId: 'LIST003',
        produceType: 'Cotton',
        quantity: '200',
        unit: 'kg',
        price: '80',
        qualityGrade: 'A+',
        location: 'Gujarat',
        timestamp: '2025-01-14',
        status: 'active'
      }
    ];
    
    setActiveListings(mockListings);
  }, []);

  const createProductListing = (listingData) => {
    // Generate unique listing ID (in real app, this would come from blockchain)
    const newListingId = `LIST${String(activeListings.length + 1).padStart(3, '0')}`;
    
    const newListing = {
      listingId: newListingId,
      ...listingData,
      timestamp: new Date().toISOString().split('T')[0],
      status: 'active'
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