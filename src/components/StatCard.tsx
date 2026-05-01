import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  accent?: "default" | "violet" | "emerald" | "amber" | "rose" | "cyan";
};

const accentMap: Record<NonNullable<StatCardProps["accent"]>, string> = {
  default: "from-accent-500/20 via-accent-500/5",
  violet: "from-glow-violet/25 via-glow-violet/5",
  emerald: "from-glow-emerald/25 via-glow-emerald/5",
  amber: "from-glow-amber/25 via-glow-amber/5",
  rose: "from-glow-rose/25 via-glow-rose/5",
  cyan: "from-glow-cyan/25 via-glow-cyan/5",
};

export function StatCard({ label, value, hint, accent = "default" }: StatCardProps) {
  return (
    <div className="panel relative overflow-hidden p-5 sm:p-6">
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accentMap[accent]} to-transparent opacity-80`}
      />
      <div className="relative">
        <p className="stat-label">{label}</p>
        <p className="stat-value mt-3">{value}</p>
        {hint ? <p className="mt-2 text-xs text-zinc-400">{hint}</p> : null}
      </div>
    </div>
  );
}
