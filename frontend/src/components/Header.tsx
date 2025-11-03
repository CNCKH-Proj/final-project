import React from 'react';
import { useEthereum } from '../contexts/EthereumContext';

const Header: React.FC = () => {
  const { account, connectWallet, isConnected } = useEthereum();

  const truncateAddress = (addr: string) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <header className="bg-green-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold">🌾 DigiMandi</h1>
            <span className="text-sm bg-green-500 px-2 py-1 rounded">Farm-to-Market</span>
          </div>
          
          <div className="flex items-center space-x-4">
            {isConnected ? (
              <div className="flex items-center space-x-3">
                <div className="bg-green-500 px-3 py-1 rounded-full text-sm">
                  ✅ {truncateAddress(account!)}
                </div>
                <button 
                  className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-green-50 transition-colors"
                  onClick={connectWallet}
                >
                  Switch Account
                </button>
              </div>
            ) : (
              <button 
                className="bg-white text-green-600 px-6 py-2 rounded-lg font-semibold hover:bg-green-50 transition-colors"
                onClick={connectWallet}
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
