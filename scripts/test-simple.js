const { ethers } = require("hardhat");

async function main() {
  console.log("🧪 Simple Contract Test\n");

  try {
    // Get first account
    const [account] = await ethers.getSigners();
    console.log("👤 Using account:", account.address);

    // Connect to contract
    const contractAddress = "0x9F4b1bD0be87ef69324c10b822ad6d6E89020d5D";
    const DigiMandi = await ethers.getContractFactory("DigiMandi");
    const contract = await DigiMandi.attach(contractAddress);

    console.log("📄 Contract:", contractAddress);

    // Test 1: Read basic info
    console.log("\n1. 📊 Reading Contract Info...");
    const owner = await contract.owner();
    const listingCount = await contract.listingCounter();
    const shareCount = await contract.shareCounter();

    console.log("   ✅ Owner:", owner);
    console.log("   ✅ Total Listings:", listingCount.toString());
    console.log("   ✅ Total Shares:", shareCount.toString());

    // Test 2: Read MSP prices
    console.log("\n2. 🌾 Reading MSP Prices...");
    const crops = ["Rice", "Wheat", "Cotton"];
    for (const crop of crops) {
      try {
        const price = await contract.mspPrices(crop);
        console.log(`   ✅ ${crop}: ${ethers.formatEther(price)} ETH`);
      } catch (error) {
        console.log(`   ❌ ${crop}: Error reading price`);
      }
    }

    // Test 3: List a product
    console.log("\n3. 👨‍🌾 Listing Produce...");
    try {
      const tx = await contract.listProduce(
        "TestWheat",
        ethers.parseUnits("100", 0), // 100 kg
        7, // quality 7/10
        ethers.parseEther("0.01"), // min bid 0.01 ETH
        3600, // 1 hour
        0, // Bidding type
        true, // MSP fallback
        "QmTestHash" // IPFS hash
      );

      await tx.wait();
      console.log("   ✅ Successfully listed produce");

      // Check new listing count
      const newListingCount = await contract.listingCounter();
      console.log("   📈 New listing count:", newListingCount.toString());
    } catch (error) {
      console.log("   ❌ Error listing produce:", error.message);
    }

    // Test 4: Check active listings
    console.log("\n4. 📋 Checking Active Listings...");
    try {
      const activeListings = await contract.getActiveListings();
      console.log(
        "   ✅ Active listings:",
        activeListings.map((id) => id.toString())
      );

      if (activeListings.length > 0) {
        for (const id of activeListings) {
          const listing = await contract.listings(id);
          console.log(
            `   📦 Listing ${id}: ${listing.cropType} - ${listing.quantity}kg`
          );
        }
      }
    } catch (error) {
      console.log("   ❌ Error getting listings:", error.message);
    }

    console.log("\n🎉 Simple test completed!");
  } catch (error) {
    console.error("❌ Test failed:", error.message);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Script failed:", error);
    process.exit(1);
  });
