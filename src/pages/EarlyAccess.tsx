import { useState, type FormEvent } from "react";
import { Camera, Bell, LineChart, ShieldAlert, HeartHandshake, Check } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRecoveryFlow } from "@/context/RecoveryFlowContext";

const FUTURE_FEATURES = [
  { icon: Bell, text: "Remind medications" },
  { icon: Camera, text: "Request daily wound photos" },
  { icon: LineChart, text: "Compare healing over time" },
  { icon: ShieldAlert, text: "Detect warning signs early" },
  { icon: HeartHandshake, text: "Reassure when recovery is on track" },
];

export default function EarlyAccess() {
  const { state } = useRecoveryFlow();
  const [email, setEmail] = useState(state.ownerInfo.email);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col items-center bg-cream px-6 py-12">
      <Logo className="mb-10" />

      <div className="w-full max-w-md text-center">
        <p className="eyebrow mb-3">what's next</p>
        <h1 className="text-3xl font-bold text-deep-green">
          Continue Recovery with Lapka
        </h1>
        <p className="mt-3 text-[#3A5240]">Soon Lapka will:</p>

        <ul className="mt-6 space-y-3 text-left">
          {FUTURE_FEATURES.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-3 rounded-md border border-deep-green/10 bg-white px-4 py-3"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-deep-green/10">
                <Icon className="h-4 w-4 text-deep-green" />
              </span>
              <span className="text-[15px] font-medium text-[#1E3320]">{text}</span>
            </li>
          ))}
        </ul>

        {submitted ? (
          <div className="mt-8 flex flex-col items-center gap-2 rounded-lg bg-vivid-green/10 p-6">
            <Check className="h-8 w-8 text-vivid-green" />
            <p className="font-display font-bold text-deep-green">You're on the list!</p>
            <p className="text-sm text-[#3A5240]">
              We'll email you the moment daily monitoring opens up.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4 text-left">
            <div>
              <Label htmlFor="early-access-email">Email address</Label>
              <Input
                id="early-access-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" className="w-full">
              Join Early Access
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
