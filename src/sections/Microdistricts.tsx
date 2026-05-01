import { Section } from "../components/Section";
import { Panel } from "../components/Panel";
import type { MicrodistrictRow } from "../types";
import { formatNumber, formatPricePerM2 } from "../lib/format";

type Props = { rows: MicrodistrictRow[] };

export function Microdistricts({ rows }: Props) {
  const max = rows[0]?.avgPricePerM2 ?? 1;

  return (
    <Section
      id="microdistricts"
      eyebrow="Q5 — Micro-districts"
      title="The most expensive streets and micro-districts"
      description="Top 10 micro-districts (filtered to ≥3 listings) ranked by mean ₸/m². Mirass and Aль-Фараби area dominate the top of the leaderboard."
    >
      <Panel padding={false}>
        <ol className="divide-y divide-white/5">
          {rows.map((r, idx) => {
            const share = max ? (r.avgPricePerM2 / max) * 100 : 0;
            return (
              <li
                key={r.microdistrict}
                className="grid grid-cols-[36px_1fr_auto] items-center gap-4 px-5 py-4 transition hover:bg-white/[0.03] sm:grid-cols-[36px_1fr_180px_auto]"
              >
                <span className="font-mono text-xs font-semibold text-zinc-500">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-medium text-zinc-100">{r.microdistrict}</p>
                  <p className="text-xs text-zinc-500">{formatNumber(r.listings)} listings</p>
                </div>
                <div className="hidden sm:block">
                  <div className="h-1.5 w-full rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-glow-violet to-accent-400"
                      style={{ width: `${share}%` }}
                    />
                  </div>
                </div>
                <p className="text-right font-display text-sm font-semibold tabular-nums text-zinc-50">
                  {formatPricePerM2(r.avgPricePerM2)}
                </p>
              </li>
            );
          })}
        </ol>
      </Panel>
    </Section>
  );
}
