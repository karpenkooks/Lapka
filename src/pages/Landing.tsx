import { useNavigate } from "react-router-dom";
import {
  CalendarCheck,
  Bell,
  Flag,
  AlertTriangle,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

const BENEFITS = [
  {
    icon: CalendarCheck,
    title: "Personalized daily recovery schedule",
    description: "A day-by-day plan built from your pet's surgery and vet notes.",
  },
  {
    icon: Bell,
    title: "Medication reminders",
    description: "Never miss a dose during the most critical days of healing.",
  },
  {
    icon: Flag,
    title: "Recovery milestones",
    description: "Know what progress should look like, and when.",
  },
  {
    icon: AlertTriangle,
    title: "Warning signs",
    description: "Clear signals for when to call your vet — and when not to worry.",
  },
  {
    icon: Sparkles,
    title: "AI-powered guidance",
    description: "Continuous, contextual support built on your pet's full case history.",
  },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-cream">
      <header className="container mx-auto flex items-center justify-between py-6">
        <Logo />
      </header>

      <section className="bg-deep-green">
        <div className="container mx-auto flex flex-col items-center px-6 py-16 text-center sm:py-24">
          <p className="eyebrow mb-4 text-coral">post-op recovery, only</p>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight text-cream sm:text-5xl">
            Your pet just had surgery. Get a personalized AI recovery plan in
            under 2 minutes.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-cream/85">
            Upload your veterinarian's instructions and receive a day-by-day
            recovery plan tailored to your pet, surgery, medications and
            post-operative care.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="coral"
              size="lg"
              onClick={() => navigate("/plan/pet-profile")}
            >
              Get My Recovery Plan
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-cream text-cream hover:bg-cream/10"
              onClick={() => navigate("/plan/example")}
            >
              See Example Plan
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3">what you get</p>
          <h2 className="text-3xl font-bold text-deep-green">
            Everything you need for the first weeks after surgery
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-lg border border-deep-green/10 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-deep-green/10">
                <Icon className="h-5 w-5 text-deep-green" />
              </div>
              <h3 className="font-display text-lg font-bold text-deep-green">
                {title}
              </h3>
              <p className="mt-1.5 text-[15px] text-[#3A5240]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mid-green/10">
        <div className="container mx-auto flex flex-col items-center px-6 py-16 text-center">
          <p className="eyebrow mb-3">why lapka</p>
          <h2 className="max-w-2xl text-3xl font-bold text-deep-green">
            An AI recovery companion — not just another AI chatbot
          </h2>
          <p className="mt-4 max-w-xl text-[15px] text-[#3A5240]">
            Lapka is the only platform built around a single window that
            matters most: recovery. It holds your pet's full treatment
            history and reads photo series over time, so guidance is
            different from a one-off answer — it's continuous.
          </p>
          <Button
            size="lg"
            className="mt-8"
            onClick={() => navigate("/plan/pet-profile")}
          >
            Get My Recovery Plan
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      <footer className="container mx-auto flex flex-col items-center gap-3 px-6 py-10 text-center text-sm text-[#3A5240]">
        <Logo markClassName="h-6 w-6" />
        <p>© {new Date().getFullYear()} Lapka. AI recovery companion for pets after surgery.</p>
      </footer>
    </div>
  );
}
