import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Section } from "../components/Section";
import { Panel } from "../components/Panel";
import { ChartTooltip } from "../components/ChartTooltip";
import type { BuildYearRow } from "../types";
import { formatNumber, formatPricePerM2 } from "../lib/format";

type Props = { rows: BuildYearRow[] };

export function BuildYear({ rows }: Props) {
  const data = [...rows].sort((a, b) => a.buildYear - b.buildYear);
  const showLine = data.length >= 2;
  const showVolume = data.length >= 1;

  return (
    <Section
      id="build-year"
      eyebrow="Q6 — Build year"
      title="How does ₸/m² shift with construction year?"
      description="Median and mean ₸/m² grouped by build year (cohorts with at least 3 listings). The current dataset is dominated by 2025–2026 deliveries — extending the year range would tell more of the story."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel
          className="lg:col-span-2"
          title="Median & mean ₸/m² by year"
          description={showLine ? undefined : "Only one cohort has enough listings — extend the dataset for a richer time series."}
        >
          <div className="h-[340px] w-full">
            {showLine ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 16, right: 24, bottom: 8, left: 8 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="buildYear" axisLine={false} tickLine={false} />
                  <YAxis
                    tickFormatter={(v: number) => formatPricePerM2(v).replace(" ₸/m²", "")}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ stroke: "rgba(255,255,255,0.15)" }}
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      const p = payload[0].payload as BuildYearRow;
                      return (
                        <ChartTooltip
                          title={`Built in ${label}`}
                          items={[
                            {
                              label: "Median ₸/m²",
                              value: formatPricePerM2(p.medianPricePerM2),
                              swatch: "#60a5fa",
                            },
                            {
                              label: "Mean ₸/m²",
                              value: formatPricePerM2(p.avgPricePerM2),
                              swatch: "#8b5cf6",
                            },
                            { label: "Listings", value: formatNumber(p.listings) },
                          ]}
                        />
                      );
                    }}
                  />
                  <Legend
                    verticalAlign="top"
                    height={28}
                    iconType="circle"
                    wrapperStyle={{ fontSize: 12 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="medianPricePerM2"
                    name="Median ₸/m²"
                    stroke="#60a5fa"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#60a5fa", strokeWidth: 0 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="avgPricePerM2"
                    name="Mean ₸/m²"
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                    strokeDasharray="6 4"
                    dot={{ r: 4, fill: "#8b5cf6", strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="grid h-full place-items-center text-sm text-zinc-500">
                Not enough yearly cohorts for a time series.
              </div>
            )}
          </div>
        </Panel>

        <Panel title="Listings volume" description="Sample sizes by year — useful to interpret the price line.">
          <div className="h-[340px] w-full">
            {showVolume ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 16, right: 16, bottom: 8, left: 0 }}>
                  <defs>
                    <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="buildYear" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      const p = payload[0].payload as BuildYearRow;
                      return (
                        <ChartTooltip
                          title={`Built in ${label}`}
                          items={[
                            { label: "Listings", value: formatNumber(p.listings), swatch: "#10b981" },
                          ]}
                        />
                      );
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="listings"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="url(#volGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="grid h-full place-items-center text-sm text-zinc-500">
                No data
              </div>
            )}
          </div>
        </Panel>
      </div>
    </Section>
  );
}
