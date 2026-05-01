export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950/60">
      <div className="container-page flex flex-col gap-4 py-10 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Built with React, Tailwind, and Recharts. Static data exported from the Python
          analytics pipeline (<span className="font-mono">analysis.py</span> → JSON).
        </p>
        <div className="flex items-center gap-3">
          <span className="pill">Krisha.kz · Almaty</span>
          <span className="pill">1,934 listings</span>
        </div>
      </div>
    </footer>
  );
}
