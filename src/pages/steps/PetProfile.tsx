import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, X } from "lucide-react";
import { FlowLayout } from "@/components/layout/FlowLayout";
import { StepHeader } from "@/components/StepHeader";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useRecoveryFlow } from "@/context/RecoveryFlowContext";
import type { Species, Sex } from "@/types/recovery";

export default function PetProfile() {
  const navigate = useNavigate();
  const { state, updatePetProfile } = useRecoveryFlow();
  const [data, setData] = useState(state.petProfile);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updatePetProfile(data);
    navigate("/plan/surgery-details");
  };

  return (
    <FlowLayout>
      <StepHeader step={1} title="Tell us about your pet" onBack={() => navigate("/")} />

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label htmlFor="name">Pet name</Label>
          <Input
            id="name"
            required
            placeholder="e.g. Bella"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="species">Species</Label>
            <Select
              id="species"
              required
              value={data.species}
              onChange={(e) => setData({ ...data, species: e.target.value as Species })}
            >
              <option value="" disabled>
                Select
              </option>
              <option value="dog">Dog</option>
              <option value="cat">Cat</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="breed">Breed</Label>
            <Input
              id="breed"
              placeholder="e.g. Labrador"
              value={data.breed}
              onChange={(e) => setData({ ...data, breed: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="age">Age (years)</Label>
            <Input
              id="age"
              type="number"
              min={0}
              step="0.5"
              placeholder="e.g. 4"
              value={data.age}
              onChange={(e) => setData({ ...data, age: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input
              id="weight"
              type="number"
              min={0}
              step="0.1"
              placeholder="e.g. 18"
              value={data.weight}
              onChange={(e) => setData({ ...data, weight: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="sex">Sex</Label>
            <Select
              id="sex"
              value={data.sex}
              onChange={(e) => setData({ ...data, sex: e.target.value as Sex })}
            >
              <option value="" disabled>
                Select
              </option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </Select>
          </div>
          <div className="flex items-end pb-2.5">
            <label className="flex cursor-pointer items-center gap-2.5">
              <Checkbox
                checked={data.neutered}
                onChange={(e) => setData({ ...data, neutered: e.target.checked })}
              />
              <span className="text-sm text-[#1E3320]">Neutered / spayed</span>
            </label>
          </div>
        </div>

        <div>
          <Label>Pet photo (optional)</Label>
          {data.photoName ? (
            <div className="flex items-center justify-between rounded-md border border-input bg-white px-4 py-3">
              <span className="truncate text-sm">{data.photoName}</span>
              <button
                type="button"
                onClick={() => setData({ ...data, photoName: "" })}
                className="text-muted-foreground hover:text-deep-green"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className="flex h-24 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed border-deep-green/30 bg-white text-deep-green hover:bg-deep-green/5">
              <Upload className="h-5 w-5" />
              <span className="text-sm font-semibold">Upload a photo</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setData({ ...data, photoName: e.target.files?.[0]?.name ?? "" })
                }
              />
            </label>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full">
          Continue
        </Button>
      </form>
    </FlowLayout>
  );
}
