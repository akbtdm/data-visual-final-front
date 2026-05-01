const links = [
  { href: "#overview", label: "Overview" },
  { href: "#questions", label: "Questions" },
  { href: "#districts", label: "Districts" },
  { href: "#segments", label: "Segments" },
  { href: "#correlations", label: "Correlations" },
  { href: "#gallery", label: "Charts" },
  { href: "#explorer", label: "Listings" },
];

export function NavBar() {
  return (
    <nav className="sticky top-0 z-30 border-b border-white/5 bg-ink-950/70 backdrop-blur-md">
      <div className="container-page flex h-14 items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent-500 to-glow-violet text-sm font-bold text-white">
            A
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-zinc-100">
            Almaty Housing
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-wider text-zinc-500 sm:inline">
            / analytics
          </span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-zinc-50"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="https://krisha.kz"
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10 sm:inline-flex"
        >
          Source · krisha.kz
          <svg
            aria-hidden
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
