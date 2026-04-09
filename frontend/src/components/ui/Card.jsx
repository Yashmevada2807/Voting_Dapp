export default function Card({ children }) {
  return (
    <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-lg border">
      {children}
    </div>
  );
}