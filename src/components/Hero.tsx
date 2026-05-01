import type { Summary } from "../types";
import { formatNumber } from "../lib/format";

type HeroProps = {
  summary: Summary | null;
};

export function Hero({ summary }: HeroProps) {
  return (
    <header className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-faint [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-accent-500/20 blur-3xl"
      />
      <div className="container-page relative pt-20 pb-12 sm:pt-28 sm:pb-16">
        <div className="flex items-center gap-2">
          <span className="pill">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live dataset
          </span>
          <span className="pill">krisha.kz · Almaty</span>
        </div>
        <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl">
          Almaty Housing Market{" "}
          <span className="bg-gradient-to-r from-accent-400 via-glow-violet to-glow-cyan bg-clip-text text-transparent">
            Analytics Dashboard
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          An interactive deep-dive into{" "}
          <span className="font-semibold text-zinc-50">
            {summary ? formatNumber(summary.totalListings) : "1,900+"}
          </span>{" "}
          apartment listings across {summary?.districtCount ?? 9} Almaty districts — pricing,
          density, building types, and the patterns that move ₸ per square meter.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#overview"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-white"
          >
            Explore the data
            <svg
              aria-hidden
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
          <a
            href="#questions"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:bg-white/10"
          >
            Six analytical questions
          </a>
        </div>
      </div>
    </header>
  );
}
