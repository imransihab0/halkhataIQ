/**
 * Deterministic formatters (no Intl) so the statically prerendered HTML and the
 * hydrated client render byte-for-byte match, and so Bangla digits and the
 * South Asian lakh/crore grouping behave identically in every browser.
 */

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

export type Lang = "bn" | "en";

/** 1234567 -> "12,34,567" (lakh/crore grouping, as used in Bangladesh). */
export function groupBD(n: number): string {
  const neg = n < 0;
  const digits = Math.abs(Math.round(n)).toString();
  let out: string;
  if (digits.length <= 3) {
    out = digits;
  } else {
    const last3 = digits.slice(-3);
    const rest = digits.slice(0, -3);
    const grouped = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    out = `${grouped},${last3}`;
  }
  return neg ? `-${out}` : out;
}

export function toBnDigits(s: string): string {
  return s.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

/** Number in the reader's script, with BD grouping. */
export function num(n: number, lang: Lang = "en"): string {
  const s = groupBD(n);
  return lang === "bn" ? toBnDigits(s) : s;
}

/** Taka amount, e.g. "৳ 42,500" / "৳ ৪২,৫০০". */
export function taka(n: number, lang: Lang = "en"): string {
  return `৳ ${num(n, lang)}`;
}

/** Compact taka for tight spaces: 1.2L / 4.3Cr (and Bangla equivalents). */
export function takaCompact(n: number, lang: Lang = "en"): string {
  const abs = Math.abs(n);
  const unit = (v: number, suffix: { bn: string; en: string }) => {
    const s = (Math.round(v * 10) / 10).toString();
    return `৳ ${lang === "bn" ? toBnDigits(s) : s}${lang === "bn" ? suffix.bn : suffix.en}`;
  };
  if (abs >= 1_00_00_000) return unit(n / 1_00_00_000, { bn: " কোটি", en: "Cr" });
  if (abs >= 1_00_000) return unit(n / 1_00_000, { bn: " লাখ", en: "L" });
  if (abs >= 1_000) return unit(n / 1_000, { bn: " হাজার", en: "K" });
  return taka(n, lang);
}

/** Decimal number in the reader's script: 1.75 -> "1.75" / "১.৭৫". */
export function dec(n: number, lang: Lang = "en", digits = 2): string {
  const [whole, frac] = n.toFixed(digits).split(".");
  const joined = frac ? `${groupBD(Number(whole))}.${frac}` : groupBD(Number(whole));
  return lang === "bn" ? toBnDigits(joined) : joined;
}

export function pct(n: number, lang: Lang = "en", digits = 0): string {
  const s = n.toFixed(digits);
  return `${lang === "bn" ? toBnDigits(s) : s}%`;
}

const BN_MONTHS = [
  "জানু", "ফেব", "মার্চ", "এপ্রি", "মে", "জুন",
  "জুলা", "আগ", "সেপ্ট", "অক্টো", "নভে", "ডিসে",
] as const;
const EN_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

export function monthLabel(index: number, lang: Lang = "en"): string {
  return lang === "bn" ? BN_MONTHS[index % 12] : EN_MONTHS[index % 12];
}

/** "2026-11-28" -> "28 Nov" / "২৮ নভে" */
export function dayLabel(iso: string, lang: Lang = "en"): string {
  const [, m, d] = iso.split("-").map(Number);
  const day = lang === "bn" ? toBnDigits(String(d)) : String(d);
  return `${day} ${monthLabel(m - 1, lang)}`;
}
