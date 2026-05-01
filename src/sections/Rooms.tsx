import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Section } from "../components/Section";
import { Panel } from "../components/Panel";
import { ChartTooltip } from "../components/ChartTooltip";
import type { RoomsAnswer } from "../types";
import { formatNumber, formatPricePerM2 } from "../lib/format";

type RoomsProps = { rooms: RoomsAnswer };

function describeCorr(r: number): { label: string; tone: string } {
  const a = Math.abs(r);
  if (a < 0.1) return { label: "negligible", tone: "text-zinc-300" };
  if (a < 0.3) return { label: "weak", tone: "text-amber-300" };
  if (a < 0.5) return { label: "moderate", tone: "text-cyan-300" };
  if (a < 0.7) return { label: "strong", tone: "text-emerald-300" };
  return { label: "very strong", tone: "text-violet-300" };
}

export function Rooms({ rooms }: RoomsProps) {
  const pearsonDesc = describeCorr(rooms.pearson);
  const spearmanDesc = describeCorr(rooms.spearman);

  const data = [...rooms.byRoomCount]
    .filter((r) => r.rooms !== null && r.rooms !== undefined)
    .sort((a, b) => a.rooms - b.rooms)
    .map((r) => ({ ...r, label: `${r.rooms}-комн.` }));

  return (
    <Section
      id="rooms"
      eyebrow="Q2 — Rooms"
      title="Does an extra room mean a higher ₸/m²?"
      description="Pearson and Spearman correlations + the per-room-count breakdown. The relationship turns out to be weak — district and location do far more work."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-1" title="Correlation">
          <div className="space-y-5">
            <div>
              <p className="stat-label">Pearson</p>
              <p className="mt-2 font-display text-4xl font-semibold tabular-nums text-zinc-50">
                {rooms.pearson.toFixed(3)}
              </p>
              <p className={`mt-1 text-sm ${pearsonDesc.tone}`}>
                {pearsonDesc.label} positive linear relationship
              </p>
            </div>
            <div className="h-px w-full bg-white/5" />
            <div>
              <p className="stat-label">Spearman</p>
              <p className="mt-2 font-display text-4xl font-semibold tabular-nums text-zinc-50">
                {rooms.spearman.toFixed(3)}
              </p>
              <p className={`mt-1 text-sm ${spearmanDesc.tone}`}>
                {spearmanDesc.label} rank correlation
              </p>
            </div>
            <p className="text-xs leading-relaxed text-zinc-500">
              A weak coefficient means more rooms doesn't reliably predict a higher price per
              m². Premium small studios and large family flats price across a wide range.
            </p>
          </div>
        </Panel>

        <Panel
          className="lg:col-span-2"
          title="Average ₸/m² by room count"
          description="Group means with sample sizes."
        >
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 16, right: 16, bottom: 8, left: 8 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="label" axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v: number) =>
                    formatPricePerM2(v).replace(" ₸/m²", "")
                  }
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const p = payload[0].payload as (typeof data)[number];
                    return (
                      <ChartTooltip
                        title={p.label}
                        items={[
                          {
                            label: "Avg ₸/m²",
                            value: formatPricePerM2(p.avgPricePerM2),
                            swatch: "#8b5cf6",
                          },
                          { label: "Listings", value: formatNumber(p.listings) },
                        ]}
                      />
                    );
                  }}
                />
                <Bar
                  dataKey="avgPricePerM2"
                  radius={[8, 8, 0, 0]}
                  fill="url(#roomsGradient)"
                />
                <defs>
                  <linearGradient id="roomsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
    </Section>
  );
}
