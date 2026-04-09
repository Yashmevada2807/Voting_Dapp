export default function CandidateCard() {
  return (
    <div className="bg-white p-5 rounded-2xl shadow hover:scale-105 transition">
      <h3 className="text-lg font-bold">Candidate</h3>
      <p className="text-gray-500">Party Name</p>
      <button className="mt-4 w-full bg-green-500 text-white py-2 rounded">Vote</button>
    </div>
  );
}