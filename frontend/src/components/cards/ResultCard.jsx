export default function ResultCard(props) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h3 className="text-lg font-bold">Winner: {props.winnerName}</h3>
      <p className="text-gray-500">Party: {props.winnerPartyName}</p>
      <p className="text-green-600 font-semibold mt-2">Votes: {props.maxVote}</p>
    </div>
  );
}
