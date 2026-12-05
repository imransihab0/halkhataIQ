# 3-minute video pitch script

Aethermind 2026 · Round 1 · §3.3 time plan · Team DIU_Legacy1831

**Total: 472 words.** At a measured **160 words per minute** that is **2 min 58 s**.
Rehearse with a stopwatch. If you land over 3:00, cut the lines marked
**[CUT FIRST]** — they are written to be removable without breaking the argument.

| Segment | Rulebook window | Words | Target |
| --- | --- | --- | --- |
| Introduction | 0:00 – 0:30 | 80 | 30 s |
| How it works & tech | 0:30 – 2:25 | 302 | 115 s |
| UN SDG | 2:25 – 2:45 | 52 | 20 s |
| Future plan | 2:45 – 3:00 | 40 | 15 s |

Delivery notes: speak slightly slower than feels natural on the numbers, and
pause for half a beat at each `//`. Say "taka" rather than reading the ৳ symbol.

---

## 0:00 – 0:30 · Introduction
*On screen: slide 1 (cover) → slide 2 (the problem)*

> Every evening, millions of Bangladeshi shopkeepers write the day's sales and
> every customer's *baki* into a notebook. // It is called a **Halkhata**.
>
> We are team DIU_Legacy1831 from Daffodil International University, and our
> product is **HalkhataIQ**.
>
> Rahima Begum takes five thousand six hundred taka a day in her Mirpur grocery
> shop. Seven years trading, never a missed supplier payment. // No bank will
> lend to her — because her entire financial history is in that notebook, and no
> credit system can read it.

---

## 0:30 – 2:25 · How it works and the technology
*On screen: slide 3 (two bad options) → 4 (three steps) → 5 (pipeline) → 6 (not a wrapper) → 7 (score)*

> So she borrows from a *mahajan* at thirty to fifty percent a year.
>
> HalkhataIQ turns her notebook into a credit file a bank can accept. Three steps.
> **One** — she photographs a ledger page. **Two** — we reconcile it against her
> bKash or Nagad statement. **Three** — she gets a score from 300 to 850, and the
> reasons behind it. //
>
> Under the hood, five stages.
>
> **Stage one, computer vision.** Page detection, perspective correction and cell
> segmentation turn a crooked phone photo into a flat, readable table.
>
> **Stage two, OCR.** Handwritten Bangla and English numerals are read cell by
> cell, each with a confidence value. Anything uncertain goes back to her for a
> one-tap confirmation.
>
> **Stage three, integrity.** Perceptual hashing catches a page submitted twice.
> Digit-distribution tests catch invented round numbers. And we reconcile ledger
> totals against the MFS statement — that gap is itself a feature. //
>
> **Stage four, feature engineering.** Cash-flow stability, *baki* recovery
> velocity, inflow regularity, seasonality.
>
> **Stage five, scoring.** A gradient-boosted model predicts probability of
> default, calibrated onto the 300-to-850 band, with SHAP attributions — so the
> loan officer sees exactly which behaviours moved the number. //
>
> This is **not** a chat model with a prompt in front of it. A language model
> cannot report per-field confidence, cannot be calibrated, and cannot be
> back-tested against repayment outcomes. Each stage hands a checkable artefact
> to the next.
>
> **[CUT FIRST]** The stack is Next.js and TypeScript on the front, Python
> services for vision and scoring — OpenCV, Bangla OCR, XGBoost and SHAP.
>
> And we are honest about the hard part: we have no repayment labels on day one.
> So for the first six months the score runs *alongside* the partner's own field
> officer — and their decisions, and the actual repayments, become our training
> data.

---

## 2:25 – 2:45 · UN SDG target
*On screen: slide 10 (SDG 8.10)*

> This maps to UN Sustainable Development Goal **target 8.10** — strengthening
> domestic financial institutions to expand access for all. Official indicator
> **8.10.2** tracks adults with an account at a financial institution. //
>
> We report four numbers: first-time formal borrowers, interest cost avoided, the
> share of women merchants scored, and the rural share.

---

## 2:45 – 3:00 · Future plan
*On screen: slide 9 (business model) → slide 11 (team and links)*

> We start with two NGO-MFI branches in Dhaka, then expand district by district,
> then integrate by API into partner core banking. Fifty taka per assessment, one
> percent on disbursement. //
>
> **HalkhataIQ — her ledger is her credit history.** Thank you.

---

## Recording checklist

- Upload as **public or unlisted** on YouTube (§3.2) — not private.
- Maximum **3:00**. Judges stop watching at the limit; a 3:05 video risks the
  future-plan segment never being seen.
- Screen-record the live prototype at **halkhataiq.vercel.app/demo** for the
  "three steps" segment — a real clicking interface beats a slide of bullets.
- If any figure in the Introduction is still unsourced (see `SOURCES.md`), say
  "our field research suggests" rather than stating it as an established fact.
- Any AI-generated image or video in the edit must be watermarked or labelled (§7.2).
