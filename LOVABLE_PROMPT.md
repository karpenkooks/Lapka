# Lovable project prompt — Lapka MVP

Paste everything below into a new Lovable chat to have Lovable generate
the project from scratch (use this only if you're not importing the repo
directly via GitHub — see README.md, Option A, for that path).

---

Build a landing page + multi-step onboarding flow for **Lapka**, an
AI-powered post-operative pet recovery monitoring app. Stack: React +
TypeScript + Tailwind + React Router.

**Positioning:** Lapka is an AI Recovery Companion, not just another AI
chatbot. It's the only platform focused on continuous post-op recovery
monitoring — it holds full treatment history and reads photo series over
time. Use "only" and "different" in copy, never "better" or "faster".

**Brand:**
- Colors: cream `#F5F1E6` (background), deep green `#2D6E2A` (primary /
  hero bg), mid green `#3E8A31`, vivid green `#57AB3B`, coral `#E76A4C`
  (accent / CTAs / eyebrow labels).
- Fonts: Manrope (headings), Nunito (body).
- Logo: a paw mark made of 4 toe ellipses + 1 central pad — simple
  geometric shapes, no dog illustration. **Never use a dog-in-a-cone
  logo, front-view or profile — that direction was explicitly rejected.**

**Flow (9 steps):**

1. **Landing** — Headline: "Your pet just had surgery. Get a personalized
   AI recovery plan in under 2 minutes." Subheadline about uploading vet
   instructions for a day-by-day plan. Primary CTA "Get My Recovery
   Plan", secondary CTA "See Example Plan". Show 5 benefits: personalized
   daily recovery schedule, medication reminders, recovery milestones,
   warning signs, AI-powered guidance.

2. **Pet Profile (Step 1/6)** — "Tell us about your pet." Fields: Pet
   Name, Species (Dog/Cat), Breed, Age, Weight, Sex, Neutered/Spayed
   checkbox, optional pet photo upload.

3. **Surgery Details (Step 2/6)** — "What surgery did your pet have?"
   Surgery type select: Spay, Neuter, TPLO, Cruciate Ligament Repair,
   Fracture Repair, Hip Surgery, Dental Surgery, Tumor Removal,
   Arthrodesis, Amputation, Other. Plus: Surgery Date, optional
   Veterinary Clinic, optional Veterinarian Name, Diagnosis/Condition.

4. **Veterinarian Instructions (Step 3/6)** — "Upload your
   veterinarian's instructions." Upload via Photos/PDF/Camera, or paste
   text. Show an "AI Extraction Preview" that detects: Medications,
   Activity restrictions, Cone requirement, Bandage care, Follow-up
   appointment.

5. **Owner Information (Step 4/6)** — Full Name, Email, Country, consent
   checkbox ("I agree to receive my recovery plan by email"). CTA:
   "Generate My Recovery Plan".

6. **AI Processing** — Animated checklist over ~30–40s: Understanding
   surgery → Reading veterinarian instructions → Identifying medications
   → Building recovery schedule → Preparing warning signs →
   Personalizing recommendations.

7. **Recovery Plan** — Summary row: Recovery Difficulty, Expected
   Recovery Time, Next Milestone. Tabs: Daily Plan, Recovery Timeline,
   Medications, Warning Signs. Bottom CTA: "Want daily AI monitoring?
   Join the Waitlist."

8. **Early Access** — "Continue Recovery with Lapka." List what's coming:
   remind medications, request daily wound photos, compare healing over
   time, detect warning signs early, reassure when recovery is on track.
   CTA: "Join Early Access" (email capture).

**Data/logic:** Persist form state across steps client-side. Since there's
no AI backend yet, generate the recovery plan with a rule-based function
keyed on surgery type (difficulty, recovery weeks, day-by-day tasks,
timeline milestones, medications, warning signs) — good enough to
validate the funnel. Flag real AI extraction/generation as the next
integration step (Supabase edge function + LLM).
