// import { ethers } from 'ethers';

export const DIGIMANDI_ABI = [
  "function listProduce(string,uint256,uint256,uint256,uint256,uint8,bool,string) returns (uint256)",
  "function placeBid(uint256) payable",
  "function finalizeBidding(uint256)",
  "function createCropShare(string,uint256,uint256,uint256) returns (uint256)",
  "function buyCropShares(uint256,uint256) payable",
  "function addQualityCertificate(uint256,string)",
  "function getActiveListings() view returns (uint256[])",
  "function getUserShares(address) view returns (uint256[],uint256[])",
  "function listings(uint256) view returns (uint256,address,string,uint256,uint256,uint256,uint256,uint8,uint8,address,uint256,bool,string)",
  "function cropShares(uint256) view returns (uint256,address,string,uint256,uint256,uint256,uint256,bool)",
  "function mspPrices(string) view returns (uint256)",
  "function owner() view returns (address)",
  "function listingCounter() view returns (uint256)",
  "function shareCounter() view returns (uint256)",
  "event ProduceListed(uint256 indexed, address indexed, string, uint256)",
  "event BidPlaced(uint256 indexed, address indexed, uint256)",
  "event ListingSold(uint256 indexed, address indexed, uint256)",
  "event CropShareCreated(uint256 indexed, address indexed, string)",
  "event SharePurchased(uint256 indexed, address indexed, uint256)"
];

export const CONTRACT_ADDRESS = "0x9F4b1bD0be87ef69324c10b822ad6d6E89020d5D";

export const ListingType = {
  Bidding: 0,
  Contract: 1,
  CropShare: 2
};

export const ListingStatus = {
  Active: 0,
  Sold: 1,
  Cancelled: 2
};
