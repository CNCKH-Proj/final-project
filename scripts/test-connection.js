const { ethers } = require("hardhat");

async function main() {
  console.log("🔌 Testing Tenderly Connection...\n");

  try {
    // Test basic connection
    const provider = ethers.provider;

    // Get network info
    const network = await provider.getNetwork();
    console.log("🌐 Network Info:");
    console.log("   Name:", network.name);
    console.log("   ChainId:", network.chainId.toString());
    console.log("   ENS Address:", network.ensAddress);

    // Get block number
    const blockNumber = await provider.getBlockNumber();
    console.log("   Current Block:", blockNumber);

    // Get accounts
    const accounts = await ethers.getSigners();
    console.log("\n👥 Available Accounts:", accounts.length);

    accounts.forEach((account, index) => {
      console.log(`   ${index}: ${account.address}`);
    });

    // Check balances
    console.log("\n💰 Account Balances:");
    for (let i = 0; i < Math.min(accounts.length, 5); i++) {
      const balance = await provider.getBalance(accounts[i].address);
      console.log(`   ${i}: ${ethers.formatEther(balance)} ETH`);
    }

    // Test contract connection
    console.log("\n📄 Testing Contract Connection...");
    const contractAddress =
      process.env.CONTRACT_ADDRESS ||
      "0x9F4b1bD0be87ef69324c10b822ad6d6E89020d5D";
    const DigiMandi = await ethers.getContractFactory("DigiMandi");
    const contract = await DigiMandi.attach(contractAddress);

    const owner = await contract.owner();
    console.log("   ✅ Contract Owner:", owner);

    const listingCount = await contract.listingCounter();
    console.log("   ✅ Listing Counter:", listingCount.toString());

    console.log("\n🎉 Connection test successful!");
  } catch (error) {
    console.error("❌ Connection test failed:", error.message);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Script failed:", error);
    process.exit(1);
  });
