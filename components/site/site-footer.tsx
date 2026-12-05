import Link from "next/link";
import { GitBranch, ShieldCheck } from "lucide-react";
import { Logo } from "./logo";
import { REPO_URL, TEAM } from "@/lib/project";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-base-2">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="h-8 w-8" />
              <span className="text-[15px] font-semibold tracking-tight">
                Halkhata<span className="text-brand">IQ</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-2">
              Alternative credit scoring and digital bookkeeping for Bangladesh&apos;s
              informal micro-merchants.
            </p>
            <p className="bn mt-3 max-w-xs text-sm text-ink-3">
              বাংলাদেশের ক্ষুদ্র ব্যবসায়ীদের জন্য ডিজিটাল হালখাতা ও ক্রেডিট স্কোর।
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.12em] text-ink-3 uppercase">
              Prototype
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/demo" className="text-ink-2 hover:text-brand">
                  Merchant app flow
                </Link>
              </li>
              <li>
                <Link href="/lender" className="text-ink-2 hover:text-brand">
                  Lender console
                </Link>
              </li>
              <li>
                <Link href="/pipeline" className="text-ink-2 hover:text-brand">
                  AI pipeline
                </Link>
              </li>
              <li>
                <a
                  href={REPO_URL}
                  className="inline-flex items-center gap-1.5 text-ink-2 hover:text-brand"
                >
                  <GitBranch className="h-3.5 w-3.5" /> Source code
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.12em] text-ink-3 uppercase">
              Team
            </h2>
            <p className="mt-4 text-sm text-ink-2">
              {TEAM.name} · {TEAM.code}
            </p>
            <p className="mt-1 text-sm text-ink-3">{TEAM.university}</p>
            <p className="mt-3 text-sm text-ink-3">
              Aethermind 2026 · Round 1 · Fintech &amp; Financial Inclusion
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 sm:items-center">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-3 sm:mt-0" />
            <span>
              Round 1 static prototype. Every number on this site is synthetic
              demo data — no backend, database, or model is connected.
            </span>
          </p>
          <p>MIT licensed · © 2026 {TEAM.name}</p>
        </div>
      </div>
    </footer>
  );
}
