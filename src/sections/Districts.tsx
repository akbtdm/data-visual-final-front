import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Section } from "../components/Section";
import { Panel } from "../components/Panel";
import { ChartTooltip } from "../components/ChartTooltip";
import type { DistrictRow } from "../types";
import { formatNumber, formatPricePerM2, shortDistrict } from "../lib/format";

type DistrictsProps = { rows: DistrictRow[] };

const COLOR_HIGH = "#60a5fa";
const COLOR_LOW = "#1e3a8a";

function lerpColor(t: number) {
  const c1 = { r: 0x1e, g: 0x3a, b: 0x8a };
  const c2 = { r: 0x60, g: 0xa5, b: 0xfa };
  const r = Math.round(c1.r + (c2.r - c1.r) * t);
  const g = Math.round(c1.g + (c2.g - c1.g) * t);
  const b = Math.round(c1.b + (c2.b - c1.b) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

export function Districts({ rows }: DistrictsProps) {
  const data = useMemo(
    () =>
      [...rows]
        .sort((a, b) => a.avgPricePerM2 - b.avgPricePerM2)
        .map((r) => ({ ...r, shortName: shortDistrict(r.district) })),
    [rows]
  );

  const min = data[0]?.avgPricePerM2 ?? 0;
  const max = data[data.length - 1]?.avgPricePerM2 ?? 1;
  const range = max - min || 1;

  const top = data[data.length - 1];
  const bottom = data[0];
  const diff = top && bottom ? ((top.avgPricePerM2 - bottom.avgPricePerM2) / bottom.avgPricePerM2) * 100 : 0;

  return (
    <Section
      id="districts"
      eyebrow="Q1 — Districts"
      title="Where in Almaty is a square meter most expensive?"
      description="Average ₸/m² per district. Bostandyk and Medeu price like a different city; Turksib and Naurızbay sit on the opposite end."
      badge={
        top && bottom ? (
          <div className="flex flex-wrap gap-2">
            <span className="pill">
              Top: <strong className="font-semibold text-zinc-100">{shortDistrict(top.district)}</strong>
            </span>
            <span className="pill">
              Cheapest:{" "}
              <strong className="font-semibold text-zinc-100">
                {shortDistrict(bottom.district)}
              </strong>
            </span>
            <span className="pill">+{diff.toFixed(0)}% spread</span>
          </div>
        ) : undefined
      }
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <Panel
          className="lg:col-span-3"
          title="Average ₸/m² by district"
          description="Sorted ascending. Color intensity scales with the average price per m²."
        >
          <div className="h-[420px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 8, right: 32, bottom: 8, left: 12 }}
              >
                <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.06)" />
                <XAxis
                  type="number"
                  tickFormatter={(v: number) => formatPricePerM2(v).replace(" ₸/m²", "")}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="shortName"
                  axisLine={false}
                  tickLine={false}
                  width={120}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const p = payload[0].payload as DistrictRow;
                    return (
                      <ChartTooltip
                        title={p.district}
                        items={[
                          { label: "Avg ₸/m²", value: formatPricePerM2(p.avgPricePerM2), swatch: COLOR_HIGH },
                          { label: "Median", value: formatPricePerM2(p.medianPricePerM2) },
                          { label: "Listings", value: formatNumber(p.listings) },
                        ]}
                      />
                    );
                  }}
                />
                <Bar dataKey="avgPricePerM2" radius={[0, 6, 6, 0]}>
                  {data.map((d, i) => {
                    const t = (d.avgPricePerM2 - min) / range;
                    return <Cell key={i} fill={lerpColor(t)} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            Color: <span style={{ color: COLOR_LOW }}>lower</span> →{" "}
            <span style={{ color: COLOR_HIGH }}>higher</span> average price per m².
          </p>
        </Panel>

        <Panel
          className="lg:col-span-2"
          title="Detailed table"
          description="Mean and median ₸/m² with sample sizes."
          padding={false}
        >
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">District</th>
                  <th className="px-3 py-3 text-right font-medium">Avg ₸/m²</th>
                  <th className="px-3 py-3 text-right font-medium">Median</th>
                  <th className="px-5 py-3 text-right font-medium">n</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[...rows]
                  .sort((a, b) => b.avgPricePerM2 - a.avgPricePerM2)
                  .map((r) => (
                    <tr key={r.district} className="text-zinc-200 hover:bg-white/[0.03]">
                      <td className="px-5 py-3 font-medium text-zinc-100">
                        {shortDistrict(r.district)}
                      </td>
                      <td className="px-3 py-3 text-right tabular-nums">
                        {formatPricePerM2(r.avgPricePerM2)}
                      </td>
                      <td className="px-3 py-3 text-right tabular-nums text-zinc-400">
                        {formatPricePerM2(r.medianPricePerM2)}
                      </td>
                      <td className="px-5 py-3 text-right tabular-nums text-zinc-400">
                        {formatNumber(r.listings)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </Section>
  );
}
