# Figures, assumptions and sources

Round 1 is judged 30% on problem definition and 25% on market research, so every
number on the deployed site is listed here with its status. Judges are explicitly
invited to challenge any of them.

> **Action required before submission.** Rows marked **VERIFY** are the team's
> working figures and still need a citation pasted into the pitch deck (and this
> file). Do not present a VERIFY row as an established statistic in the video or
> the deck until it has a source behind it.

## Market and problem figures

| Figure | Shown on | Status | Where to source it |
| --- | --- | --- | --- |
| "80%+ of informal micro-merchants cannot access formal working capital" | Landing hero, problem section | **VERIFY** | World Bank *Global Findex* (Bangladesh country data); Bangladesh Bank SME credit statistics; SME Foundation / IFC MSME finance-gap reports |
| "30–50% effective yearly cost from informal lenders" | Problem section, merchant offer screen | **VERIFY** | Academic/NGO field surveys on informal rural credit in Bangladesh; InM (Institute for Inclusive Finance and Development) working papers |
| "2–3 weeks manual underwriting turnaround" | Problem section | **VERIFY — team field conversations** | Replace with the number partner loan officers actually give you; quote the branch and date |
| "৳800–1,200 lender cost per manual field file" | Business model, unit economics | **ASSUMPTION** | Derive from a partner's officer salary ÷ files processed per month, and say so |
| "Hundreds of MRA-licensed NGO-MFIs" | Market section | **VERIFY** | Microcredit Regulatory Authority (MRA) annual report / published list of licensed institutions — cite the exact count and year |
| Monthly turnover band "৳50,000–৳400,000" for target merchants | Market section | **ASSUMPTION** | Team segment definition; validate against merchant interviews |
| MFS nano-loan limitations | Market comparison table | **VERIFY** | Product terms published by the bank–MFS partnerships offering digital nano-loans |

## Business model figures

All pricing and unit-economics numbers on the site are **modelled assumptions for
Round 1**, not observed results, and are labelled as such in the interface:

| Input | Value | Basis |
| --- | --- | --- |
| Per-assessment fee | ৳50 | Priced to sit far below the lender's current cost per file |
| Origination fee | 1% of disbursed | Standard origination-fee range for loan-referral models |
| Monitoring subscription | ৳200 / active borrower / year | Team assumption |
| Average approved ticket | ৳72,500 | Team assumption, consistent with the demo portfolio |
| Approval rate | 63% | Team assumption used for the blended-revenue arithmetic |
| Variable cost per assessment | ৳55 | Team estimate: compute, manual review time, support |

## UN SDG mapping

- **Target 8.10** — "Strengthen the capacity of domestic financial institutions to
  encourage and expand access to banking, insurance and financial services for
  all." Quoted verbatim on the site.
- **Indicator 8.10.2** — proportion of adults with an account at a bank or other
  financial institution or with a mobile-money-service provider. This is the
  official indicator the product moves, and the one referenced on the site.
- Our own reported indicators (first-time formal borrowers, interest cost
  avoided, share of women merchants, rural share) are **platform-generated
  metrics**, not UN indicators, and are described that way.

## Demo data

Everything in `lib/data.ts` is **synthetic**. The merchant (Rahima Begum), her
shop, the eight applicants in the lender queue, the 60-day trading series, the
ledger entries, the integrity-check results and the score are all generated or
hand-authored for demonstration. The seeded generator (`mulberry32`) makes them
deterministic so the prototype renders identically everywhere.

The score arithmetic is a **transparent additive stand-in**: a base of 540 plus
signed factor contributions, so the explanation can never disagree with the
score. It is not a trained model, and the interface says so.

## Data-visualisation palette validation

Chart colours were chosen by running a palette validator (lightness band, chroma
floor, colour-vision-deficiency separation, normal-vision separation, contrast
against the real surface) rather than by eye.

| Role | Dark surface (`#0f1613`) | Light surface (`#ffffff`) |
| --- | --- | --- |
| Series 1 — takings | `#1aa873` | `#0e9a6b` |
| Series 2 — new *baki* | `#cf7a24` | `#c2690a` |
| Series 3 — reserve | `#3987e5` | `#2a78d6` |

Both sets pass all categorical checks on the all-pairs pairlist. Worst-case
CVD ΔE for the green/orange pair is ~9.5 (deutan); tritan separation is lower, so
both series additionally carry a legend and direct endpoint labels, and the chart
has a table view — identity never depends on hue alone.

The score-band histogram uses a single-hue **ordinal** ramp
(`#1c5cab → #3987e5 → #6da7ec → #9ec5f4 → #cde2fb`) validated for monotone
lightness with visible step gaps. Status colours (`#0ca30c` good, `#fab219`
warning, `#ec835a` serious, `#d03b3b` critical) are reserved for state only and
always appear with an icon and a label.
