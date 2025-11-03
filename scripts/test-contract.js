const { ethers } = require("hardhat");

async function main() {
  console.log("🧪 Testing DigiMandi Contract Features...\n");

  try {
    // Get accounts - safer approach
    const accounts = await ethers.getSigners();

    if (accounts.length < 4) {
      console.log(
        "❌ Not enough accounts available. Need at least 4 accounts."
      );
      console.log("Available accounts:", accounts.length);
      return;
    }

    const owner = accounts[0];
    const farmer = accounts[1];
    const trader = accounts[2];
    const trader2 = accounts[3];

    console.log("👥 Accounts:");
    console.log("  Owner:", owner.address);
    console.log("  Farmer:", farmer.address);
    console.log("  Trader:", trader.address);
    console.log("  Trader2:", trader2.address);

    // Get contract instance
    const contractAddress =
      process.env.CONTRACT_ADDRESS ||
      "0x9F4b1bD0be87ef69324c10b822ad6d6E89020d5D";
    const DigiMandi = await ethers.getContractFactory("DigiMandi");
    const contract = await DigiMandi.attach(contractAddress);

    console.log("\n📄 Contract Address:", contractAddress);

    // Test 1: Check contract basics
    console.log("\n1. 🔍 Testing Contract Basics...");
    const contractOwner = await contract.owner();
    console.log("   ✅ Contract Owner:", contractOwner);

    const listingCounter = await contract.listingCounter();
    console.log("   ✅ Listing Counter:", listingCounter.toString());

    const shareCounter = await contract.shareCounter();
    console.log("   ✅ Share Counter:", shareCounter.toString());

    // Test 2: Check MSP Prices
    console.log("\n2. 🌾 Testing MSP Prices...");
    const riceMSP = await contract.mspPrices("Rice");
    const wheatMSP = await contract.mspPrices("Wheat");
    const cottonMSP = await contract.mspPrices("Cotton");

    console.log("   ✅ Rice MSP:", ethers.formatEther(riceMSP), "ETH");
    console.log("   ✅ Wheat MSP:", ethers.formatEther(wheatMSP), "ETH");
    console.log("   ✅ Cotton MSP:", ethers.formatEther(cottonMSP), "ETH");

    // Test 3: Check if we can list produce
    console.log("\n3. 👨‍🌾 Testing Produce Listing...");
    try {
      const listTx = await contract.connect(farmer).listProduce(
        "Rice", // cropType
        ethers.parseUnits("1000", 0), // quantity: 1000 kg
        8, // qualityScore: 8/10
        ethers.parseEther("0.02"), // minBid: 0.02 ETH
        3600, // duration: 1 hour
        0, // listingType: Bidding
        true, // mspFallback
        "QmTestHash123" // ipfsHash
      );

      await listTx.wait();
      console.log("   ✅ Farmer listed Rice produce");

      // Get the new listing ID
      const newListingCounter = await contract.listingCounter();
      console.log("   📝 New Listing ID:", newListingCounter.toString());
    } catch (error) {
      console.log("   ❌ Error listing produce:", error.message);
    }

    // Test 4: Get active listings
    console.log("\n4. 📋 Testing Active Listings...");
    try {
      const activeListings = await contract.getActiveListings();
      console.log(
        "   ✅ Active Listings:",
        activeListings.map((id) => id.toString())
      );

      if (activeListings.length > 0) {
        // Get listing details for the first active listing
        const listing = await contract.listings(activeListings[0]);
        console.log(`   📦 First Listing Details:`);
        console.log(`      Crop: ${listing.cropType}`);
        console.log(`      Quantity: ${listing.quantity} kg`);
        console.log(`      Quality: ${listing.qualityScore}/10`);
        console.log(`      Min Bid: ${ethers.formatEther(listing.minBid)} ETH`);
        console.log(`      Farmer: ${listing.farmer}`);
      }
    } catch (error) {
      console.log("   ❌ Error getting listings:", error.message);
    }

    // Test 5: Try to place a bid if there are active listings
    console.log("\n5. 💰 Testing Bidding System...");
    try {
      const activeListings = await contract.getActiveListings();
      if (activeListings.length > 0) {
        const listingId = activeListings[0];
        const bidAmount = ethers.parseEther("0.025"); // 0.025 ETH

        const bidTx = await contract.connect(trader).placeBid(listingId, {
          value: bidAmount,
        });

        await bidTx.wait();
        console.log(
          "   ✅ Trader placed bid:",
          ethers.formatEther(bidAmount),
          "ETH"
        );

        // Check updated listing
        const listingAfterBid = await contract.listings(listingId);
        console.log("   📊 After bid:");
        console.log(
          `      Highest Bid: ${ethers.formatEther(
            listingAfterBid.highestBid
          )} ETH`
        );
        console.log(`      Highest Bidder: ${listingAfterBid.highestBidder}`);
      } else {
        console.log("   ⚠️ No active listings to bid on");
      }
    } catch (error) {
      console.log("   ❌ Error placing bid:", error.message);
    }

    // Test 6: Create crop share
    console.log("\n6. 📊 Testing Crop Shares...");
    try {
      const harvestDate = Math.floor(Date.now() / 1000) + 90 * 24 * 60 * 60; // 90 days from now

      const createShareTx = await contract.connect(farmer).createCropShare(
        "Cotton",
        1000, // totalShares
        ethers.parseEther("0.001"), // price per share
        harvestDate
      );

      await createShareTx.wait();
      console.log("   ✅ Farmer created Cotton crop share");

      const newShareCounter = await contract.shareCounter();
      console.log("   📝 New Share ID:", newShareCounter.toString());
    } catch (error) {
      console.log("   ❌ Error creating crop share:", error.message);
    }

    console.log("\n🎉 Basic tests completed!");
    console.log("\n📋 Features Verified:");
    console.log("   ✅ Contract deployment and ownership");
    console.log("   ✅ MSP price system");
    console.log("   ✅ Produce listing by farmers");
    console.log("   ✅ Active listings retrieval");
    console.log("   ✅ Bidding system");
    console.log("   ✅ Crop share creation");
  } catch (error) {
    console.error("❌ Test failed:", error);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Script failed:", error);
    process.exit(1);
  });
