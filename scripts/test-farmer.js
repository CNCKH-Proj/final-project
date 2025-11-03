const { ethers } = require("hardhat");

async function main() {
  console.log("👨‍🌾 Testing Farmer Functions...\n");

  const accounts = await ethers.getSigners();
  const farmer = accounts[1];

  console.log("Farmer:", farmer.address);

  const contractAddress = process.env.CONTRACT_ADDRESS;
  const DigiMandi = await ethers.getContractFactory("DigiMandi");
  const contract = await DigiMandi.attach(contractAddress);

  // List different types of produce
  console.log("\n1. Listing Various Produce...");
  const listings = [
    {
      crop: "Premium Rice",
      quantity: 500,
      quality: 9,
      minBid: "0.03",
      type: 0,
    },
    {
      crop: "Organic Wheat",
      quantity: 300,
      quality: 8,
      minBid: "0.025",
      type: 1,
    }, // Contract type
    { crop: "Cotton", quantity: 200, quality: 7, minBid: "0.02", type: 0 },
  ];

  for (const listing of listings) {
    try {
      const tx = await contract.connect(farmer).listProduce(
        listing.crop,
        ethers.parseUnits(listing.quantity.toString(), 0),
        listing.quality,
        ethers.parseEther(listing.minBid),
        7200, // 2 hours
        listing.type, // Listing type
        true, // MSP fallback
        `Qm${listing.crop.replace(/\s+/g, "")}${Date.now()}`
      );

      await tx.wait();
      console.log(`✅ Listed ${listing.quantity}kg ${listing.crop}`);
    } catch (error) {
      console.log(`❌ Failed to list ${listing.crop}:`, error.message);
    }
  }

  // Create crop shares
  console.log("\n2. Creating Crop Shares...");
  try {
    const harvestDate = Math.floor(Date.now() / 1000) + 60 * 24 * 60 * 60; // 60 days

    const tx = await contract.connect(farmer).createCropShare(
      "Specialty Rice",
      500, // total shares
      ethers.parseEther("0.002"), // higher price
      harvestDate
    );

    await tx.wait();
    console.log("✅ Created Specialty Rice crop shares");
  } catch (error) {
    console.log("❌ Error creating crop share:", error.message);
  }
}

main().catch(console.error);
