import { defineConfig } from "hardhat/config";
import hardhatToolboxViemPlugins from "@nomicfoundation/hardhat-toolbox-viem"
import "dotenv/config"
import { localhost, sepolia } from "viem/chains";

export default defineConfig({
  plugins:[hardhatToolboxViemPlugins],
  solidity: {
    version: "0.8.28",
  },
  networks:{
    localhost:{
      type: "http",
      url:"http://127.0.0.1:8545",
      chainId: 31337
    },
    sepolia:{
      type: "http",
      url: process.env.ALCHEMY_API_URL || "",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : []
    }
  }
});
