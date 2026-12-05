# HalkhataIQ

**AI-powered alternative credit scoring and digital bookkeeping for Bangladesh's informal micro-merchants.**

Aethermind 2026 National Innovation Challenge · Round 1 preliminary submission
Team **DIU_Legacy1831** (`AM26-0146`) · Daffodil International University
Track: **Fintech & Financial Inclusion** · **UN SDG target 8.10**

---

## What this repository contains right now

This is the **Round 1 static frontend mockup** and nothing else.

Per rulebook §3.2 and §5.3, a Round 1 repository may contain only a static
frontend mockup and documentation, and **all backend, database, API and AI/ML
implementation is banned before 11 December 2026, 12:00 PM.** This repository is
built to make that compliance verifiable rather than merely claimed:

| Constraint | How this repo satisfies it |
| --- | --- |
| No backend logic | Next.js `output: "export"` — the build emits static HTML only. An API route or server action would fail the build. |
| No database | No ORM, no schema, no client, no connection string. All figures come from `lib/data.ts`, a seeded synthetic generator. |
| No API integrations | Zero network calls at runtime. No `fetch`, no SDKs, no keys, no `.env`. |
| No AI/ML code | No models, weights, inference or ML libraries. The "pipeline" is specified in `lib/pipeline.ts` as prose and rendered as a plan. |
| Repo created after 25 Nov 2026 | See the commit history. |
| Open-source licence (§7.1) | MIT — see [`LICENSE`](./LICENSE). |

Every number shown in the interface is **synthetic demo data**, generated
deterministically by a seeded PRNG so the prototype renders identically on every
machine. The UI labels it as simulated wherever it appears.

## The problem

Over 80% of Bangladesh's informal micro-merchants — neighbourhood *mudi dokan*
owners, street vendors, small rural retailers — cannot access formal working
capital. Not because their businesses are unhealthy, but because years of
disciplined bookkeeping sit in a paper *Halkhata* notebook that no credit system
can read. The alternative is the local *mahajan* at an effective 30–50% a year.

## The solution

HalkhataIQ turns a merchant's existing paper ledger and bKash/Nagad transaction
history into a verified, lender-ready credit file:

1. **Capture & clean** — page detection, perspective correction, cell segmentation
2. **Read** — handwritten Bangla/English numeral recognition + MFS statement parsing
3. **Verify** — duplicate-page hashing, digit-distribution tests, ledger↔MFS reconciliation
4. **Engineer features** — cash-flow stability, *baki* recovery velocity, inflow regularity, seasonality
5. **Score & explain** — gradient-boosted default-risk model → 300–850 score + SHAP attributions

Lending partners (MRA-licensed NGO-MFIs, MFIs, NBFIs) pay per assessment plus a
1% origination fee on disbursed loans. HalkhataIQ takes no credit risk.

## What is deployed

| Route | What it shows |
| --- | --- |
| `/` | The problem, the flow, the market, the business model and SDG 8.10 alignment |
| `/demo` | The merchant app flow — nine scripted steps from photographing a ledger page to a loan offer, Bangla-first with an in-app language switch |
| `/lender` | The loan officer's underwriting queue, with per-applicant score explanations, integrity checks and source evidence |
| `/pipeline` | The full five-stage architecture, why this is not a prompt wrapper, the failure modes we expect to be challenged on, and the 11–20 December build plan |

## Tech stack

- **Next.js 16** (App Router, `output: "export"` — fully static)
- **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4**
- **lucide-react** for icons; **next/font** for Inter, Hind Siliguri (Bangla UI) and Atma (simulated handwriting)
- Charts are **hand-written SVG/CSS** — no charting library

### Running it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export into ./out
```

`out/` is a plain static folder and deploys as-is to Vercel, Netlify, GitHub
Pages or any static host.

## Accessibility & data-visualisation notes

- Chart palettes were validated programmatically for colour-vision deficiency
  separation, lightness banding and contrast against the actual surfaces they
  render on, in both the dark and light surface sets. Chosen values and their
  validator results are recorded in [`SOURCES.md`](./SOURCES.md).
- No chart relies on colour alone: every multi-series chart carries a legend plus
  direct labels, signed values encode their own polarity, status colours always
  ship with an icon and a text label, and the cash-flow chart has a table view.
- Keyboard focus styles, a skip link, `aria` labelling on interactive rows and
  `prefers-reduced-motion` handling are all implemented.

## AI and third-party tool disclosure (rulebook §7.2)

In the interest of full compliance with §7.2:

- **Claude Code (Anthropic)** was used as a coding assistant to help scaffold and
  write the frontend code in this repository, under the team's direction and
  review. Commits assisted this way carry a `Co-Authored-By` trailer.
- **No AI-generated images or video** are used in this submission. The "ledger
  page" in the prototype is drawn in code (HTML/CSS/SVG), not generated or
  photographed — it is explicitly a simulation.
- **Open-source dependencies**: Next.js, React, Tailwind CSS, lucide-react,
  Google Fonts (Inter, Hind Siliguri, Atma, JetBrains Mono). Full list in
  `package.json`.
- **No external APIs** are called by this prototype, and no AI model is invoked
  at runtime.

## Licence

MIT — see [`LICENSE`](./LICENSE). Team retains 100% ownership of the product and
code (§7.1).
