import { useState } from 'react';
import { EthereumProvider } from './contexts/EthereumContext';
import Header from './components/Header';
import ProduceMarketplace from './components/ProduceMarketplace';
import CropShares from './components/CropShares';

function AppContent() {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'shares'>('marketplace');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="border-b">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('marketplace')}
              className={`py-4 px-2 font-semibold border-b-2 transition-colors ${
                activeTab === 'marketplace'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              🛒 Produce Marketplace
            </button>
            <button
              onClick={() => setActiveTab('shares')}
              className={`py-4 px-2 font-semibold border-b-2 transition-colors ${
                activeTab === 'shares'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              📈 Crop Shares
            </button>
          </div>
        </div>
      </div>

      <main>
        {activeTab === 'marketplace' && <ProduceMarketplace />}
        {activeTab === 'shares' && <CropShares />}
      </main>
    </div>
  );
}

function App() {
  return (
    <EthereumProvider>
      <AppContent />
    </EthereumProvider>
  );
}

export default App;
