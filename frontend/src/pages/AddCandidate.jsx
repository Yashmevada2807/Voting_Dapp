import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { getContract } from "../services/contract";
import { useState } from "react";

export default function AddCandidate() {
  const [formData, setformData] = useState({
  electionId: "",
  partyName: "",
  candidateName: "",
  })

  const handleSubmit = (e, field) => {
    const inputValue = e.target.value;
    setformData((prev) => ({ 
      ...prev,
      [field] : inputValue,
    }))
  }

  async function applyForCandidate() {
    const contract = await getContract(true)
    try {
      const createCandidate = await contract.applyCandidate(
        BigInt(formData.electionId),
        formData.partyName,
        formData.candidateName
      )

      await createCandidate.wait()
    } catch (error) {

      console.error("Blockchain error: ", error);

    }

  } 
  return (
    <div className="p-6 max-w-xl mx-auto">
      <Card>
        <h2 className="text-xl font-semibold mb-4">Add Candidate</h2>
        <Input 
        onChange = {(e) => handleSubmit(e, "electionId")}
        placeholder="Election Id"
        value={formData.electionId}
        />
        <Input
        onChange = {(e) => handleSubmit(e, "partyName")} 
        placeholder="Party Name"
        value = {formData.partyName}
        />
        <Input 
        onChange = {(e) => handleSubmit(e, "candidateName")}
        placeholder="Candidate Name"
        value = {formData.candidateName} 
        />
        <Button onClick={applyForCandidate}>Add</Button>
      </Card>
    </div>
  );
}