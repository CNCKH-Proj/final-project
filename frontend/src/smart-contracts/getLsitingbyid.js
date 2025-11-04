import { ethers } from 'ethers'; 
// Assuming 'contract' is your initialized Ethers.js contract object
import {contract, signer} from './SmartContract';




async function fetchFarmerActiveListingsWithDetails() {
    try {
        // 1. Get the array of Listing IDs
        const addy = await signer.getAddress();
        const listingIDs = await contract.getActiveListingsByFarmer(addy);
        
        console.log(`Found ${listingIDs.length} active listing IDs.`);

        const detailedListings = [];
        
        // 2. Loop through each ID and fetch the full struct details
        for (const id of listingIDs) {
            
            // Call the auto-generated 'listings' getter function
            const rawDetails = await contract.listings(id);

            // --- 🔑 FIX: Destructure and Clean the Data ---
            // Ethers.js returns a Result object that acts like an array. 
            // We use destructuring to safely pull out the values by their position.
            const [
                listingId, 
                farmerAddress, 
                cropType, 
                quantity, 
                qualityScore, 
                minBid, 
                duration, 
                listingType, 
                mspFallback, 
                ipfsHash,
                status,
                highestBid,
                highestBidder
                // IMPORTANT: Ensure this list matches the order and count of your struct fields!
            ] = rawDetails;

            // Convert BigInts (for large numbers like uint256) to standard strings for safety
            const listingObject = {
                id: listingId.toString(), 
                farmer: farmerAddress,
                cropType: cropType,
                quantity: quantity.toString(),
                qualityScore: qualityScore.toString(),
                minBid: ethers.formatEther(minBid), // Format price fields from Wei to Ether
                duration: duration.toString(),
                listingType: listingType.toString(), // ListingType will be a number (0, 1, 2, etc.)
                mspFallback: mspFallback,
                ipfsHash: ipfsHash,
                status: status.toString(),
                highestBid: ethers.formatEther(highestBid),
                highestBidder: highestBidder
            };
            
            detailedListings.push(listingObject);
        }

        return detailedListings;
    } catch (error) {
        console.error("Critical error in fetchFarmerActiveListingsWithDetails:", error);
        // Return an empty array or handle the error gracefully in your component
        return []; 
    }
}

export default fetchFarmerActiveListingsWithDetails;