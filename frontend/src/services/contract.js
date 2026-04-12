import {ethers} from "ethers"

import {contractABI} from "../ContractsABI&address/contractABI"
import {contractAddress} from "../ContractsABI&address/contractAddress"

export const getContract = async (useSigner = false) => {
    if(!window.ethereum) throw new Error("Metamask not found");
    const provider = new ethers.BrowserProvider(window.ethereum);
    
    if(useSigner){
        const signer = await provider.getSigner();
        return new ethers.Contract(contractAddress, contractABI, signer);
    }
    
    return new ethers.Contract(contractAddress, contractABI, provider);
}

export const getUserAddress = async () => {
    if(!window.ethereum) throw new Error("Metamask not found");

    const provider = new ethers.BrowserProvider(window.ethereum)
    const signer = await provider.getSigner()

    return await signer.getAddress();
}