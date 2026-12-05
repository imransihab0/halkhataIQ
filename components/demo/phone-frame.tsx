"use client";

import { Battery, Signal, Wifi } from "lucide-react";
import type { Lang } from "@/lib/format";
import { toBnDigits } from "@/lib/format";

/**
 * Device shell for the merchant app. The screen is a light surface on purpose:
 * the app is used in daylight, in a shop, by someone who may not read much —
 * so it gets big type, high contrast and Bangla first.
 */
export function PhoneFrame({
  children,
  lang,
  onLangChange,
  className = "",
}: {
  children: React.ReactNode;
  lang: Lang;
  onLangChange: (l: Lang) => void;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[372px] rounded-[46px] border-[9px] border-[#151917] bg-[#151917] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.06)] ${className}`}
    >
      {/* side buttons */}
      <span className="absolute top-[128px] -left-[11px] h-14 w-[3px] rounded-l bg-[#2a2f2c]" aria-hidden="true" />
      <span className="absolute top-[196px] -left-[11px] h-10 w-[3px] rounded-l bg-[#2a2f2c]" aria-hidden="true" />
      <span className="absolute top-[150px] -right-[11px] h-20 w-[3px] rounded-r bg-[#2a2f2c]" aria-hidden="true" />

      <div className="relative aspect-[372/760] overflow-hidden rounded-[38px] bg-paper">
        {/* status bar */}
        <div className="absolute inset-x-0 top-0 z-30 flex h-11 items-center justify-between px-5 pt-1 text-paper-ink">
          <span className="text-[13px] font-semibold [font-variant-numeric:tabular-nums]">
            {lang === "bn" ? toBnDigits("৯:৪১") : "9:41"}
          </span>
          <span className="absolute top-2 left-1/2 h-[26px] w-[88px] -translate-x-1/2 rounded-full bg-[#151917]" aria-hidden="true" />
          <span className="flex items-center gap-1.5">
            <Signal className="h-3.5 w-3.5" />
            <Wifi className="h-3.5 w-3.5" />
            <Battery className="h-4 w-4" />
          </span>
        </div>

        {/* in-app language switch — part of the product, not the website */}
        <div className="absolute top-12 right-3 z-30">
          <div
            className="flex items-center gap-0.5 rounded-full border border-paper-line bg-paper-2 p-0.5"
            role="group"
            aria-label="App language"
          >
            {(["bn", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => onLangChange(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  lang === l
                    ? "bg-[color:var(--color-brand-2)] text-white"
                    : "text-paper-ink-3 hover:text-paper-ink"
                } ${l === "bn" ? "bn" : ""}`}
              >
                {l === "bn" ? "বাংলা" : "EN"}
              </button>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 pt-11">{children}</div>

        {/* home indicator */}
        <span className="absolute bottom-1.5 left-1/2 z-30 h-1 w-28 -translate-x-1/2 rounded-full bg-paper-ink/25" aria-hidden="true" />
      </div>
    </div>
  );
}
