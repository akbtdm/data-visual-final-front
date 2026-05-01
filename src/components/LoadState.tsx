type Props = {
  height?: number;
  message?: string;
};

export function Loading({ height = 280, message = "Loading…" }: Props) {
  return (
    <div
      className="grid w-full place-items-center rounded-xl border border-white/5 bg-white/[0.02] text-sm text-zinc-500"
      style={{ minHeight: height }}
    >
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 animate-ping rounded-full bg-accent-500" />
        <span>{message}</span>
      </div>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-6 text-sm text-rose-200">
      <p className="font-semibold">Failed to load data</p>
      <p className="mt-1 opacity-80">{message}</p>
    </div>
  );
}
