import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Gauge, Clock, Flag, Pill, AlertTriangle, CalendarDays } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRecoveryFlow } from "@/context/RecoveryFlowContext";
import { generateRecoveryPlan, getExamplePlan } from "@/data/planGenerator";

type Tab = "daily" | "timeline" | "medications" | "warnings";

const TABS: { id: Tab; label: string; icon: typeof CalendarDays }[] = [
  { id: "daily", label: "Daily Plan", icon: CalendarDays },
  { id: "timeline", label: "Recovery Timeline", icon: Clock },
  { id: "medications", label: "Medications", icon: Pill },
  { id: "warnings", label: "Warning Signs", icon: AlertTriangle },
];

export default function RecoveryPlan({ mode }: { mode: "generated" | "example" }) {
  const navigate = useNavigate();
  const { state } = useRecoveryFlow();
  const [tab, setTab] = useState<Tab>("daily");

  const plan = useMemo(
    () => (mode === "example" ? getExamplePlan() : generateRecoveryPlan(state)),
    [mode, state],
  );

  return (
    <div className="min-h-screen bg-cream pb-16">
      <header className="container mx-auto flex items-center justify-between px-6 py-6">
        <Logo />
        {mode === "example" && (
          <span className="eyebrow rounded-full bg-coral/10 px-3 py-1">example plan</span>
        )}
      </header>

      <div className="container-narrow">
        <p className="eyebrow mb-2">recovery plan</p>
        <h1 className="text-3xl font-bold text-deep-green">
          {plan.petName}'s recovery plan
        </h1>
        <p className="mt-1.5 text-[#3A5240]">{plan.surgeryType}</p>

        <div className="mt-7 grid grid-cols-3 gap-3">
          <SummaryCard icon={Gauge} label="Difficulty" value={plan.difficulty} />
          <SummaryCard icon={Clock} label="Recovery time" value={`~${plan.recoveryTimeWeeks}w`} />
          <SummaryCard icon={Flag} label="Next milestone" value={plan.nextMilestone} />
        </div>

        <div className="mt-8 flex gap-1.5 overflow-x-auto rounded-md bg-deep-green/5 p-1.5">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-sm px-3.5 py-2 text-sm font-semibold transition-colors",
                tab === id
                  ? "bg-white text-deep-green shadow-sm"
                  : "text-deep-green/60 hover:text-deep-green",
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {tab === "daily" && (
            <div className="space-y-4">
              {plan.dailyPlan.map((day) => (
                <div key={day.day} className="rounded-lg border border-deep-green/10 bg-white p-5">
                  <p className="eyebrow mb-1">Day {day.day}</p>
                  <h3 className="mb-3 font-display text-lg font-bold text-deep-green">
                    {day.title}
                  </h3>
                  <ul className="space-y-1.5">
                    {day.tasks.map((task) => (
                      <li key={task} className="flex gap-2 text-sm text-[#1E3320]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-vivid-green" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {tab === "timeline" && (
            <div className="space-y-4">
              {plan.timeline.map((milestone) => (
                <div
                  key={milestone.label}
                  className="rounded-lg border border-deep-green/10 bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-deep-green">
                      {milestone.label}
                    </h3>
                    <span className="eyebrow">{milestone.dayRange}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#3A5240]">{milestone.description}</p>
                </div>
              ))}
            </div>
          )}

          {tab === "medications" && (
            <div className="space-y-4">
              {plan.medications.map((med) => (
                <div key={med.name} className="rounded-lg border border-deep-green/10 bg-white p-5">
                  <h3 className="font-display text-lg font-bold text-deep-green">{med.name}</h3>
                  <p className="mt-1 text-sm text-[#3A5240]">{med.dosage}</p>
                  <p className="text-sm font-semibold text-coral">{med.schedule}</p>
                </div>
              ))}
            </div>
          )}

          {tab === "warnings" && (
            <div className="rounded-lg border border-coral/25 bg-coral/5 p-5">
              <ul className="space-y-2.5">
                {plan.warningSigns.map((sign) => (
                  <li key={sign} className="flex items-start gap-2.5 text-sm text-[#1E3320]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                    {sign}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-10 rounded-lg bg-deep-green p-6 text-center">
          <h3 className="text-xl font-bold text-cream">
            Want daily AI monitoring?
          </h3>
          <p className="mt-1.5 text-sm text-cream/80">
            Photo check-ins, healing comparisons, and early warning detection — coming soon.
          </p>
          <Button
            variant="coral"
            size="lg"
            className="mt-5"
            onClick={() => navigate("/early-access")}
          >
            Join the Waitlist
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Gauge;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-deep-green/10 bg-white p-4 text-center">
      <Icon className="mx-auto mb-1.5 h-5 w-5 text-coral" />
      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 truncate font-display text-sm font-bold text-deep-green">{value}</p>
    </div>
  );
}
