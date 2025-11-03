const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Deploying DigiMandi to Tenderly Virtual Mainnet...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(balance), "ETH");

  // Check network
  const network = await ethers.provider.getNetwork();
  console.log("🌐 Network chainId:", network.chainId);

  // Deploy the contract
  console.log("📦 Deploying DigiMandi contract...");
  const DigiMandi = await ethers.getContractFactory("DigiMandi");
  const digiMandi = await DigiMandi.deploy({gasLimit:6000000});

  await digiMandi.waitForDeployment();
  const address = await digiMandi.getAddress();

  console.log("✅ DigiMandi deployed to:", address);

  // Set up initial MSP prices
  console.log("⚙️ Setting up MSP prices...");

  // Using smaller values for testing in wei
  const ricePrice = ethers.parseEther("0.00002"); // Adjust for testing
  const wheatPrice = ethers.parseEther("0.000018");
  const cottonPrice = ethers.parseEther("0.00006");

  const tx1 = await digiMandi.setMSP("Rice", ricePrice);
  await tx1.wait();

  const tx2 = await digiMandi.setMSP("Wheat", wheatPrice);
  await tx2.wait();

  const tx3 = await digiMandi.setMSP("Cotton", cottonPrice);
  await tx3.wait();

  console.log("✅ MSP prices set successfully!");

  // Try to verify on Tenderly
  try {
    console.log("🔍 Verifying contract on Tenderly...");
    await hre.tenderly.verify({
      name: "DigiMandi",
      address: address,
    });
    console.log("✅ Contract verified on Tenderly!");
  } catch (error) {
    console.log("⚠️ Contract verification skipped:", error.message);
  }

  console.log("🎉 Deployment completed!");
  console.log("📊 Contract address:", address);
  console.log("👤 Deployer address:", deployer.address);

  // Generate frontend configuration
  const deploymentInfo = {
    contractAddress: address,
    deployer: deployer.address,
    network: "tenderly-virtual-mainnet",
    rpcUrl: process.env.TENDERLY_RPC_URL,
    chainId: 1,
    timestamp: new Date().toISOString(),
  };

  console.log("\n💫 Frontend Configuration:");
  console.log("VITE_CONTRACT_ADDRESS=" + address);
  console.log("VITE_TENDERLY_RPC_URL=" + process.env.TENDERLY_RPC_URL);
  console.log("VITE_TENDERLY_CHAIN_ID=1");

  // Save to file for easy reference
  const fs = require("fs");
  fs.writeFileSync(
    "deployment-info.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("\n📁 Deployment info saved to deployment-info.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
