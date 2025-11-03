const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Deploying DigiMandi to Tenderly...");

  const network = await ethers.provider.getNetwork();
  console.log("🌐 Network chainId:", network.chainId.toString());

  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy the contract
  console.log("📦 Deploying DigiMandi contract...");
  const DigiMandi = await ethers.getContractFactory("DigiMandi");
  const digiMandi = await DigiMandi.deploy();

  await digiMandi.waitForDeployment();
  const address = await digiMandi.getAddress();

  console.log("✅ DigiMandi deployed to:", address);

  // Wait a moment for contract to be fully deployed
  console.log("⏳ Waiting for contract deployment to finalize...");
  await new Promise((resolve) => setTimeout(resolve, 5000));

  // Try to set MSP prices with error handling
  console.log("⚙️ Setting up MSP prices...");

  try {
    const ricePrice = ethers.parseEther("0.00002");
    const wheatPrice = ethers.parseEther("0.000018");
    const cottonPrice = ethers.parseEther("0.00006");

    // Check if setMSP function exists
    if (typeof digiMandi.setMSP === "function") {
      console.log("📝 Setting Rice MSP...");
      await digiMandi.setMSP("Rice", ricePrice);

      console.log("📝 Setting Wheat MSP...");
      await digiMandi.setMSP("Wheat", wheatPrice);

      console.log("📝 Setting Cotton MSP...");
      await digiMandi.setMSP("Cotton", cottonPrice);

      console.log("✅ MSP prices set successfully!");
    } else {
      console.log(
        "⚠️ setMSP function not found in contract ABI - skipping MSP setup"
      );
    }
  } catch (error) {
    console.log("⚠️ Could not set MSP prices:", error.message);
    console.log(
      "📋 This is not critical - contract is still deployed and functional"
    );
  }

  console.log("🎉 Deployment completed!");
  console.log("📊 Contract address:", address);
  console.log("👤 Deployer address:", deployer.address);

  console.log("\n💫 Frontend Configuration:");
  console.log("VITE_CONTRACT_ADDRESS=" + address);
  console.log("VITE_TENDERLY_RPC_URL=" + process.env.TENDERLY_RPC_URL);
  console.log("VITE_TENDERLY_CHAIN_ID=73571");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
