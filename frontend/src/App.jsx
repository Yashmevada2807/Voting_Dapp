import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layouts/Navbar";
import Dashboard from "./pages/DashBoard";
import CreateElection from "./pages/CreateElection";
import AddCandidate from "./pages/AddCandidate";
import Vote from "./pages/Vote";
import Results from "./pages/Results";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create" element={<CreateElection />} />
        <Route path="/candidate" element={<AddCandidate />} />
        <Route path="/vote" element={<Vote />} />
        <Route path="/results" element={<Results />} />
      </Routes>
    </BrowserRouter>
  );
}
