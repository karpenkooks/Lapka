import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Loader2 } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const STEPS = [
  { label: "Understanding surgery", duration: 4500 },
  { label: "Reading veterinarian instructions", duration: 6500 },
  { label: "Identifying medications", duration: 5000 },
  { label: "Building recovery schedule", duration: 6500 },
  { label: "Preparing warning signs", duration: 5500 },
  { label: "Personalizing recommendations", duration: 6000 },
];

export default function AIProcessing() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= STEPS.length) {
      const timeout = setTimeout(() => navigate("/plan/result"), 700);
      return () => clearTimeout(timeout);
    }
    const timeout = setTimeout(
      () => setActiveIndex((i) => i + 1),
      STEPS[activeIndex].duration,
    );
    return () => clearTimeout(timeout);
  }, [activeIndex, navigate]);

  const progress = (Math.min(activeIndex, STEPS.length) / STEPS.length) * 100;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6">
      <Logo className="mb-8" />
      <div className="w-full max-w-md">
        <p className="eyebrow mb-2 text-center">building your plan</p>
        <h1 className="mb-8 text-center text-2xl font-bold text-deep-green">
          Analyzing your pet's recovery
        </h1>

        <Progress value={progress} className="mb-8" />

        <ul className="space-y-4">
          {STEPS.map((step, index) => {
            const done = index < activeIndex;
            const current = index === activeIndex;
            return (
              <li
                key={step.label}
                className={cn(
                  "flex items-center gap-3 text-[15px] transition-opacity",
                  !done && !current && "opacity-40",
                )}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                  {done ? (
                    <Check className="h-5 w-5 text-vivid-green" />
                  ) : current ? (
                    <Loader2 className="h-5 w-5 animate-spin text-coral" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-deep-green/30" />
                  )}
                </span>
                <span className={cn("font-medium", done ? "text-deep-green" : "text-[#1E3320]")}>
                  {step.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
