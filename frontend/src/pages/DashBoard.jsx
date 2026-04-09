import ElectionCard from "../components/cards/ElectionCard";

export default function Dashboard() {
  return (
    <div className="p-6 grid md:grid-cols-3 gap-6">
      {[1,2,3].map((item) => (
        <ElectionCard key={item} />
      ))}
    </div>
  );
}