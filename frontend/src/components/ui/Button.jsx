export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-xl bg-linear-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90 transition"
    >
      {children}
    </button>
  );
}