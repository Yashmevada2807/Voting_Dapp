import { useEffect, useState } from "react";
import { getContract, getUserAddress } from "../../services/contract";

export default function CandidateCard({ electionId }) {
  const [fetchCandidates, setfetchCandidates] = useState([]);
  const [voterStatus, setvoterStatus] = useState(false);

  useEffect(() => {

    const loadData = async () => {
      if (!electionId) return;
      const contract = await getContract();
      try {
        const candidateCount = await contract.candidateCount(electionId)
        let tempArray = [];

        for (let i = 1; i <= Number(candidateCount); i++) {
          const candidates = await contract.candidates(electionId, i);
          tempArray.push({
            id: Number(candidates.id),
            partyName: candidates.partyName,
            name: candidates.name, 
            votingCount: Number(candidates.votingCount)
          })
        }
        setfetchCandidates(tempArray);

        const getAddress = await getUserAddress()
        const alreadyVoted = await contract.hasVoted(electionId, getAddress )
        setvoterStatus(alreadyVoted)
      } catch (error) {
        if (error.reason) {
          alert(`Rejected: ${error.reason}`);
        } else {
          alert("Transaction failed. the election does not exist");
        }
      }
    }
    loadData();
  },[electionId])

  const handleVote = async (electionId, candidateId) => {
    const contract = await getContract(true)
    try {
      const voteCandidate = await contract.voteCandidate(electionId, candidateId);

      await voteCandidate.wait()
      setvoterStatus(true)

    } catch (error) {
      if(error.reason){
        alert(`Rejected: ${error.reason}`);
      }else{
        alert("Transaction failed");
      }
    }
  }


  return (
    <div className="grid gap-4">
    {
      fetchCandidates.map((c) => (
        <div key={c.id} className="bg-white p-5 rounded-2xl shadow hover:scale-105 transition">
          <h3 className="text-lg font-bold">Candidate:{c.name}</h3>
          <p className="text-gray-500">Party Name:{c.partyName}</p>
          <button
          disabled={voterStatus} 
          onClick={() => handleVote(electionId, c.id)} 
          className={`mt-4 w-full  text-white py-2 rounded ${voterStatus ? `bg-gray-400 cursor-not-allowed`: `bg-green-500`}`}>
            {voterStatus ? "vote already done" : "vote"}
          </button>
        </div>
      ))
    }
    </div>
  );
}