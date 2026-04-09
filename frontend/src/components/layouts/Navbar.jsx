import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
      <h1 className="text-xl font-bold">🗳 Election DApp</h1>
      <div className="flex gap-4">
        <Link to="/">Dashboard</Link>
        <Link to="/create">Create</Link>
        <Link to="/candidate">Candidates</Link>
        <Link to="/vote">Vote</Link>
        <Link to="/results">Results</Link>
      </div>
    </div>
  );
}