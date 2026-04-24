import { useEffect, useState } from "react";
import { getContract } from "../../services/contract";


export default function ElectionCard({ electionId }) {

  const [electionData, setElectionData] = useState(null)

  useEffect(() => {
    const loadData = async () => {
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
    loadData()
  }, [electionId])

  const startElection = async (electionId) =>{
    if(!electionId) return;

    try {
      const contract = await getContract(true);
      const startElection = await contract.startElection(electionId)
      await startElection.wait()
      await loadData()

    } catch (error) {
      console.error("something went wrong election is not starting ")
    }
  }

  const stopElection = async (electionId) => {
    if(!electionId) return 

    try {
      const contract = await getContract(true);
      const stopElection = await contract.stopElection(electionId);
      await stopElection.wait()
      await loadData()

    } catch (error) {
      console.error("something went wrong election is not stopping")
    }
  }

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
            {electionData.isActive ? "Live" : "Not Live"}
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

      <button
      onClick={() => 
        electionData.isActive
        ? stopElection(electionData.id)
        : startElection(electionData.id)
      }
      className={`${electionData.isActive ? "px-2 py-1 bg-red-500 rounded-md text-gray-100 font-medium" : "px-2 py-1 bg-green-500 rounded-md text-gray-100 font-medium"}`}
      >
        {electionData.isActive ? "Stop Election": "Start Election"}
      </button>
    </div>
  );
}