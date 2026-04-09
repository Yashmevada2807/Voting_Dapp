import ResultCard from "../components/cards/ResultCard";

export default function Results() {
  return (
    <div className="p-6 grid md:grid-cols-3 gap-6">
      {[1,2,3].map((r) => (
        <ResultCard key={r} />
      ))}
    </div>
  );
}