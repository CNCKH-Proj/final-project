const { ethers } = require("hardhat");

async function main() {
  console.log("🎭 Testing with Role-Based Accounts...\n");

  try {
    // Get all configured accounts
    const accounts = await ethers.getSigners();

    if (accounts.length < 4) {
      console.log("❌ Not enough accounts configured. Need 4 accounts.");
      return;
    } // Assign roles

    const [owner, farmer, trader, trader2] = accounts;

    console.log("🎭 Role Assignment:");
    console.log("   👑 Owner:   ", owner.address);
    console.log("   👨‍🌾 Farmer:  ", farmer.address);
    console.log("   👨‍💼 Trader:  ", trader.address);
    console.log("   👨‍💼 Trader2: ", trader2.address); // Connect to contract

    const contractAddress =
      process.env.CONTRACT_ADDRESS ||
      "0x9F4b1bD0be87ef69324c10b822ad6d6E89020d5D";
    const DigiMandi = await ethers.getContractFactory("DigiMandi");
    const contract = await DigiMandi.attach(contractAddress);

    console.log("\n📄 Contract:", contractAddress); // Test 1: Owner sets MSP prices

    console.log("\n1. 👑 Owner Setting MSP Prices...");
    try {
      const mspPrices = {
        Rice: "0.00002",
        Wheat: "0.000018",
        Cotton: "0.00006",
      };

      for (const [crop, price] of Object.entries(mspPrices)) {
        const tx = await contract
          .connect(owner)
          .setMSP(crop, ethers.parseEther(price));
        await tx.wait();
        console.log(`   ✅ Set ${crop} MSP: ${price} ETH`);
      }
    } catch (error) {
      console.log("   ❌ Error setting MSP:", error.message);
    } // Test 2: Farmer lists multiple produce

    console.log("\n2. 👨‍🌾 Farmer Listing Produce...");
    const produceListings = [
      { crop: "Rice", quantity: 1000, quality: 8, minBid: "0.02" },
      { crop: "Wheat", quantity: 800, quality: 7, minBid: "0.015" },
      { crop: "Cotton", quantity: 500, quality: 9, minBid: "0.03" },
    ];

    for (const produce of produceListings) {
      try {
        const tx = await contract.connect(farmer).listProduce(
          produce.crop,
          ethers.parseUnits(produce.quantity.toString(), 0),
          produce.quality,
          ethers.parseEther(produce.minBid),
          3600, // 1 hour
          0, // Bidding
          true, // MSP fallback
          `Qm${produce.crop}Hash${Date.now()}`
        );

        await tx.wait();
        console.log(
          `   ✅ Listed ${produce.quantity}kg ${produce.crop} (Min: ${produce.minBid} ETH)`
        );
      } catch (error) {
        console.log(`   ❌ Failed to list ${produce.crop}:`, error.message);
      }
    } // Test 3: Create crop shares

    console.log("\n3. 👨‍🌾 Farmer Creating Crop Shares...");
    try {
      const harvestDate = Math.floor(Date.now() / 1000) + 90 * 24 * 60 * 60; // 90 days

      const tx = await contract.connect(farmer).createCropShare(
        "Organic Rice",
        1000, // total shares
        ethers.parseEther("0.001"), // price per share
        harvestDate
      );

      await tx.wait();
      console.log(
        "   ✅ Created Organic Rice crop share (1000 shares @ 0.001 ETH each)"
      );
    } catch (error) {
      console.log("   ❌ Error creating crop share:", error.message);
    } // Test 4: Traders bid on listings

    console.log(
      "\n4. 👨‍💼 Traders Bidding on Listings (Incremented by 0.01 ETH)..."
    );
    try {
      const activeListings = await contract.getActiveListings();
      console.log(
        "   📋 Active Listings:",
        activeListings.map((id) => id.toString())
      );

      if (activeListings.length > 0) {
        const listingId = activeListings[0];
        let listing = await contract.listings(listingId); // Use 'let' to update

        // Define the bid increment
        const bidIncrement = ethers.parseEther("0.01");

        console.log(
          `   🎯 Bidding on Listing ${listingId}: ${listing.cropType}`
        );
        console.log(
          `      Current Min Bid: ${ethers.formatEther(listing.minBid)} ETH`
        );

        // --- Trader 1 bids ---
        // New bid is max(currentHighestBid, minBid) + bidIncrement
        const currentHighestBid =
          listing.highestBid > 0 ? listing.highestBid : listing.minBid;
        const bid1 = currentHighestBid + bidIncrement;

        const tx1 = await contract
          .connect(trader)
          .placeBid(listingId, { value: bid1 });
        await tx1.wait();
        console.log(`   ✅ Trader bid: ${ethers.formatEther(bid1)} ETH`); // --- Trader 2 bids higher ---

        // Fetch updated listing data to get the new highest bid
        listing = await contract.listings(listingId);

        // New bid is currentHighestBid + bidIncrement
        const bid2 = listing.highestBid + bidIncrement;

        const tx2 = await contract
          .connect(trader2)
          .placeBid(listingId, { value: bid2 });
        await tx2.wait();
        console.log(`   ✅ Trader2 bid: ${ethers.formatEther(bid2)} ETH`); // Check final bid

        const updatedListing = await contract.listings(listingId);
        console.log(
          `   🏆 Highest Bid: ${ethers.formatEther(
            updatedListing.highestBid
          )} ETH`
        );
        console.log(`   👑 Highest Bidder: ${updatedListing.highestBidder}`);
      }
    } catch (error) {
      console.log("   ❌ Error in bidding:", error.message);
    } // Test 5: Traders buy crop shares

    console.log("\n5. 👨‍💼 Traders Buying Crop Shares...");
    try {
      const sharePurchases = [
        { trader: trader, shares: 200 },
        { trader: trader2, shares: 150 },
        { trader: trader, shares: 100 }, // Same trader buys more
      ];

      for (const purchase of sharePurchases) {
        const sharePrice = ethers.parseEther("0.001");
        const totalCost = sharePrice * BigInt(purchase.shares);

        const tx = await contract
          .connect(purchase.trader)
          .buyCropShares(1, purchase.shares, {
            value: totalCost,
          });

        await tx.wait();
        console.log(
          `   ✅ ${purchase.trader === trader ? "Trader" : "Trader2"} bought ${
            purchase.shares
          } shares`
        );
      }
    } catch (error) {
      console.log("   ❌ Error buying shares:", error.message);
    } // Test 6: Check final state

    console.log("\n6. 📊 Final Contract State...");
    try {
      // Listings
      const activeListings = await contract.getActiveListings();
      console.log("   🛒 Active Listings:", activeListings.length); // Crop shares

      const shareCounter = await contract.shareCounter();
      console.log("   📈 Total Crop Shares:", shareCounter.toString()); // MSP prices

      console.log("   🌾 Current MSP Prices:");
      const crops = ["Rice", "Wheat", "Cotton"];
      for (const crop of crops) {
        const price = await contract.mspPrices(crop);
        console.log(`      ${crop}: ${ethers.formatEther(price)} ETH`);
      } // Balances

      console.log("   💰 Final Balances:");
      const roles = [
        { name: "Owner", account: owner },
        { name: "Farmer", account: farmer },
        { name: "Trader", account: trader },
        { name: "Trader2", account: trader2 },
      ];

      for (const role of roles) {
        const balance = await ethers.provider.getBalance(role.account.address);
        console.log(`      ${role.name}: ${ethers.formatEther(balance)} ETH`);
      }
    } catch (error) {
      console.log("   ❌ Error checking final state:", error.message);
    }

    console.log("\n🎉 Role-based testing completed!");
    console.log("\n📋 All Features Tested:");
    console.log("   ✅ Owner: MSP price management");
    console.log("   ✅ Farmer: Produce listing + Crop share creation");
    console.log("   ✅ Traders: Bidding (Incremented) + Share purchasing");
    console.log("   ✅ Contract: State management and financial flows");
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
