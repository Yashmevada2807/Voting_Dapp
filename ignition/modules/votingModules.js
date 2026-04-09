import { buildModule } from "@nomicfoundation/hardhat-ignition/modules"

export default buildModule("votingModule", (m) => {
    const electionVoting = m.contract("ElectionVoting",[]);

    return {electionVoting}
})