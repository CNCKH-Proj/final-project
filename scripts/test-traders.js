const { ethers } = require("hardhat");

async function main() {
  console.log("👨‍💼 Testing Trader Functions...\n");

  const accounts = await ethers.getSigners();
  const trader = accounts[2];
  const trader2 = accounts[3];

  console.log("Trader:", trader.address);
  console.log("Trader2:", trader2.address);

  const contractAddress = process.env.CONTRACT_ADDRESS;
  const DigiMandi = await ethers.getContractFactory("DigiMandi");
  const contract = await DigiMandi.attach(contractAddress);

  // Get active listings
  console.log("\n1. Checking Active Listings...");
  const activeListings = await contract.getActiveListings();
  console.log(
    "Active Listings:",
    activeListings.map((id) => id.toString())
  );

  // Bid on listings
  console.log("\n2. Bidding Competition...");
  for (const listingId of activeListings.slice(0, 2)) {
    // Bid on first 2 listings
    const listing = await contract.listings(listingId);
    console.log(`\n🎯 Listing ${listingId}: ${listing.cropType}`);

    // Trader 1 bids
    try {
      const bid1 = ethers.parseEther("0.035");
      const tx1 = await contract
        .connect(trader)
        .placeBid(listingId, { value: bid1 });
      await tx1.wait();
      console.log(`✅ Trader bid: ${ethers.formatEther(bid1)} ETH`);
    } catch (error) {
      console.log(`❌ Trader bid failed:`, error.message);
    }

    // Trader 2 bids higher
    try {
      const bid2 = ethers.parseEther("0.038");
      const tx2 = await contract
        .connect(trader2)
        .placeBid(listingId, { value: bid2 });
      await tx2.wait();
      console.log(`✅ Trader2 bid: ${ethers.formatEther(bid2)} ETH`);
    } catch (error) {
      console.log(`❌ Trader2 bid failed:`, error.message);
    }
  }

  // Buy crop shares
  console.log("\n3. Buying Crop Shares...");
  try {
    // Trader 1 buys shares
    const tx1 = await contract.connect(trader).buyCropShares(1, 100, {
      value: ethers.parseEther("0.2"), // 100 shares * 0.002 ETH
    });
    await tx1.wait();
    console.log("✅ Trader bought 100 shares");

    // Trader 2 buys shares
    const tx2 = await contract.connect(trader2).buyCropShares(1, 150, {
      value: ethers.parseEther("0.3"), // 150 shares * 0.002 ETH
    });
    await tx2.wait();
    console.log("✅ Trader2 bought 150 shares");
  } catch (error) {
    console.log("❌ Error buying shares:", error.message);
  }
}

main().catch(console.error);
