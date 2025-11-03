import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useEthereum } from '../contexts/EthereumContext';

interface CropShare {
  shareId: number;
  farmer: string;
  cropType: string;
  totalShares: number;
  sharesSold: number;
  pricePerShare: string;
  harvestDate: number;
  isActive: boolean;
}

const CropShares: React.FC = () => {
  const { contract, account } = useEthereum();
  const [shares, setShares] = useState<CropShare[]>([]);
  const [myShares, setMyShares] = useState<{shareId: number, amount: number}[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    cropType: '',
    totalShares: '',
    pricePerShare: '',
    harvestDate: ''
  });

  useEffect(() => {
    loadCropShares();
    loadMyShares();
  }, [contract, account]);

  const loadCropShares = async () => {
    if (!contract) return;
    
    try {
      const shareCounter = await contract.shareCounter();
      const sharePromises = [];
      
      for (let i = 1; i <= Number(shareCounter); i++) {
        sharePromises.push(contract.cropShares(i));
      }
      
      const sharesData = await Promise.all(sharePromises);
      const activeShares = sharesData
        .map((share, index) => ({
          shareId: index + 1,
          farmer: share[1],
          cropType: share[2],
          totalShares: Number(share[3]),
          sharesSold: Number(share[4]),
          pricePerShare: ethers.formatEther(share[5]),
          harvestDate: Number(share[6]),
          isActive: share[7]
        }))
        .filter(share => share.isActive);
      
      setShares(activeShares);
    } catch (error) {
      console.error('Error loading crop shares:', error);
    }
  };

  const loadMyShares = async () => {
    if (!contract || !account) return;
    
    try {
      const [shareIds, amounts] = await contract.getUserShares(account);
      const userShares = shareIds.map((id: bigint, index: number) => ({
        shareId: Number(id),
        amount: Number(amounts[index])
      }));
      setMyShares(userShares);
    } catch (error) {
      console.error('Error loading user shares:', error);
    }
  };

  const handleCreateShare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contract) return;
    
    setLoading(true);
    try {
      const harvestTimestamp = Math.floor(new Date(formData.harvestDate).getTime() / 1000);
      const tx = await contract.createCropShare(
        formData.cropType,
        formData.totalShares,
        ethers.parseEther(formData.pricePerShare),
        harvestTimestamp
      );
      
      await tx.wait();
      setShowCreateForm(false);
      setFormData({ cropType: '', totalShares: '', pricePerShare: '', harvestDate: '' });
      loadCropShares();
    } catch (error) {
      console.error('Error creating crop share:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBuyShares = async (shareId: number, sharesToBuy: string) => {
    if (!contract) return;
    
    try {
      const tx = await contract.buyCropShares(shareId, sharesToBuy, {
        value: ethers.parseEther(sharesToBuy) * BigInt(await contract.cropShares(shareId).then(s => s[5]))
      });
      await tx.wait();
      loadCropShares();
      loadMyShares();
    } catch (error) {
      console.error('Error buying shares:', error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Crop Shares</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
        >
          Create Crop Share
        </button>
      </div>

      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Create Crop Share</h3>
            <form onSubmit={handleCreateShare} className="space-y-4">
              <input
                type="text"
                placeholder="Crop Type"
                value={formData.cropType}
                onChange={(e) => setFormData({...formData, cropType: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="number"
                placeholder="Total Shares"
                value={formData.totalShares}
                onChange={(e) => setFormData({...formData, totalShares: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="text"
                placeholder="Price Per Share (ETH)"
                value={formData.pricePerShare}
                onChange={(e) => setFormData({...formData, pricePerShare: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="date"
                value={formData.harvestDate}
                onChange={(e) => setFormData({...formData, harvestDate: e.target.value})}
                className="w-full p-3 border rounded-lg"
                required
              />
              <div className="flex space-x-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-orange-600 text-white p-3 rounded-lg hover:bg-orange-700 disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Share'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 bg-gray-500 text-white p-3 rounded-lg hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-semibold mb-4">Available Crop Shares</h3>
          <div className="space-y-4">
            {shares.map((share) => (
              <div key={share.shareId} className="bg-white rounded-lg shadow-md border p-6">
                <h4 className="text-lg font-semibold text-orange-700 mb-2">{share.cropType}</h4>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <p><span className="font-semibold">Price/Share:</span> {share.pricePerShare} ETH</p>
                  <p><span className="font-semibold">Available:</span> {share.totalShares - share.sharesSold}/{share.totalShares}</p>
                  <p><span className="font-semibold">Harvest:</span> {new Date(share.harvestDate * 1000).toLocaleDateString()}</p>
                  <p><span className="font-semibold">Farmer:</span> {share.farmer.substring(0, 8)}...</p>
                </div>
                {share.farmer !== account && (
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Shares to buy"
                      min="1"
                      max={share.totalShares - share.sharesSold}
                      className="flex-1 p-2 border rounded"
                      id={`buy-${share.shareId}`}
                    />
                    <button
                      onClick={() => {
                        const input = document.getElementById(`buy-${share.shareId}`) as HTMLInputElement;
                        handleBuyShares(share.shareId, input.value);
                      }}
                      className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
                    >
                      Buy
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-4">My Shares</h3>
          <div className="space-y-4">
            {myShares.map((share) => (
              <div key={share.shareId} className="bg-green-50 rounded-lg border border-green-200 p-6">
                <h4 className="text-lg font-semibold text-green-700 mb-2">
                  Share #{share.shareId}
                </h4>
                <p><span className="font-semibold">Shares Owned:</span> {share.amount}</p>
                <p><span className="font-semibold">Value:</span> Calculating...</p>
              </div>
            ))}
            {myShares.length === 0 && (
              <p className="text-gray-500 text-center py-8">You don't own any crop shares yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropShares;
