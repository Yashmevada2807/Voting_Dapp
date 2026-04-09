import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function CreateElection() {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <Card>
        <h2 className="text-xl font-semibold mb-4">Create Election</h2>
        <Input placeholder="Election Name" />
        <Input type="datetime-local" />
        <Input type="datetime-local" />
        <Button>Create</Button>
      </Card>
    </div>
  );
}