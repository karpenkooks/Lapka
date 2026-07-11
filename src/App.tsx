import { Routes, Route } from "react-router-dom";
import { RecoveryFlowProvider } from "@/context/RecoveryFlowContext";
import Landing from "@/pages/Landing";
import PetProfile from "@/pages/steps/PetProfile";
import SurgeryDetails from "@/pages/steps/SurgeryDetails";
import VetInstructions from "@/pages/steps/VetInstructions";
import OwnerInfo from "@/pages/steps/OwnerInfo";
import AIProcessing from "@/pages/AIProcessing";
import RecoveryPlan from "@/pages/RecoveryPlan";
import EarlyAccess from "@/pages/EarlyAccess";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <RecoveryFlowProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/plan/pet-profile" element={<PetProfile />} />
        <Route path="/plan/surgery-details" element={<SurgeryDetails />} />
        <Route path="/plan/vet-instructions" element={<VetInstructions />} />
        <Route path="/plan/owner-info" element={<OwnerInfo />} />
        <Route path="/plan/processing" element={<AIProcessing />} />
        <Route
          path="/plan/result"
          element={<RecoveryPlan mode="generated" />}
        />
        <Route path="/plan/example" element={<RecoveryPlan mode="example" />} />
        <Route path="/early-access" element={<EarlyAccess />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </RecoveryFlowProvider>
  );
}
