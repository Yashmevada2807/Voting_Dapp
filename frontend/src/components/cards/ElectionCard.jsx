export default function ElectionCard() {
  return (
    <div className="p-5 bg-white rounded-2xl shadow hover:shadow-xl transition">
      <h3 className="text-lg font-bold">Election Name</h3>
      <p className="text-sm text-gray-500">Status: Active</p>
      <button className="mt-4 text-blue-500">View</button>
    </div>
  );
}