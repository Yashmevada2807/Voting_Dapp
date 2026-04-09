import CandidateCard from "../components/cards/CandidateCard";

export default function Vote() {
  return (
    <div className="p-6 grid md:grid-cols-3 gap-6">
      {[1,2,3].map((c) => (
        <CandidateCard key={c} />
      ))}
    </div>
  );
}