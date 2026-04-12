import { useEffect, useState } from "react";
import { getContract } from "../../services/contract";


export default function ElectionCard({ electionId }) {

  const [electionData, setElectionData] = useState(null)

  useEffect(() => {
    const loadDate = async () => {
      if (!electionId) return;

      try {
        const contract = await getContract()
        const elections = await contract.elections(electionId)

        if (Number(elections.id) !== 0) {
          setElectionData({
            id: Number(elections.id),
            name: elections.name,
            isActive: elections.isActive
          })
        }
      } catch (error) {
        console.error(`Error fetching Election #${electionId}:`, error);
      }
    }
    loadDate()
  }, [electionId])

  if (!electionId) return null

  if (!electionData) {
    return <div className="p-6 bg-gray-50 animate-pulse rounded-2xl h-40"></div>;
  }

  return (
    <div className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full">
          ID: {electionData.id}
        </span>
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${electionData.isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
          <span className="text-xs font-medium text-gray-600">
            {electionData.isActive ? "Live" : "Ended"}
          </span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {electionData.name}
      </h3>

      <p className="text-sm text-gray-500 mb-6">
        {electionData.isActive
          ? "Voting is currently open for this election."
          : "This election has concluded."}
      </p>

      {/* <button
        onClick={() => window.location.href = `/vote?id=${election.id}`}
        className={`w-full py-2.5 rounded-xl font-semibold transition-colors ${election.isActive
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
      >
        {election.isActive ? "View Candidates" : "View Results"}
      </button> */}
    </div>
  );
}