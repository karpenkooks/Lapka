import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  initialRecoveryFlowState,
  type RecoveryFlowState,
  type PetProfileData,
  type SurgeryDetailsData,
  type VetInstructionsData,
  type OwnerInfoData,
} from "@/types/recovery";

const STORAGE_KEY = "lapka-recovery-flow";

interface RecoveryFlowContextValue {
  state: RecoveryFlowState;
  updatePetProfile: (data: Partial<PetProfileData>) => void;
  updateSurgeryDetails: (data: Partial<SurgeryDetailsData>) => void;
  updateVetInstructions: (data: Partial<VetInstructionsData>) => void;
  updateOwnerInfo: (data: Partial<OwnerInfoData>) => void;
  reset: () => void;
}

const RecoveryFlowContext = createContext<RecoveryFlowContextValue | null>(null);

function loadInitialState(): RecoveryFlowState {
  if (typeof window === "undefined") return initialRecoveryFlowState;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return initialRecoveryFlowState;
    return { ...initialRecoveryFlowState, ...JSON.parse(raw) };
  } catch {
    return initialRecoveryFlowState;
  }
}

export function RecoveryFlowProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RecoveryFlowState>(loadInitialState);

  useEffect(() => {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value: RecoveryFlowContextValue = {
    state,
    updatePetProfile: (data) =>
      setState((prev) => ({ ...prev, petProfile: { ...prev.petProfile, ...data } })),
    updateSurgeryDetails: (data) =>
      setState((prev) => ({ ...prev, surgeryDetails: { ...prev.surgeryDetails, ...data } })),
    updateVetInstructions: (data) =>
      setState((prev) => ({ ...prev, vetInstructions: { ...prev.vetInstructions, ...data } })),
    updateOwnerInfo: (data) =>
      setState((prev) => ({ ...prev, ownerInfo: { ...prev.ownerInfo, ...data } })),
    reset: () => setState(initialRecoveryFlowState),
  };

  return (
    <RecoveryFlowContext.Provider value={value}>
      {children}
    </RecoveryFlowContext.Provider>
  );
}

export function useRecoveryFlow() {
  const ctx = useContext(RecoveryFlowContext);
  if (!ctx) {
    throw new Error("useRecoveryFlow must be used within RecoveryFlowProvider");
  }
  return ctx;
}
