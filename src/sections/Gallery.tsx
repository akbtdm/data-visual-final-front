import { useState } from "react";
import { Section } from "../components/Section";
import { Panel } from "../components/Panel";

type ChartItem = {
  src: string;
  title: string;
  description: string;
};

const PNG_CHARTS: ChartItem[] = [
  {
    src: "/charts/02_heatmap_median_price_m2_district_rooms.png",
    title: "Median ₸/m² — district × rooms",
    description:
      "Heatmap of median ₸/m² for every (district, room count) cell. Reveals where small flats command a premium.",
  },
  {
    src: "/charts/03_ridge_kde_price_per_m2_by_district.png",
    title: "₸/m² distribution by district (ridge KDE)",
    description: "Stacked density curves for each district — shape, skew, and overlap at a glance.",
  },
  {
    src: "/charts/04_violin_housetype_segment.png",
    title: "House type × segment (violin)",
    description:
      "Distribution of price per m² across house construction types, split by new-build vs secondary.",
  },
  {
    src: "/charts/05_top_residential_complexes_median_m2.png",
    title: "Top residential complexes by median ₸/m²",
    description:
      "Which JK (residential complex) brands command the highest typical ₸/m² in the dataset.",
  },
  {
    src: "/charts/06_developers_count_and_median_m2.png",
    title: "Developers — count and median ₸/m²",
    description: "Active developers' supply volume side-by-side with their median pricing.",
  },
  {
    src: "/charts/07_boxplot_bathroom_price_m2.png",
    title: "Bathroom configuration vs ₸/m²",
    description:
      "How bathroom layout (combined / separate / 2+ baths) relates to per-m² pricing.",
  },
  {
    src: "/charts/08_hist_build_year_by_segment.png",
    title: "Build year distribution by segment",
    description: "When were the listed units built? Split between new-build and secondary stock.",
  },
  {
    src: "/charts/09_scatter_ceiling_vs_price_m2.png",
    title: "Ceiling height vs ₸/m²",
    description: "Premium ceilings (3m+) vs the standard 2.7m — does it move the price?",
  },
  {
    src: "/charts/10_boxplot_floor_level_total_price.png",
    title: "Floor level vs total price",
    description: "Box-plot supplement to Q3 — total price by first/middle/last floor.",
  },
  {
    src: "/charts/11_hexbin_area_vs_price_mln.png",
    title: "Area vs price (hexbin density)",
    description: "Where most listings actually sit on the area-vs-price plane.",
  },
  {
    src: "/charts/12_correlation_heatmap_numeric.png",
    title: "Correlation heatmap (numeric)",
    description:
      "Static rendering of the correlation matrix shown above — useful for export.",
  },
  {
    src: "/charts/15_stacked_rooms_district_segment.png",
    title: "Rooms × district × segment (stacked)",
    description:
      "Stacked counts of room configurations across districts, broken down by market segment.",
  },
];

const HTML_CHARTS: ChartItem[] = [
  {
    src: "/charts/01_sunburst_district_segment_rooms.html",
    title: "Sunburst — district / segment / rooms",
    description: "Drill from district → new-build vs secondary → room count. Click a ring to zoom in.",
  },
  {
    src: "/charts/13_treemap_district_segment.html",
    title: "Treemap — district × segment",
    description: "Listings volume reflected as area. Hover any tile for counts and pricing.",
  },
  {
    src: "/charts/14_parallel_categories_price_m2.html",
    title: "Parallel categories — ₸/m² flow",
    description:
      "How segment, district, and price tier interact. Drag categories to re-order axes.",
  },
];

function PngCard({ item }: { item: ChartItem }) {
  return (
    <Panel className="overflow-hidden" padding={false}>
      <a
        href={item.src}
        target="_blank"
        rel="noreferrer"
        className="group block"
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-white/[0.03]">
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="border-t border-white/5 p-5">
          <h4 className="text-sm font-semibold text-zinc-100">{item.title}</h4>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.description}</p>
        </div>
      </a>
    </Panel>
  );
}

function HtmlCard({ item }: { item: ChartItem }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Panel className="overflow-hidden" padding={false}>
      <div className="border-b border-white/5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="pill mb-2">Interactive</span>
            <h4 className="text-sm font-semibold text-zinc-100">{item.title}</h4>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-zinc-400">
              {item.description}
            </p>
          </div>
          <a
            href={item.src}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-100 transition hover:bg-white/10"
          >
            Open ↗
          </a>
        </div>
      </div>
      <div className="relative aspect-[16/10] w-full bg-white">
        {!loaded ? (
          <div className="absolute inset-0 grid place-items-center bg-ink-800/60 text-xs text-zinc-400">
            Loading interactive chart…
          </div>
        ) : null}
        <iframe
          title={item.title}
          src={item.src}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </Panel>
  );
}

export function Gallery() {
  return (
    <Section
      id="gallery"
      eyebrow="05 — Charts"
      title="Full visualization gallery"
      description="Static renders from the analysis pipeline, plus three fully interactive Plotly charts (sunburst, treemap, parallel categories)."
    >
      <h3 className="heading-eyebrow">Interactive (Plotly)</h3>
      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        {HTML_CHARTS.map((c) => (
          <HtmlCard key={c.src} item={c} />
        ))}
      </div>

      <h3 className="heading-eyebrow mt-14">Static charts</h3>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PNG_CHARTS.map((c) => (
          <PngCard key={c.src} item={c} />
        ))}
      </div>
    </Section>
  );
}
