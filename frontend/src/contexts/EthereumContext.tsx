import React, { createContext, useContext, useEffect, useState } from 'react';
import { ethers } from 'ethers';
import { DIGIMANDI_ABI, CONTRACT_ADDRESS } from '../utils/contract';

interface EthereumContextType {
  provider: ethers.BrowserProvider | null;
  signer: ethers.Signer | null;
  contract: ethers.Contract | null;
  account: string | null;
  connectWallet: () => Promise<void>;
  isConnected: boolean;
}

const EthereumContext = createContext<EthereumContextType | undefined>(undefined);

export const EthereumProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [contract, setContract] = useState<ethers.Contract | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const web3Provider = new ethers.BrowserProvider(window.ethereum);
        const web3Signer = await web3Provider.getSigner();
        const userAccount = await web3Signer.getAddress();
        
        const digiMandiContract = new ethers.Contract(CONTRACT_ADDRESS, DIGIMANDI_ABI, web3Signer);
        
        setProvider(web3Provider);
        setSigner(web3Signer);
        setContract(digiMandiContract);
        setAccount(userAccount);
        setIsConnected(true);
      } catch (error) {
        console.error('Error connecting wallet:', error);
      }
    } else {
      alert('Please install MetaMask!');
    }
  };

  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length > 0) {
          connectWallet();
        } else {
          setIsConnected(false);
          setAccount(null);
        }
      });
    }
  }, []);

  return (
    <EthereumContext.Provider value={{
      provider,
      signer,
      contract,
      account,
      connectWallet,
      isConnected
    }}>
      {children}
    </EthereumContext.Provider>
  );
};

export const useEthereum = () => {
  const context = useContext(EthereumContext);
  if (context === undefined) {
    throw new Error('useEthereum must be used within an EthereumProvider');
  }
  return context;
};
