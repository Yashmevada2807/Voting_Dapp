import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { getContract } from "../services/contract";
import { useState } from "react";

export default function CreateElection() {

  const [formData, setFormData ] = useState({
    electionId : "",
    electionName : "",
  })

  const handleChange = (e, field) => {
    const newValue = e.target.value;
    setFormData((prev) => ({
      ...prev,
      [field]: newValue
    }))
  }

  async function createElections() {
    const election = await getContract(true)
    try {
      const sendToBlockchain = await election.createElection(
        formData.electionId,
        formData.electionName,
      )

      await sendToBlockchain.wait()

    } catch (error) {

      console.error("Blockchain Error: ", error)
      
    }
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <Card>
        <h2 className="text-xl font-semibold mb-4">Create Election</h2>
        <Input 
        onChange = {(e) => handleChange(e, "electionId")}
        placeholder="Election Id"
        value = {Number(formData.electionId)}
        />
        <Input 
        onChange = {(e) => handleChange(e, "electionName")}
        placeholder="Election Name"
        value = {formData.electionName}
        />
        <Button onClick={createElections}>Create</Button>
      </Card>
    </div>
  );
}