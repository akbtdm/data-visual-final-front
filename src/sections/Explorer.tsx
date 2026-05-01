import { useDeferredValue, useMemo, useState } from "react";
import { Section } from "../components/Section";
import { Panel } from "../components/Panel";
import type { Listing } from "../types";
import {
  formatArea,
  formatKZT,
  formatNumber,
  formatPricePerM2,
  shortDistrict,
} from "../lib/format";

type Props = { listings: Listing[] };

const ROOM_OPTIONS = [1, 2, 3, 4, 5];

type SortKey = "Price_KZT" | "Price_per_m2" | "Area_m2";

const PAGE_SIZE = 25;

export function Explorer({ listings }: Props) {
  const [district, setDistrict] = useState<string>("All");
  const [segment, setSegment] = useState<"all" | "new" | "sec">("all");
  const [rooms, setRooms] = useState<number | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("Price_per_m2");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [page, setPage] = useState(0);

  const districts = useMemo(() => {
    const set = new Set<string>();
    for (const l of listings) {
      if (l.District) set.add(l.District);
    }
    return ["All", ...Array.from(set).sort()];
  }, [listings]);

  const filtered = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    return listings.filter((l) => {
      if (district !== "All" && l.District !== district) return false;
      if (segment === "new" && !l.Is_NewBuild) return false;
      if (segment === "sec" && l.Is_NewBuild) return false;
      if (rooms !== null && l.Rooms !== rooms) return false;
      if (q) {
        const hay =
          (l.Title || "").toLowerCase() +
          " " +
          (l.Address || "").toLowerCase() +
          " " +
          (l.Residential_Complex || "").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [listings, district, segment, rooms, deferredSearch]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === null && bv === null) return 0;
      if (av === null) return 1;
      if (bv === null) return -1;
      return sortDir === "asc" ? av - bv : bv - av;
    });
    return arr;
  }, [filtered, sortKey, sortDir]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const pageRows = sorted.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function reset() {
    setDistrict("All");
    setSegment("all");
    setRooms(null);
    setSearch("");
    setPage(0);
  }

  return (
    <Section
      id="explorer"
      eyebrow="06 — Explorer"
      title="Browse the underlying listings"
      description="The 1,900+ cleaned krisha.kz listings powering everything above. Filter, search, and click through to the original ad."
    >
      <Panel padding={false}>
        <div className="flex flex-col gap-3 border-b border-white/5 p-4 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex-1 min-w-[220px]">
            <label className="sr-only" htmlFor="explorer-search">
              Search
            </label>
            <input
              id="explorer-search"
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              placeholder="Search title, address, JK…"
              className="h-9 w-full rounded-md border border-white/10 bg-white/5 px-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-accent-500/50 focus:ring-2 focus:ring-accent-500/20"
            />
          </div>

          <select
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              setPage(0);
            }}
            className="h-9 rounded-md border border-white/10 bg-white/5 px-3 text-sm text-zinc-100 outline-none focus:border-accent-500/50"
          >
            {districts.map((d) => (
              <option key={d} value={d}>
                {d === "All" ? "All districts" : shortDistrict(d)}
              </option>
            ))}
          </select>

          <div className="inline-flex overflow-hidden rounded-md border border-white/10">
            {[
              { id: "all", label: "All" },
              { id: "new", label: "Новостройка" },
              { id: "sec", label: "Вторичка" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSegment(opt.id as typeof segment);
                  setPage(0);
                }}
                className={`px-3 py-1.5 text-xs font-medium transition ${
                  segment === opt.id
                    ? "bg-white/10 text-zinc-50"
                    : "bg-transparent text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="inline-flex overflow-hidden rounded-md border border-white/10">
            <button
              type="button"
              onClick={() => {
                setRooms(null);
                setPage(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium transition ${
                rooms === null
                  ? "bg-white/10 text-zinc-50"
                  : "bg-transparent text-zinc-400 hover:text-zinc-100"
              }`}
            >
              Any
            </button>
            {ROOM_OPTIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRooms(r);
                  setPage(0);
                }}
                className={`px-3 py-1.5 text-xs font-medium transition ${
                  rooms === r
                    ? "bg-white/10 text-zinc-50"
                    : "bg-transparent text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {r}-к
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={reset}
            className="ml-auto rounded-md border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5"
          >
            Reset
          </button>
        </div>

        <div className="flex items-center justify-between border-b border-white/5 px-4 py-2 text-xs text-zinc-400">
          <span>
            <span className="font-semibold text-zinc-200">{formatNumber(sorted.length)}</span>{" "}
            of {formatNumber(listings.length)} listings
          </span>
          <span className="tabular-nums">
            Page {safePage + 1} / {pageCount}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Listing</th>
                <th className="px-3 py-3 text-left font-medium">District</th>
                <SortHeader
                  label="Area"
                  active={sortKey === "Area_m2"}
                  dir={sortDir}
                  onClick={() => toggleSort("Area_m2")}
                  align="right"
                />
                <th className="px-3 py-3 text-right font-medium">Rooms</th>
                <SortHeader
                  label="Price"
                  active={sortKey === "Price_KZT"}
                  dir={sortDir}
                  onClick={() => toggleSort("Price_KZT")}
                  align="right"
                />
                <SortHeader
                  label="₸/m²"
                  active={sortKey === "Price_per_m2"}
                  dir={sortDir}
                  onClick={() => toggleSort("Price_per_m2")}
                  align="right"
                />
                <th className="px-4 py-3 text-right font-medium">Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {pageRows.map((l) => (
                <tr key={l.Listing_ID} className="text-zinc-200 hover:bg-white/[0.03]">
                  <td className="px-4 py-3">
                    <a
                      href={l.Listing_URL || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="block max-w-md truncate font-medium text-zinc-100 hover:text-accent-400"
                      title={l.Title}
                    >
                      {l.Title}
                    </a>
                    <p className="mt-0.5 max-w-md truncate text-xs text-zinc-500">
                      {l.Residential_Complex ? `${l.Residential_Complex} · ` : ""}
                      {l.Address ?? "—"}
                    </p>
                  </td>
                  <td className="px-3 py-3 text-zinc-300">
                    {l.District ? shortDistrict(l.District) : "—"}
                    {l.Is_NewBuild ? (
                      <span className="ml-1.5 inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                        new
                      </span>
                    ) : null}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-zinc-300">
                    {formatArea(l.Area_m2)}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-zinc-300">
                    {l.Rooms ?? "—"}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-zinc-50">
                    {formatKZT(l.Price_KZT)}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-zinc-300">
                    {formatPricePerM2(l.Price_per_m2)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-zinc-400">
                    {l.Build_Year ?? "—"}
                  </td>
                </tr>
              ))}
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-zinc-500">
                    No listings match these filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-white/5 px-4 py-3 text-xs text-zinc-400">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={safePage === 0}
            className="rounded-md border border-white/10 px-3 py-1.5 font-medium text-zinc-200 transition enabled:hover:bg-white/5 disabled:opacity-40"
          >
            ← Prev
          </button>
          <span className="tabular-nums">
            Showing rows {safePage * PAGE_SIZE + 1}–
            {Math.min(sorted.length, (safePage + 1) * PAGE_SIZE)} of {formatNumber(sorted.length)}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            disabled={safePage >= pageCount - 1}
            className="rounded-md border border-white/10 px-3 py-1.5 font-medium text-zinc-200 transition enabled:hover:bg-white/5 disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </Panel>
    </Section>
  );
}

function SortHeader({
  label,
  active,
  dir,
  onClick,
  align,
}: {
  label: string;
  active: boolean;
  dir: "asc" | "desc";
  onClick: () => void;
  align: "left" | "right";
}) {
  return (
    <th className={`px-3 py-3 font-medium ${align === "right" ? "text-right" : "text-left"}`}>
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-1 text-xs uppercase tracking-wider transition hover:text-zinc-100 ${
          active ? "text-accent-400" : "text-zinc-400"
        }`}
      >
        {label}
        <span aria-hidden className={active ? "" : "opacity-30"}>
          {active ? (dir === "asc" ? "↑" : "↓") : "↕"}
        </span>
      </button>
    </th>
  );
}
