import { useState } from "react";
import ResultCard from "../components/cards/ResultCard";
import { getContract } from "../services/contract";

export default function Results() {
  const [winner, setWinner] = useState(null); // Changed to null for easier conditional rendering
  const [inputField, setinputField] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFetchResult = async (e) => {
    e.preventDefault(); // Prevent page refresh if using a form
    if (!inputField) return alert("Please enter an Election ID");

    setLoading(true);
    try {
      const contract = await getContract();
      
      // Call the contract with the ID from the input field
      const getWinner = await contract.getResult(inputField);

      // Map the return values (maxVote, winnerPartyName, winnerName)
      setWinner({
        maxVote: getWinner[0].toString(),
        winnerPartyName: getWinner[1],
        winnerName: getWinner[2]
      });

    } catch (error) {
      console.error("Error fetching result:", error);
      alert(error.reason || "Election not found or still active.");
      setWinner(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Check Election Results</h2>
      
      {/* Input Group */}
      <div className="flex gap-2 mb-8">
        <input
          type="number"
          placeholder="Enter Election ID (e.g. 1)"
          className="border p-2 rounded w-full text-black"
          value={inputField}
          onChange={(e) => setinputField(e.target.value)}
        />
        <button 
          onClick={handleFetchResult}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Searching..." : "Get Winner"}
        </button>
      </div>

      {/* Result Display */}
      <div className="grid gap-6">
        {winner ? (
          <ResultCard {...winner}
            // winnerName={winner.winnerName} 
            // partyName={winner.winnerPartyName} 
            // voteCount={winner.maxVote} 
          />
        ) : (
          <p className="text-gray-500 italic">Enter an ID and click the button to see the winner.</p>
        )}
      </div>
    </div>
  );
}