require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: {
    version: "0.8.19",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    tenderly: {
      url: process.env.TENDERLY_RPC_URL,
      accounts: [
        process.env.PRIVATE_KEY_OWNER,
        process.env.PRIVATE_KEY_FARMER,
        process.env.PRIVATE_KEY_TRADER,
        process.env.PRIVATE_KEY_TRADER2,
      ],
      chainId: 73571,
      gas: 2100000,
      gasPrice: 30000000000,
    },

    localhost: {
      url: process.env.LOCALHOST,
      accounts: [
        process.env.PRIVATE_KEY_OWNER,
        process.env.PRIVATE_KEY_FARMER,
        process.env.PRIVATE_KEY_TRADER,
        process.env.PRIVATE_KEY_TRADER2,
      ],
      chainId: 31337,
      gas: 2100000,
      gasPrice: 30000000000,
    },
  },
  paths: {
    artifacts: "./frontend/src/artifacts",
  },
};
