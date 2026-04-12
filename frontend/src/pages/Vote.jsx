import { useEffect, useState } from "react";
import CandidateCard from "../components/cards/CandidateCard";
import { getContract } from "../services/contract";

export default function Vote() {

  const [electionId, setElectionId] = useState("")
  const [searchId, setSearchId] = useState("")
  const handleSearch = async () => {
    setSearchId(electionId)
  }

  return (
    <div className="p-6 ">
      <div className="flex gap-4 mb-8 max-w-md">
        <input
          className="border p-2 rounded w-full"
          onChange={(e) => setElectionId(e.target.value)}
          type="text"
          placeholder="Enter Election Id (e.g. 1)"
        />
        <button 
          onClick={handleSearch}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {searchId ? (
        <div className="grid md:grid-cols-3 gap-6">
          <CandidateCard electionId={searchId} />
        </div>
      ) : (
        <p className="text-gray-500 italic">Please enter an Election ID to view candidates.</p>
      )}
    </div>
  );
}