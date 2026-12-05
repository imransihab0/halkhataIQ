import type { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
  tight = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-6xl px-4 sm:px-6 ${
        tight ? "py-14 sm:py-16" : "py-20 sm:py-28"
      } ${className}`}
    >
      {children}
    </section>
  );
}

export function Kicker({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-[11px] font-semibold tracking-[0.16em] text-brand uppercase ${className}`}
    >
      {children}
    </p>
  );
}

export function SectionHead({
  kicker,
  title,
  bn,
  lead,
  align = "left",
}: {
  kicker: string;
  title: ReactNode;
  bn?: string;
  lead?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      data-reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <Kicker>{kicker}</Kicker>
      <h2 className="mt-3 text-[26px] leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {bn && <p className="bn mt-2.5 text-lg text-ink-2">{bn}</p>}
      {lead && (
        <p className="mt-4 text-[15px] leading-relaxed text-ink-2 sm:text-base">
          {lead}
        </p>
      )}
    </div>
  );
}

export function Card({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return (
    <Tag
      className={`rounded-2xl border border-line bg-surface p-5 sm:p-6 ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Stat tile: label (sentence case) · value · optional note. */
export function StatTile({
  label,
  value,
  note,
  accent = false,
}: {
  label: string;
  value: string;
  note?: string;
  accent?: boolean;
}) {
  return (
    <div
      data-reveal
      className="rounded-2xl border border-line bg-surface p-5"
    >
      <p
        className={`text-[28px] leading-none font-semibold tracking-tight sm:text-[34px] ${
          accent ? "text-brand" : ""
        }`}
      >
        {value}
      </p>
      <p className="mt-2.5 text-sm font-medium">{label}</p>
      {note && <p className="mt-1 text-xs leading-relaxed text-ink-3">{note}</p>}
    </div>
  );
}

export function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "brand" | "amber";
}) {
  const tones = {
    neutral: "border-line bg-surface-2 text-ink-2",
    brand: "border-brand/25 bg-brand/10 text-brand",
    amber: "border-amber/25 bg-amber/10 text-amber",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/** Thin hairline divider that fades at both ends. */
export function Seam() {
  return <div className="hair mx-auto h-px w-full max-w-6xl" />;
}
