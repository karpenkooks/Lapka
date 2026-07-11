# Lapka — MVP Landing & Onboarding Flow

AI-powered post-operative pet recovery monitoring — MVP landing page and
9-step onboarding flow, built to validate: **are pet owners willing to
share pet info + vet instructions in exchange for a personalized recovery
plan?**

Stack: Vite + React 18 + TypeScript + Tailwind CSS + React Router.
This is the same stack Lovable projects run on, so it can be published
there directly (see below).

## Flow implemented

```
Landing → Pet Profile (1/6) → Surgery Details (2/6) → Vet Instructions (3/6)
→ Owner Information (4/6) → AI Processing → Recovery Plan → Join Early Access
```

All screens, copy, and fields follow `CLAUDE.md` section 4 (MVP — Landing
Page & User Flow). Brand colors, fonts (Manrope/Nunito), and the paw-mark
logo follow section 9 (Brand System) — no dog-in-cone mark is used anywhere.

Form data persists across steps via `RecoveryFlowContext`
(`src/context/RecoveryFlowContext.tsx`), backed by `sessionStorage` so a
refresh mid-flow doesn't lose progress.

The Recovery Plan itself is generated client-side by a rule-based
generator (`src/data/planGenerator.ts`) keyed off the selected surgery
type and any pasted vet instructions — enough to validate the funnel
end-to-end without a backend. **Real AI extraction/generation is the next
step**, wired through a Supabase edge function once this ships to Lovable
(Lovable projects get a built-in Supabase integration for this).

## Running locally

Requires Node.js 18+ (not installed in this environment — install it,
then run):

```bash
npm install
npm run dev
```

## Publishing to Lovable

Lovable projects are Vite + React + TypeScript + Tailwind apps under the
hood, and they sync bidirectionally with a GitHub repo. Two ways to get
this project onto Lovable:

**Option A — GitHub sync (recommended, keeps this exact code)**
1. Push this folder to a new GitHub repository.
2. In Lovable: **New Project → Import from GitHub**, select the repo.
3. Lovable will install dependencies and boot the project as-is; further
   edits in Lovable's editor sync back to GitHub automatically.

**Option B — Prompt-based (Lovable rebuilds it from scratch)**
Paste the brief in `LOVABLE_PROMPT.md` into a new Lovable chat. Useful if
you want Lovable's own agent to regenerate the app, e.g. to hand off
without a GitHub repo.

## Project structure

```
src/
  components/ui/       shadcn-style primitives (button, input, select, ...)
  components/          Logo, StepHeader, FlowLayout
  context/              multi-step form state (RecoveryFlowContext)
  data/                 surgery type list, rule-based plan generator
  pages/                Landing, AIProcessing, RecoveryPlan, EarlyAccess
  pages/steps/          the 4 onboarding step screens
  types/                shared TypeScript types
```

## Not yet wired (by design, for a landing-page MVP)

- Real AI extraction of uploaded vet instructions (currently keyword
  matching as a stand-in)
- Sending the actual "Your personalized recovery plan is ready" email
- Persisting submissions to a database (Supabase recommended once on
  Lovable — captures Owner Information + Early Access signups)
