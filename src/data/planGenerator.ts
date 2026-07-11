import type {
  RecoveryFlowState,
  GeneratedPlan,
  ExtractedInstruction,
  SurgeryType,
} from "@/types/recovery";

const DIFFICULTY_BY_SURGERY: Record<SurgeryType, GeneratedPlan["difficulty"]> = {
  Spay: "Moderate",
  Neuter: "Easy",
  TPLO: "Complex",
  "Cruciate Ligament Repair": "Complex",
  "Fracture Repair": "Complex",
  "Hip Surgery": "Complex",
  "Dental Surgery": "Easy",
  "Tumor Removal": "Moderate",
  Arthrodesis: "Complex",
  Amputation: "Complex",
  Other: "Moderate",
};

const RECOVERY_WEEKS_BY_SURGERY: Record<SurgeryType, number> = {
  Spay: 2,
  Neuter: 2,
  TPLO: 12,
  "Cruciate Ligament Repair": 12,
  "Fracture Repair": 8,
  "Hip Surgery": 10,
  "Dental Surgery": 1,
  "Tumor Removal": 3,
  Arthrodesis: 10,
  Amputation: 6,
  Other: 4,
};

export function extractFromText(text: string): ExtractedInstruction[] {
  const lower = text.toLowerCase();
  return [
    {
      label: "Medications",
      detected: /(mg|tablet|antibiotic|painkiller|carprofen|meloxicam|tramadol)/.test(
        lower,
      ),
      detail: "Dosage and schedule pulled from the uploaded instructions.",
    },
    {
      label: "Activity restrictions",
      detected: /(rest|leash|crate|no jumping|restrict|confine)/.test(lower),
      detail: "Movement limits for the healing period.",
    },
    {
      label: "Cone requirement",
      detected: /(cone|e-collar|elizabethan)/.test(lower),
      detail: "Whether an Elizabethan collar is required.",
    },
    {
      label: "Bandage care",
      detected: /(bandage|dressing|wound|incision)/.test(lower),
      detail: "Wound and bandage change instructions.",
    },
    {
      label: "Follow-up appointment",
      detected: /(follow-up|recheck|suture removal|return visit)/.test(lower),
      detail: "Suggested date to revisit the clinic.",
    },
  ];
}

function defaultExtraction(): ExtractedInstruction[] {
  return [
    { label: "Medications", detected: true, detail: "Pain relief and anti-inflammatory course, twice daily." },
    { label: "Activity restrictions", detected: true, detail: "Leash-only walks, no jumping or running." },
    { label: "Cone requirement", detected: true, detail: "Elizabethan collar until incision is fully healed." },
    { label: "Bandage care", detected: false, detail: "No bandage noted for this procedure." },
    { label: "Follow-up appointment", detected: true, detail: "Suture check in 10–14 days." },
  ];
}

export function generateRecoveryPlan(state: RecoveryFlowState): GeneratedPlan {
  const surgeryType = (state.surgeryDetails.surgeryType || "Other") as SurgeryType;
  const petName = state.petProfile.name || "your pet";
  const difficulty = DIFFICULTY_BY_SURGERY[surgeryType] ?? "Moderate";
  const recoveryTimeWeeks = RECOVERY_WEEKS_BY_SURGERY[surgeryType] ?? 4;

  const extraction = state.vetInstructions.pastedText.trim()
    ? extractFromText(state.vetInstructions.pastedText)
    : defaultExtraction();

  const dailyPlan = [
    {
      day: 1,
      title: "Surgery day",
      tasks: [
        `Keep ${petName} calm and confined to a quiet space`,
        "Offer a small amount of water 2 hours after returning home",
        "Check the incision site every few hours",
        "Administer pain medication as prescribed",
      ],
    },
    {
      day: 2,
      title: "First full day home",
      tasks: [
        "Short, leash-only bathroom breaks only",
        "Resume normal feeding in small portions",
        "Continue medication schedule",
        "Keep the cone on at all times",
      ],
    },
    {
      day: 3,
      title: "Settling in",
      tasks: [
        "Monitor incision for redness, swelling, or discharge",
        "Limit stairs and jumping onto furniture",
        "Continue crate or confined rest between walks",
      ],
    },
    {
      day: 7,
      title: "One week mark",
      tasks: [
        "Vet-scheduled recheck or suture assessment",
        "Gradually longer leash walks if approved by your vet",
        "Watch for licking or chewing at the incision",
      ],
    },
    {
      day: 14,
      title: "Two week mark",
      tasks: [
        "Suture or staple removal (if applicable)",
        "Begin light supervised activity as cleared by your vet",
        "Reassess whether the cone can come off",
      ],
    },
  ];

  const timeline = [
    {
      label: "Incision healing",
      dayRange: "Day 1–10",
      description: "Redness and mild swelling are normal for the first few days.",
      status: "current" as const,
    },
    {
      label: "Activity restriction",
      dayRange: `Day 1–${recoveryTimeWeeks * 7}`,
      description: "Leash-only movement, no running or jumping.",
      status: "upcoming" as const,
    },
    {
      label: "Full recovery",
      dayRange: `~${recoveryTimeWeeks} weeks`,
      description: "Expected return to normal activity, pending vet clearance.",
      status: "future" as const,
    },
  ];

  const medications = [
    { name: "Anti-inflammatory / pain relief", dosage: "As prescribed by your vet", schedule: "Twice daily with food" },
    { name: "Antibiotic (if prescribed)", dosage: "As prescribed by your vet", schedule: "Once or twice daily, full course" },
  ];

  const warningSigns = [
    "Excessive swelling, redness, or discharge at the incision",
    "Pet is not eating or drinking after 24 hours",
    "Persistent vomiting, diarrhea, or lethargy",
    "Incision opens, bleeds, or pet is chewing at stitches",
    "Difficulty breathing, walking, or signs of severe pain",
  ];

  return {
    petName,
    surgeryType,
    difficulty,
    recoveryTimeWeeks,
    nextMilestone: dailyPlan[1].title,
    extraction,
    dailyPlan,
    timeline,
    medications,
    warningSigns,
  };
}

export function getExamplePlan(): GeneratedPlan {
  return generateRecoveryPlan({
    petProfile: {
      name: "Bella",
      species: "dog",
      breed: "Labrador Retriever",
      age: "4",
      weight: "28",
      sex: "female",
      neutered: true,
      photoName: "",
    },
    surgeryDetails: {
      surgeryType: "TPLO",
      surgeryDate: new Date().toISOString().slice(0, 10),
      clinicName: "",
      vetName: "",
      diagnosis: "Cranial cruciate ligament rupture",
    },
    vetInstructions: { fileName: "", pastedText: "" },
    ownerInfo: { fullName: "", email: "", country: "", consent: false },
  });
}
