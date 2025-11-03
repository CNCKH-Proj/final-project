import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useEthereum } from '../contexts/EthereumContext';
import { ListingType } from '../utils/contract';

interface ProduceListing {
  id: number;
  farmer: string;
  cropType: string;
  quantity: number;
  qualityScore: number;
  basePrice: string;
  minBid: string;
  deadline: number;
  status: number;
  listingType: number;
  highestBidder: string;
  highestBid: string;
  mspFallback: boolean;
  ipfsHash: string;
}

const ProduceMarketplace: React.FC = () => {
  const { contract, account } = useEthereum();
  const [listings, setListings] = useState<ProduceListing[]>([]);
  const [showListForm, setShowListForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    cropType: '',
    quantity: '',
    qualityScore: '',
    minBid: '',
    duration: '',
    listingType: ListingType.Bidding,
    mspFallback: false,
    ipfsHash: ''
  });

  useEffect(() => {
    loadListings();
  }, [contract]);

  const loadListings = async () => {
    if (!contract) return;
    
    try {
      const activeListingIds = await contract.getActiveListings();
      const listingPromises = activeListingIds.map(async (id: bigint) => {
        const listing = await contract.listings(id);
        return {
          id: Number(id),
          farmer: listing[1],
          cropType: listing[2],
          quantity: Number(listing[3]),
          qualityScore: Number(listing[4]),
          basePrice: ethers.formatEther(listing[5]),
          minBid: ethers.formatEther(listing[6]),
          deadline: Number(listing[7]),
          status: Number(listing[8]),
          listingType: Number(listing[9]),
          highestBidder: listing[10],
          highestBid: ethers.formatEther(listing[11]),
          mspFallback: listing[12],
          ipfsHash: listing[13]
        };
      });
      
      const listingsData = await Promise.all(listingPromises);
      setListings(listingsData);
    } catch (error) {
      console.error('Error loading listings:', error);
    }
  };

  const handleListProduce = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contract) return;
    
    setLoading(true);
    try {
      const tx = await contract.listProduce(
        formData.cropType,
        formData.quantity,
        formData.qualityScore,
        ethers.parseEther(formData.minBid),
        formData.duration,
        formData.listingType,
        formData.mspFallback,
        formData.ipfsHash
      );
      
      await tx.wait();
      setShowListForm(false);
      setFormData({
        cropType: '', quantity: '', qualityScore: '', minBid: '', duration: '',
        listingType: ListingType.Bidding, mspFallback: false, ipfsHash: ''
      });
      loadListings();
    } catch (error) {
      console.error('Error listing produce:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBid = async (listingId: number, bidAmount: string) => {
    if (!contract) return;
    
    try {
      const tx = await contract.placeBid(listingId, {
        value: ethers.parseEther(bidAmount)
      });
      await tx.wait();
      loadListings();
    } catch (error) {
      console.error('Error placing bid:', error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Produce Marketplace</h2>
        <button
          onClick={() => setShowListForm(true)}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
        >
          List New Produce
        </button>
      </div>

      {showListForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">List Your Produce</h3>
            <form onSubmit={handleListProduce} className="space-y-4">
              <input
                type="text"
                placeholder="Crop Type (e.g., Rice, Wheat)"
                value={formData.cropType}
                onChange={(e) => setFormData({...formData, cropType: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="number"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="number"
                placeholder="Quality Score (1-10)"
                min="1"
                max="10"
                value={formData.qualityScore}
                onChange={(e) => setFormData({...formData, qualityScore: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="text"
                placeholder="Minimum Bid (ETH)"
                value={formData.minBid}
                onChange={(e) => setFormData({...formData, minBid: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="number"
                placeholder="Duration (seconds)"
                value={formData.duration}
                onChange={(e) => setFormData({...formData, duration: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.mspFallback}
                  onChange={(e) => setFormData({...formData, mspFallback: e.target.checked})}
                  className="mr-2"
                />
                <label>Enable MSP Fallback</label>
              </div>
              <div className="flex space-x-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {loading ? 'Listing...' : 'List Produce'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowListForm(false)}
                  className="flex-1 bg-gray-500 text-white p-3 rounded-lg hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <div key={listing.id} className="bg-white rounded-lg shadow-md border p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-green-700">{listing.cropType}</h3>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                {listing.listingType === ListingType.Bidding ? 'Bidding' : 'Contract'}
              </span>
            </div>
            
            <div className="space-y-2 mb-4">
              <p><span className="font-semibold">Quantity:</span> {listing.quantity} units</p>
              <p><span className="font-semibold">Quality:</span> {listing.qualityScore}/10</p>
              <p><span className="font-semibold">Min Bid:</span> {listing.minBid} ETH</p>
              <p><span className="font-semibold">Current Bid:</span> {listing.highestBid} ETH</p>
              <p><span className="font-semibold">Deadline:</span> {new Date(listing.deadline * 1000).toLocaleString()}</p>
              {listing.mspFallback && (
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">MSP Protected</span>
              )}
            </div>

            {listing.farmer !== account && (
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Bid amount (ETH)"
                  className="w-full p-2 border rounded"
                  id={`bid-${listing.id}`}
                />
                <button
                  onClick={() => {
                    const input = document.getElementById(`bid-${listing.id}`) as HTMLInputElement;
                    handleBid(listing.id, input.value);
                  }}
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Place Bid
                </button>
              </div>
            )}

            {listing.farmer === account && (
              <button
                onClick={async () => {
                  if (!contract) return;
                  try {
                    await contract.finalizeBidding(listing.id);
                    loadListings();
                  } catch (error) {
                    console.error('Error finalizing:', error);
                  }
                }}
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors"
              >
                Finalize Bidding
              </button>
            )}
          </div>
        ))}
      </div>

      {listings.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No active listings found</p>
        </div>
      )}
    </div>
  );
};

export default ProduceMarketplace;
