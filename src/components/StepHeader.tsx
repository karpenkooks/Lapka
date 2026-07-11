import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Logo } from "@/components/Logo";

interface StepHeaderProps {
  step: number;
  totalSteps?: number;
  title: string;
  subtitle?: string;
  onBack?: () => void;
}

export function StepHeader({ step, totalSteps = 6, title, subtitle, onBack }: StepHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="mb-8">
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack ?? (() => navigate(-1))}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-green hover:opacity-70"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <Logo showWordmark={false} markClassName="h-7 w-7" />
      </div>

      <p className="eyebrow mb-2">
        Step {step} / {totalSteps}
      </p>
      <Progress value={(step / totalSteps) * 100} className="mb-5" />

      <h1 className="text-2xl font-bold text-deep-green sm:text-3xl">{title}</h1>
      {subtitle && <p className="mt-2 text-[15px] text-[#3A5240]">{subtitle}</p>}
    </div>
  );
}
