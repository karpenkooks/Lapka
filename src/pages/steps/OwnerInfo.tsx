import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { FlowLayout } from "@/components/layout/FlowLayout";
import { StepHeader } from "@/components/StepHeader";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useRecoveryFlow } from "@/context/RecoveryFlowContext";
import { COUNTRIES } from "@/data/surgeryTypes";

export default function OwnerInfo() {
  const navigate = useNavigate();
  const { state, updateOwnerInfo } = useRecoveryFlow();
  const [data, setData] = useState(state.ownerInfo);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateOwnerInfo(data);
    navigate("/plan/processing");
  };

  return (
    <FlowLayout>
      <StepHeader step={4} title="Where should we send your plan?" />

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label htmlFor="fullName">Full name</Label>
          <Input
            id="fullName"
            required
            placeholder="Your name"
            value={data.fullName}
            onChange={(e) => setData({ ...data, fullName: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="country">Country</Label>
          <Select
            id="country"
            required
            value={data.country}
            onChange={(e) => setData({ ...data, country: e.target.value })}
          >
            <option value="" disabled>
              Select country
            </option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </Select>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5">
          <Checkbox
            required
            checked={data.consent}
            onChange={(e) => setData({ ...data, consent: e.target.checked })}
          />
          <span className="text-sm text-[#1E3320]">
            I agree to receive my recovery plan by email.
          </span>
        </label>

        <Button type="submit" size="lg" className="w-full">
          Generate My Recovery Plan
        </Button>
      </form>
    </FlowLayout>
  );
}
