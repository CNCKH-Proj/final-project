import { ethers } from 'ethers';
import DIGI_MANDI_ARTIFACT from '../artifacts/contracts/DigiMandi.sol/DigiMandi.json';

// Use the .abi property of the imported artifact object
const DIGI_MANDI_ABI = DIGI_MANDI_ARTIFACT.abi;// --- YOUR CONTRACT DETAILS ---
const CONTRACT_ADDRESS = '0x5FbDB2315678afecb367f032d93F642f64180aa3'; 
// --- CONNECTION SETUP ---
// A Provider is the read-only connection to the blockchain node.
// If the user has MetaMask installed:
const provider = new ethers.BrowserProvider(window.ethereum); 
const signer = await provider.getSigner();
// If you want to read without a wallet connected (e.g., public data):
// const provider = new ethers.JsonRpcProvider('YOUR_RPC_URL_HERE'); // e.g., an Alchemy or Infura URL

// This Contract object allows you to call all your contract methods
const contract = new ethers.Contract(CONTRACT_ADDRESS, DIGI_MANDI_ABI, provider);
const contract_write = new ethers.Contract(CONTRACT_ADDRESS, DIGI_MANDI_ABI, signer);

export {contract, contract_write, provider, signer};