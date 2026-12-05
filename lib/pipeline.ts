import type { TX } from "./i18n";

/** The five stages a submission passes through. Shared by the landing
 *  teaser and the full /pipeline page so the story can never drift. */
export type Stage = {
  n: string;
  key: string;
  title: TX;
  summary: TX;
  does: string[];
  outputs: string;
  stack: string[];
  built: "round1" | "build";
};

export const STAGES: Stage[] = [
  {
    n: "01",
    key: "capture",
    title: { bn: "ছবি পরিষ্কার করা", en: "Capture & clean" },
    summary: {
      bn: "খাতার ছবি সোজা, পরিষ্কার ও পড়ার উপযোগী করা হয়।",
      en: "A phone photo of a ledger page becomes a flat, legible scan.",
    },
    does: [
      "Page-boundary detection and perspective correction, so a photo taken at an angle reads as a flat page",
      "Deskew, shadow flattening and adaptive thresholding for low-light shop interiors",
      "Line and cell segmentation to recover the ruled table structure before any text is read",
      "Quality gate: a blurred or cropped page is rejected with guidance instead of being silently mis-read",
    ],
    outputs: "A rectified page image plus a row/column grid",
    stack: ["OpenCV", "Perspective transform", "Adaptive threshold"],
    built: "build",
  },
  {
    n: "02",
    key: "read",
    title: { bn: "লেখা পড়া", en: "Read the entries" },
    summary: {
      bn: "বাংলা ও ইংরেজি হাতের লেখা এবং সংখ্যা আলাদা করে পড়া হয়।",
      en: "Bangla and English handwriting, numerals and amounts are extracted per cell.",
    },
    does: [
      "Handwritten Bangla and English numeral recognition on the amount columns, where accuracy matters most",
      "Named-entity parsing for the customer column so repeat customers link across pages",
      "A separate parser for bKash and Nagad merchant statements (transaction type, counterparty, amount, timestamp)",
      "Per-field confidence; anything below threshold is sent back to the merchant for a one-tap confirmation",
    ],
    outputs: "Structured rows: date, customer, item, amount, amount paid, confidence",
    stack: ["Bangla OCR", "CRNN / transformer decoder", "MFS statement parser"],
    built: "build",
  },
  {
    n: "03",
    key: "verify",
    title: { bn: "সত্যতা যাচাই", en: "Verify & detect tampering" },
    summary: {
      bn: "বানানো বা ফোলানো হিসাব ধরার জন্য একাধিক পরীক্ষা চালানো হয়।",
      en: "Several independent checks run before any number is allowed to affect a score.",
    },
    does: [
      "Perceptual hashing against the merchant's own history, so the same page cannot be submitted twice",
      "Digit-distribution tests that catch invented figures clustering on round numbers",
      "Day-on-day growth plausibility against the merchant's own baseline and the local segment",
      "Reconciliation of ledger totals against the bKash/Nagad statement — the gap itself becomes a feature",
    ],
    outputs: "An integrity verdict with a reviewable reason for every flag",
    stack: ["Perceptual hash", "Isolation Forest", "Rule + statistical tests"],
    built: "build",
  },
  {
    n: "04",
    key: "features",
    title: { bn: "ফিচার তৈরি", en: "Engineer the features" },
    summary: {
      bn: "কাঁচা এন্ট্রি থেকে ঋণযোগ্যতার প্রকৃত সংকেত বের করা হয়।",
      en: "Raw rows become the handful of behaviours that actually predict repayment.",
    },
    does: [
      "Cash-flow stability: dispersion of daily takings over rolling windows, not just the average",
      "Baki recovery velocity: how fast credit extended to customers actually comes back",
      "Inflow regularity: active trading days, MFS share of takings, gaps in trading",
      "Supplier cadence and seasonality exposure (Eid, harvest, monsoon) as explicit features",
    ],
    outputs: "A versioned feature vector, stored with the evidence it came from",
    stack: ["pandas", "Rolling-window stats", "Feature store"],
    built: "build",
  },
  {
    n: "05",
    key: "score",
    title: { bn: "স্কোর ও ব্যাখ্যা", en: "Score & explain" },
    summary: {
      bn: "ঝুঁকির পূর্বাভাসের সাথে স্পষ্ট কারণ জানানো হয়, যাতে ঋণ অফিসার সিদ্ধান্ত নিতে পারেন।",
      en: "A default-risk prediction, a 300–850 score, and the reasons behind it.",
    },
    does: [
      "Gradient-boosted classifier predicting probability of default, calibrated to a 300–850 band",
      "SHAP attributions per application, so a loan officer sees which behaviours moved the number",
      "An adverse-action reason list, so a declined merchant is told what to improve",
      "Model and feature versions recorded with every decision, so any past file can be re-audited",
    ],
    outputs: "Score, PD, recommended limit, and a ranked explanation",
    stack: ["XGBoost", "SHAP", "Calibration + model registry"],
    built: "build",
  },
];
