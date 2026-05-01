import { Section } from "../components/Section";
import { StatCard } from "../components/StatCard";
import { Panel } from "../components/Panel";
import type { Summary } from "../types";
import { formatArea, formatKZT, formatNumber, formatPricePerM2 } from "../lib/format";

type OverviewProps = { summary: Summary };

const ROW_LABELS: Record<string, string> = {
  count: "n",
  mean: "Mean",
  std: "Std dev",
  min: "Min",
  "25%": "25th %",
  "50%": "Median",
  "75%": "75th %",
  max: "Max",
};

const COL_LABELS: Record<string, string> = {
  Price_KZT: "Price (₸)",
  Price_per_m2: "₸/m²",
  Area_m2: "Area (m²)",
  Rooms: "Rooms",
  Current_Floor: "Floor",
  Total_Floors: "Floors",
  Build_Year: "Build year",
  Ceiling_Height: "Ceiling (m)",
};

function formatCell(col: string, value: number | null): string {
  if (value === null) return "—";
  if (col === "Price_KZT") return formatKZT(value);
  if (col === "Price_per_m2") return formatPricePerM2(value);
  if (col === "Area_m2") return formatArea(value);
  if (col === "Build_Year") return String(Math.round(value));
  if (col === "Rooms" || col === "Current_Floor" || col === "Total_Floors") {
    return formatNumber(value);
  }
  return value.toFixed(2);
}

export function Overview({ summary }: OverviewProps) {
  const newShare = summary.totalListings
    ? Math.round((summary.newBuilds / summary.totalListings) * 100)
    : 0;

  return (
    <Section
      id="overview"
      eyebrow="01 — Snapshot"
      title="The market at a glance"
      description={`Across ${summary.districtCount} districts and ${formatNumber(summary.totalListings)} apartment listings, here's the headline economic picture.`}
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard
          label="Listings"
          value={formatNumber(summary.totalListings)}
          hint={`${summary.districtCount} districts`}
          accent="cyan"
        />
        <StatCard
          label="Median ₸/m²"
          value={formatPricePerM2(summary.medianPricePerM2)}
          hint={`Mean ${formatPricePerM2(summary.meanPricePerM2)}`}
          accent="violet"
        />
        <StatCard
          label="Median price"
          value={formatKZT(summary.medianPrice)}
          hint={`Range ${formatKZT(summary.minPrice)} – ${formatKZT(summary.maxPrice)}`}
          accent="default"
        />
        <StatCard
          label="Median area"
          value={formatArea(summary.medianArea)}
          hint={`Mean ${formatArea(summary.meanArea)}`}
          accent="emerald"
        />
        <StatCard
          label="New-builds"
          value={`${formatNumber(summary.newBuilds)}`}
          hint={`${newShare}% of listings`}
          accent="amber"
        />
        <StatCard
          label="Secondary"
          value={`${formatNumber(summary.secondary)}`}
          hint={`${100 - newShare}% of listings`}
          accent="rose"
        />
      </div>

      <Panel
        className="mt-8"
        title="Descriptive statistics"
        description="Summary stats for the core numerical columns in the cleaned dataset."
      >
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-zinc-400">
                <th className="py-2.5 pl-2 text-left font-medium">Statistic</th>
                {summary.describe.columns.map((col) => (
                  <th key={col} className="py-2.5 px-3 text-right font-medium">
                    {COL_LABELS[col] ?? col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {summary.describe.index.map((rowKey, i) => (
                <tr key={rowKey} className="text-zinc-200 hover:bg-white/[0.03]">
                  <td className="py-2.5 pl-2 text-left text-xs font-semibold text-zinc-300">
                    {ROW_LABELS[rowKey] ?? rowKey}
                  </td>
                  {summary.describe.columns.map((col, j) => (
                    <td
                      key={col}
                      className="px-3 py-2.5 text-right tabular-nums text-zinc-200"
                    >
                      {formatCell(col, summary.describe.values[i][j])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </Section>
  );
}
