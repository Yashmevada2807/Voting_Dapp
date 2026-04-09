import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function AddCandidate() {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <Card>
        <h2 className="text-xl font-semibold mb-4">Add Candidate</h2>
        <Input placeholder="Candidate Name" />
        <Input placeholder="Party" />
        <Button>Add</Button>
      </Card>
    </div>
  );
}