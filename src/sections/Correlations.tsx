import { Section } from "../components/Section";
import { Panel } from "../components/Panel";
import type { Matrix } from "../types";

type Props = { matrix: Matrix };

const COL_LABELS: Record<string, string> = {
  Price_KZT: "Price",
  Price_per_m2: "₸/m²",
  Area_m2: "Area",
  Rooms: "Rooms",
  Current_Floor: "Floor",
  Total_Floors: "Floors",
  Build_Year: "Year",
  Ceiling_Height: "Ceiling",
};

function colorFor(v: number): string {
  // -1 → blue, 0 → neutral, +1 → red
  const t = Math.max(-1, Math.min(1, v));
  const intensity = Math.abs(t);
  if (t >= 0) {
    const r = Math.round(248 - 60 * (1 - intensity));
    const g = Math.round(113 - 90 * (1 - intensity));
    const b = Math.round(113 - 60 * (1 - intensity));
    return `rgba(${r}, ${g}, ${b}, ${0.18 + 0.7 * intensity})`;
  }
  const r = Math.round(96 - 40 * (1 - intensity));
  const g = Math.round(165 - 80 * (1 - intensity));
  const b = Math.round(250 - 30 * (1 - intensity));
  return `rgba(${r}, ${g}, ${b}, ${0.18 + 0.7 * intensity})`;
}

export function Correlations({ matrix }: Props) {
  const labels = matrix.columns.map((c) => COL_LABELS[c] ?? c);

  return (
    <Section
      id="correlations"
      eyebrow="03 — Correlations"
      title="What moves the price?"
      description="Pearson correlations between the core numerical variables. Use it to spot multi-collinearity and the strongest predictors of price."
    >
      <Panel>
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-1 text-xs">
            <thead>
              <tr>
                <th aria-hidden />
                {labels.map((c) => (
                  <th
                    key={c}
                    className="px-2 py-2 text-center text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.index.map((rowKey, i) => (
                <tr key={rowKey}>
                  <th
                    scope="row"
                    className="pr-3 text-right text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    {COL_LABELS[rowKey] ?? rowKey}
                  </th>
                  {matrix.columns.map((_, j) => {
                    const v = matrix.values[i][j];
                    if (v === null) {
                      return (
                        <td
                          key={j}
                          className="h-12 w-16 rounded-md border border-white/5 text-center text-zinc-500"
                        >
                          —
                        </td>
                      );
                    }
                    return (
                      <td
                        key={j}
                        className="relative h-12 min-w-16 rounded-md border border-white/5 text-center font-mono text-[11px] font-semibold tabular-nums text-zinc-50"
                        style={{ backgroundColor: colorFor(v) }}
                      >
                        {v.toFixed(2)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex items-center gap-3 text-xs text-zinc-500">
          <span>Negative</span>
          <div
            className="h-2 w-40 rounded-full"
            style={{
              background:
                "linear-gradient(to right, rgba(96,165,250,0.85), rgba(255,255,255,0.05), rgba(248,113,113,0.85))",
            }}
          />
          <span>Positive</span>
        </div>
      </Panel>
    </Section>
  );
}
