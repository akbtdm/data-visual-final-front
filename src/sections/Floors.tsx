import { Section } from "../components/Section";
import { Panel } from "../components/Panel";
import type { BuildingTypeRow, FloorRow } from "../types";
import { formatKZT, formatNumber, formatPricePerM2 } from "../lib/format";

type FloorsProps = {
  rows: FloorRow[];
  buildingTypes: BuildingTypeRow[];
};

const FLOOR_COLOR: Record<string, string> = {
  First: "#10b981",
  Middle: "#60a5fa",
  Last: "#f59e0b",
};

const FLOOR_LABEL: Record<string, string> = {
  First: "First floor",
  Middle: "Middle floors",
  Last: "Last floor",
};

const FLOOR_BLURB: Record<string, string> = {
  First: "Often discounted in old stock, but frequently re-purposed as commercial space — pulling the average up.",
  Middle: "The bulk of the market — quietest, most balanced pricing.",
  Last: "Penthouses and top-floor units skew this category higher despite occasional roof concerns.",
};

export function Floors({ rows, buildingTypes }: FloorsProps) {
  const totalListings = rows.reduce((s, r) => s + r.listings, 0) || 1;
  const sortedFloors = [...rows].sort((a, b) => b.avgPrice - a.avgPrice);

  return (
    <>
      <Section
        id="floors"
        eyebrow="Q3 — Floor level"
        title="First, middle, or last floor — which is most expensive?"
        description="Total price (KZT) by floor position. Sample sizes shown so you can sanity-check the means."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {sortedFloors.map((r) => {
            const color = FLOOR_COLOR[r.floorLevel] ?? "#a1a1aa";
            const share = (r.listings / totalListings) * 100;
            return (
              <Panel key={r.floorLevel} className="relative overflow-hidden">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1"
                  style={{ background: color }}
                />
                <p className="stat-label">{FLOOR_LABEL[r.floorLevel] ?? r.floorLevel}</p>
                <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-zinc-50">
                  {formatKZT(r.avgPrice)}
                </p>
                <p className="mt-1 text-sm text-zinc-400">
                  Median {formatKZT(r.medianPrice)}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-zinc-400">
                  <span>{formatNumber(r.listings)} listings</span>
                  <span className="tabular-nums">{share.toFixed(1)}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${share}%`, background: color }}
                  />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-zinc-500">
                  {FLOOR_BLURB[r.floorLevel]}
                </p>
              </Panel>
            );
          })}
        </div>
      </Section>

      <Section
        id="building-types"
        eyebrow="Q4 — Building type"
        title="Khrushchevka vs mid-rise vs modern high-rise"
        description="Comparing total price and ₸/m² across three building eras: 5-floor walk-ups, mid-rises, and modern 12+ floor towers."
      >
        <Panel padding={false}>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">Building type</th>
                  <th className="px-3 py-3 text-right font-medium">Mean price</th>
                  <th className="px-3 py-3 text-right font-medium">Median price</th>
                  <th className="px-3 py-3 text-right font-medium">Mean ₸/m²</th>
                  <th className="px-3 py-3 text-right font-medium">Median ₸/m²</th>
                  <th className="px-5 py-3 text-right font-medium">n</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {buildingTypes.map((r) => (
                  <tr key={r.buildingType} className="text-zinc-200 hover:bg-white/[0.03]">
                    <td className="px-5 py-3 font-medium text-zinc-100">{r.buildingType}</td>
                    <td className="px-3 py-3 text-right tabular-nums">
                      {formatKZT(r.Price_KZT_mean)}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-zinc-400">
                      {formatKZT(r.Price_KZT_median)}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums">
                      {formatPricePerM2(r.Price_per_m2_mean)}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-zinc-400">
                      {formatPricePerM2(r.Price_per_m2_median)}
                    </td>
                    <td className="px-5 py-3 text-right tabular-nums text-zinc-400">
                      {formatNumber(r.Price_KZT_count)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </Section>
    </>
  );
}
