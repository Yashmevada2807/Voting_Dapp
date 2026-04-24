import ElectionCard from "../components/cards/ElectionCard";
import { getContract } from "../services/contract";
import { useEffect, useState } from "react";``

export default function Dashboard() {

  const [electionId, setElectionId] = useState([])

  useEffect(() => {

    const loadData = async () => {
      const contract = await getContract();
      try {
        const fetchElectionCount = await contract.electionCount()
        let ids = []
        for(let i=1; i<= Number(fetchElectionCount); i++){
          ids.push(i)
        }
        setElectionId(ids)
      } catch (error) {
        if (error.reason) {
          console.error(`Rejected: ${error.reason}`)
        } else {
          console.error("cannot fetch Election data")
        }
      }
    }
    loadData()
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Election Dashboard</h1>
      
      {electionId.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {electionId.map((id) => (
            <ElectionCard key={id} electionId={id} />
          ))}
        </div>
      ) : (
        <div className="bg-gray-100 p-10 rounded-xl text-center text-gray-500">
          No elections have been created yet.
        </div>
      )}
    </div>
  );
}