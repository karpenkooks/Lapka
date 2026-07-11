import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { FlowLayout } from "@/components/layout/FlowLayout";
import { StepHeader } from "@/components/StepHeader";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useRecoveryFlow } from "@/context/RecoveryFlowContext";
import { SURGERY_TYPES } from "@/data/surgeryTypes";
import type { SurgeryType } from "@/types/recovery";

export default function SurgeryDetails() {
  const navigate = useNavigate();
  const { state, updateSurgeryDetails } = useRecoveryFlow();
  const [data, setData] = useState(state.surgeryDetails);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateSurgeryDetails(data);
    navigate("/plan/vet-instructions");
  };

  return (
    <FlowLayout>
      <StepHeader step={2} title="What surgery did your pet have?" />

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label htmlFor="surgeryType">Surgery type</Label>
          <Select
            id="surgeryType"
            required
            value={data.surgeryType}
            onChange={(e) =>
              setData({ ...data, surgeryType: e.target.value as SurgeryType })
            }
          >
            <option value="" disabled>
              Select surgery type
            </option>
            {SURGERY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="surgeryDate">Surgery date</Label>
          <Input
            id="surgeryDate"
            type="date"
            required
            value={data.surgeryDate}
            onChange={(e) => setData({ ...data, surgeryDate: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="clinicName">Veterinary clinic (optional)</Label>
            <Input
              id="clinicName"
              placeholder="Clinic name"
              value={data.clinicName}
              onChange={(e) => setData({ ...data, clinicName: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="vetName">Veterinarian name (optional)</Label>
            <Input
              id="vetName"
              placeholder="Dr. ..."
              value={data.vetName}
              onChange={(e) => setData({ ...data, vetName: e.target.value })}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="diagnosis">Diagnosis / condition</Label>
          <Textarea
            id="diagnosis"
            placeholder="Briefly describe the diagnosis or reason for surgery"
            value={data.diagnosis}
            onChange={(e) => setData({ ...data, diagnosis: e.target.value })}
          />
        </div>

        <Button type="submit" size="lg" className="w-full">
          Continue
        </Button>
      </form>
    </FlowLayout>
  );
}
