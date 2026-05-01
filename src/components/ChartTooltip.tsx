import type { ReactNode } from "react";

type Item = {
  label: ReactNode;
  value: ReactNode;
  swatch?: string;
};

type ChartTooltipProps = {
  title?: ReactNode;
  items: Item[];
};

export function ChartTooltip({ title, items }: ChartTooltipProps) {
  return (
    <div className="rounded-lg border border-white/10 bg-ink-800/95 px-3 py-2 text-xs shadow-xl backdrop-blur">
      {title ? <p className="mb-1 font-medium text-zinc-100">{title}</p> : null}
      <ul className="space-y-1">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-2 text-zinc-300">
            {item.swatch ? (
              <span
                aria-hidden
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: item.swatch }}
              />
            ) : null}
            <span className="text-zinc-400">{item.label}</span>
            <span className="ml-auto font-medium tabular-nums text-zinc-50">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
