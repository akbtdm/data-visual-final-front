import { useMemo } from "react";
import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { Section } from "../components/Section";
import { Panel } from "../components/Panel";
import { ChartTooltip } from "../components/ChartTooltip";
import type { Listing } from "../types";
import {
  formatArea,
  formatKZT,
  formatNumber,
  formatPricePerM2,
  shortDistrict,
} from "../lib/format";

type Props = {
  listings: Listing[];
};

type Segment = "Новостройка" | "Вторичка";

const COLORS: Record<Segment, string> = {
  Новостройка: "#10b981",
  Вторичка: "#f43f5e",
};

const SEGMENT_LABEL: Record<Segment, string> = {
  Новостройка: "New-builds",
  Вторичка: "Secondary",
};

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

export function Segments({ listings }: Props) {
  const { newPoints, secPoints, stats } = useMemo(() => {
    const newPoints: { x: number; y: number; listing: Listing }[] = [];
    const secPoints: typeof newPoints = [];

    for (const l of listings) {
      if (l.Area_m2 == null || l.Price_KZT == null) continue;
      const point = { x: l.Area_m2, y: l.Price_KZT, listing: l };
      if (l.Is_NewBuild) newPoints.push(point);
      else secPoints.push(point);
    }

    const newPpm = newPoints
      .map((p) => p.listing.Price_per_m2)
      .filter((v): v is number => v != null);
    const secPpm = secPoints
      .map((p) => p.listing.Price_per_m2)
      .filter((v): v is number => v != null);

    const stats = {
      newCount: newPoints.length,
      secCount: secPoints.length,
      newMedianPpm: median(newPpm),
      secMedianPpm: median(secPpm),
      newMeanPrice:
        newPoints.reduce((s, p) => s + p.y, 0) / Math.max(1, newPoints.length),
      secMeanPrice:
        secPoints.reduce((s, p) => s + p.y, 0) / Math.max(1, secPoints.length),
    };

    return { newPoints, secPoints, stats };
  }, [listings]);

  const total = stats.newCount + stats.secCount;
  const newShare = total ? (stats.newCount / total) * 100 : 0;

  return (
    <Section
      id="segments"
      eyebrow="04 — Segments"
      title="New-builds vs secondary market"
      description="Each dot is a listing. New-builds (Новостройка) cluster differently from secondary (Вторичка) — both in floor area and total price."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel
          title="Headline comparison"
          description="Median ₸/m² and average total price per segment."
        >
          <div className="space-y-5">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: COLORS["Новостройка"] }}
                />
                <p className="text-sm font-semibold text-zinc-100">New-builds</p>
                <span className="ml-auto text-xs text-zinc-500">
                  {formatNumber(stats.newCount)} listings · {newShare.toFixed(0)}%
                </span>
              </div>
              <p className="font-display text-2xl font-semibold tabular-nums text-zinc-50">
                {formatPricePerM2(stats.newMedianPpm)}
              </p>
              <p className="text-xs text-zinc-400">
                Avg price {formatKZT(stats.newMeanPrice)}
              </p>
            </div>
            <div className="h-px w-full bg-white/5" />
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: COLORS["Вторичка"] }}
                />
                <p className="text-sm font-semibold text-zinc-100">Secondary</p>
                <span className="ml-auto text-xs text-zinc-500">
                  {formatNumber(stats.secCount)} listings · {(100 - newShare).toFixed(0)}%
                </span>
              </div>
              <p className="font-display text-2xl font-semibold tabular-nums text-zinc-50">
                {formatPricePerM2(stats.secMedianPpm)}
              </p>
              <p className="text-xs text-zinc-400">
                Avg price {formatKZT(stats.secMeanPrice)}
              </p>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
              <div className="flex h-full w-full">
                <div
                  className="h-full"
                  style={{
                    width: `${newShare}%`,
                    backgroundColor: COLORS["Новостройка"],
                  }}
                />
                <div
                  className="h-full"
                  style={{
                    width: `${100 - newShare}%`,
                    backgroundColor: COLORS["Вторичка"],
                  }}
                />
              </div>
            </div>
          </div>
        </Panel>

        <Panel
          className="lg:col-span-2"
          title="Area vs price"
          description="The fundamental scatter — every listing plotted by area (m²) and total price (KZT)."
        >
          <div className="h-[420px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 16, right: 16, bottom: 16, left: 16 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis
                  dataKey="x"
                  type="number"
                  name="Area"
                  unit=" m²"
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  dataKey="y"
                  type="number"
                  name="Price"
                  tickFormatter={(v: number) => formatKZT(v).replace(" ₸", "")}
                  axisLine={false}
                  tickLine={false}
                />
                <ZAxis range={[20, 20]} />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3", stroke: "rgba(255,255,255,0.2)" }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const p = payload[0].payload as { listing: Listing };
                    const l = p.listing;
                    return (
                      <ChartTooltip
                        title={l.Title || "Listing"}
                        items={[
                          {
                            label: "Segment",
                            value: l.Is_NewBuild ? "Новостройка" : "Вторичка",
                            swatch: l.Is_NewBuild ? COLORS["Новостройка"] : COLORS["Вторичка"],
                          },
                          { label: "District", value: l.District ? shortDistrict(l.District) : "—" },
                          { label: "Area", value: formatArea(l.Area_m2) },
                          { label: "Price", value: formatKZT(l.Price_KZT) },
                          { label: "₸/m²", value: formatPricePerM2(l.Price_per_m2) },
                        ]}
                      />
                    );
                  }}
                />
                <Scatter
                  name={SEGMENT_LABEL["Вторичка"]}
                  data={secPoints}
                  fill={COLORS["Вторичка"]}
                  fillOpacity={0.55}
                  stroke="none"
                />
                <Scatter
                  name={SEGMENT_LABEL["Новостройка"]}
                  data={newPoints}
                  fill={COLORS["Новостройка"]}
                  fillOpacity={0.55}
                  stroke="none"
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex items-center gap-4 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: COLORS["Новостройка"] }}
              />
              New-builds (n={formatNumber(stats.newCount)})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: COLORS["Вторичка"] }}
              />
              Secondary (n={formatNumber(stats.secCount)})
            </span>
          </div>
        </Panel>
      </div>
    </Section>
  );
}
