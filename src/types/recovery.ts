export type Species = "dog" | "cat";
export type Sex = "male" | "female";

export interface PetProfileData {
  name: string;
  species: Species | "";
  breed: string;
  age: string;
  weight: string;
  sex: Sex | "";
  neutered: boolean;
  photoName: string;
}

export type SurgeryType =
  | "Spay"
  | "Neuter"
  | "TPLO"
  | "Cruciate Ligament Repair"
  | "Fracture Repair"
  | "Hip Surgery"
  | "Dental Surgery"
  | "Tumor Removal"
  | "Arthrodesis"
  | "Amputation"
  | "Other";

export interface SurgeryDetailsData {
  surgeryType: SurgeryType | "";
  surgeryDate: string;
  clinicName: string;
  vetName: string;
  diagnosis: string;
}

export interface VetInstructionsData {
  fileName: string;
  pastedText: string;
}

export interface OwnerInfoData {
  fullName: string;
  email: string;
  country: string;
  consent: boolean;
}

export interface RecoveryFlowState {
  petProfile: PetProfileData;
  surgeryDetails: SurgeryDetailsData;
  vetInstructions: VetInstructionsData;
  ownerInfo: OwnerInfoData;
}

export const initialRecoveryFlowState: RecoveryFlowState = {
  petProfile: {
    name: "",
    species: "",
    breed: "",
    age: "",
    weight: "",
    sex: "",
    neutered: false,
    photoName: "",
  },
  surgeryDetails: {
    surgeryType: "",
    surgeryDate: "",
    clinicName: "",
    vetName: "",
    diagnosis: "",
  },
  vetInstructions: {
    fileName: "",
    pastedText: "",
  },
  ownerInfo: {
    fullName: "",
    email: "",
    country: "",
    consent: false,
  },
};

export interface ExtractedInstruction {
  label: string;
  detected: boolean;
  detail: string;
}

export interface RecoveryPlanDay {
  day: number;
  title: string;
  tasks: string[];
}

export interface MedicationItem {
  name: string;
  dosage: string;
  schedule: string;
}

export interface TimelineMilestone {
  label: string;
  dayRange: string;
  description: string;
  status: "upcoming" | "current" | "future";
}

export interface GeneratedPlan {
  petName: string;
  surgeryType: string;
  difficulty: "Easy" | "Moderate" | "Complex";
  recoveryTimeWeeks: number;
  nextMilestone: string;
  extraction: ExtractedInstruction[];
  dailyPlan: RecoveryPlanDay[];
  timeline: TimelineMilestone[];
  medications: MedicationItem[];
  warningSigns: string[];
}
