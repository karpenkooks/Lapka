# Lapka — Claude Code Project Context

> This file is read automatically by Claude Code at session start.
> Language: respond to Oksana in **Ukrainian** unless she writes in English.
> Update `[PLACEHOLDER]` sections as real data becomes available.

---

## 1. Product Overview

**Lapka** (Лапка) — AI-powered post-operative pet recovery monitoring platform.

**One-line pitch:**  
Lapka shifts pet owners from reactive "question → answer" to **continuous recovery monitoring** — the AI holds full treatment history, analyzes photo series over time, and alerts only when action is needed.

**Investor framing rule:**  
Post-op recovery is a **distinct, underserved category**. Always use "only" and "different" — never "better" or "faster."

---

## 2. Team

| Person | Role | Background |
|---|---|---|
| Oksana Karpenko | Co-founder · Product | MBA, operations leadership, CLUST Co-Founders Program. Idea born from personal experience navigating dog's surgical recovery — strong founder-market fit. |
| Oleksandr Bondarchuk | Co-founder · Operations | QA + hardware/IoT background (Ajax Systems). Process-building, platform engineering. `[bio details to confirm]` |

**Gap:** Sales / BD role is missing — investors will ask. Note this openly.

---

## 3. Product Architecture

### Three platform components
1. **AI support chatbot** — pre/post-operative guidance
2. **Photo-based recovery tracker** — AI triage + vet escalation  
3. **Veterinary marketplace** — connecting owners with clinics *(future, not current focus)*

### Roadmap
- **v1.0** — Mobile app (B2C, pet owners)
- **v2.0** — Web app addition (B2B, veterinary clinics)

### Business model

| Stream | Version | Model | ARPU |
|---|---|---|---|
| B2C — Owners | v1.0 | Freemium → subscription | ~$5–8 / mo |
| B2B — Clinics | v2.0 | SaaS + commission on bookings | TBD |

**Scalability:** Marginal cost of analyzing a photo trends to zero.  
**LTV levers:** recovery subscription → repeat surgeries → upsell (pharmacy, insurance, clinic).

---

## 4. MVP — Landing Page & User Flow

The MVP is a **landing page** that guides pet owners through a short onboarding flow to generate a personalized AI-powered recovery plan.

**Primary validation goal:** Are pet owners willing to share pet info + vet instructions in exchange for a personalized recovery plan?

**Positioning:** Lapka is an AI Recovery Companion — not just another AI chatbot.

---

### User Journey (9 steps)

```
Landing
  ↓
Get My Recovery Plan
  ↓
Pet Profile          [Step 1/6]
  ↓
Surgery Details      [Step 2/6]
  ↓
Vet Instructions     [Step 3/6]
  ↓
Owner Information    [Step 4/6]
  ↓
AI Processing
  ↓
Recovery Plan
  ↓
Join Early Access
```

---

### Screen 1 — Landing

**Headline:** Your pet just had surgery. Get a personalized AI recovery plan in under 2 minutes.

**Subheadline:** Upload your veterinarian's instructions and receive a day-by-day recovery plan tailored to your pet, surgery, medications and post-operative care.

**Primary CTA:** Get My Recovery Plan  
**Secondary CTA:** See Example Plan

**Key benefits shown:**
- Personalized daily recovery schedule
- Medication reminders
- Recovery milestones
- Warning signs
- AI-powered guidance

---

### Screen 2 — Pet Profile (Step 1/6)

**Title:** Tell us about your pet

**Fields:** Pet Name · Species (Dog / Cat) · Breed · Age · Weight · Sex · Neutered/Spayed · Pet Photo (optional)

---

### Screen 3 — Surgery Details (Step 2/6)

**Title:** What surgery did your pet have?

**Surgery types:** Spay · Neuter · TPLO · Cruciate Ligament Repair · Fracture Repair · Hip Surgery · Dental Surgery · Tumor Removal · Arthrodesis · Amputation · Other

**Additional fields:** Surgery Date · Veterinary Clinic (optional) · Veterinarian Name (optional) · Diagnosis / Condition

---

### Screen 4 — Veterinarian Instructions (Step 3/6)

**Title:** Upload your veterinarian's instructions

**Upload options:** Photos · PDF · Camera · Gallery · Or paste text

**AI Extraction Preview shows detected:**
- Medications
- Activity restrictions
- Cone requirement
- Bandage care
- Follow-up appointment

---

### Screen 5 — Owner Information (Step 4/6)

**Fields:** Full Name · Email Address · Country  
**Checkbox:** I agree to receive my recovery plan by email.  
**CTA:** Generate My Recovery Plan

---

### Screen 6 — AI Processing

**Steps shown to user:**
1. Understanding surgery
2. Reading veterinarian instructions
3. Identifying medications
4. Building recovery schedule
5. Preparing warning signs
6. Personalizing recommendations

**Estimated time:** 30–40 seconds

---

### Screen 7 — Recovery Plan

**Summary:** Recovery Difficulty · Expected Recovery Time · Next Milestone

**Tabs:** Daily Plan · Recovery Timeline · Medications · Warning Signs

**CTA:** Want daily AI monitoring? Join the Waitlist.

---

### Email Flow

**Subject:** Your personalized recovery plan is ready 🐾

**Contains:** Recovery plan · Future PDF attachment · Link to open online

---

### Screen 8 — Final / Early Access

**Title:** Continue Recovery with Lapka

**Soon Lapka will:**
- Remind medications
- Request daily wound photos
- Compare healing over time
- Detect warning signs early
- Reassure when recovery is on track

**CTA:** Join Early Access

---

### MVP AI Moments (5 key touches)

1. AI extraction from discharge instructions
2. Confidence indicator
3. Personalization summary
4. Recovery complexity score
5. Future monitoring preview

---

## 5. Market

| | |
|---|---|
| TAM | ~$15.6B (global pet tech, 2025) |
| CAGR | 12% YoY |
| Expected TAM 2035 | ~$52.9B |
| SAM | ~$1.5B (Europe pet tech) |
| SOM | ~$30–35M / yr (bottom-up) |

**Bottom-up SOM:** 202M cats & dogs (FEDIAF) × ~1% planned procedures/yr ≈ 2M episodes × ~$15–20/episode + B2B = ~$30–35M/yr

**Sources:** Euromonitor 2025, FEDIAF, Future Market Insights, Grand View Research, Statista

---

## 6. Target Markets

1. **Poland** — pilot (pet ownership rates, surgical culture)
2. **UK** — primary scale (language advantage, procedure volume)
3. **EU-5** (Germany, France, Italy, Spain, Netherlands) — phase two

---

## 7. Competitive Landscape

| Competitor | Core Focus | Pricing |
|---|---|---|
| PetPal AI+ | Daily trend tracking & vet-ready summaries | $5.99/mo |
| ClawMate | General care & AI mood tracking via photos | $11.99–$34.99/mo |
| VetVault | Medical records (PHR) & AI analytics | €7.99/mo |
| PetPace | Continuous physiological wearable | $119–149 device + $200–300/yr |
| **Lapka** | **Continuous post-op recovery monitoring with full treatment-history context + photo-series analysis** | **Freemium + subscription (TBD)** |

**Our gap:** No competitor owns the post-operative recovery window. Lapka monitors a *series* of photos over time with full case context — not single-moment triage.

---

## 8. GTM Hypotheses

### B2C
1. Micro-influencers / "vetfluencers"
2. Shelters as acquisition funnel
3. Clinic discharge referral
4. SEO/content for late-night owner searches
5. Procedure-specific communities
6. Pet insurance partnerships
7. Recovery product bundles

### B2B
1. Direct clinic outreach
2. Trade shows / vet congresses
3. PIMS integration
4. White-label recovery-as-a-service
5. KOL surgeon advisor
6. Clinic chains / franchises
7. Vet schools

---

## 9. Brand System

### Colors
```
Cream:       #F5F1E6   ← backgrounds
Deep green:  #2D6E2A   ← primary / hero bg
Mid green:   #3E8A31
Vivid green: #57AB3B
Coral:       #E76A4C   ← accent, CTAs, eyebrow labels
```

### Typography
- **Manrope** — display / headings
- **Nunito** — body text

### Logo
Paw mark = 4 toe ellipses + 1 central pad (native editable shapes)  
⚠️ **NEVER reuse the dog-in-cone logo** (front-view or profile) — both were rejected. Any future logo work starts fresh.

### Slide layout rules
- Segmented color bar across the top (green / olive / amber / coral)
- Cream `#F5F1E6` background on content slides
- Deep green `#2D6E2A` background on cover slide
- Slide counter bottom-right: `XX / 10`
- Eyebrow label top-left in coral caps (e.g. `PROBLEM`, `SOLUTION`)

---

## 10. Pitch Deck — Status

**Format:** `.pptx` via pptxgenjs → import to Google Slides  
**Rule:** Overwrite the same `.pptx` file each iteration — never create new files per session.

### Slide status

| # | Slide | Status |
|---|---|---|
| 01 | Cover / Title | ✅ Done |
| 02 | Problem | ✅ Done |
| 03 | Solution | ✅ Done |
| 04 | How It Works | ✅ Done |
| 05a | Market Size | ✅ Done |
| 05b | TAM / SAM / SOM | ✅ Done |
| 06 | Business Model | ✅ Done |
| 07 | Competitors | ✅ Done |
| 08 | GTM & Traction | ✅ Done |
| 09 | Team | ✅ Done |
| 10 | The Ask | ✅ Done |

### Open placeholders
- `[PLACEHOLDER]` Traction numbers / metrics
- `[PLACEHOLDER]` Funding ask amount (currently $25,000 — confirm)
- `[PLACEHOLDER]` Oleksandr's bio (`[role & background — to confirm]`)
- `[PLACEHOLDER]` Contact details (final slide)
- `[PLACEHOLDER]` Lapka pricing (shown as TBD)

---

## 11. Technical Pipeline

### pptx generation
```bash
node gen.js        # generate deck
# → office validate
# → markitdown content check
```

### Rules
- Namespace slide-local variables (e.g. `fy10` for slide 10) to avoid silent failures
- Fonts: load Manrope + Nunito via local `@font-face` for HTML→PDF pipeline
- Emoji: standard Unicode only — **no ZWJ compound sequences**
- PDF rendering: Playwright/Chromium · `print_background: true` · 1280×720px
- `pdftotext` unreliable for Cyrillic letter-spaced eyebrow text — use source HTML grep instead
- PIL/numpy color sampling for pixel-level color verification when image viewer unavailable

---

## 12. Non-Negotiable Principles

1. **Category framing** — "only" and "different", never "better" or "faster"
2. **Honest > flattering** — especially Oleksandr's bio; don't overclaim
3. **Beachhead logic** — Poland → UK → EU-5; always in this order
4. **One file rule** — overwrite the same `.pptx`, never create new per session
5. **Founder-market fit** — Oksana's personal story is the anchor; Oleksandr framed around complementary skills
6. **No dog-in-cone logo** — ever
