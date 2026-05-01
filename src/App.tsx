import { Suspense, lazy } from "react";
import { NavBar } from "./components/NavBar";
import { Hero } from "./components/Hero";
import { Footer } from "./components/Footer";
import { Loading, ErrorState } from "./components/LoadState";
import { useJson } from "./lib/data";
import { Overview } from "./sections/Overview";
import { QuestionsSection } from "./sections/Questions";
import { Districts } from "./sections/Districts";
import { Rooms } from "./sections/Rooms";
import { Floors } from "./sections/Floors";
import { Microdistricts } from "./sections/Microdistricts";
import { BuildYear } from "./sections/BuildYear";
import { Correlations } from "./sections/Correlations";
import type {
  BuildYearRow,
  BuildingTypeRow,
  DistrictRow,
  FloorRow,
  Listing,
  Matrix,
  MicrodistrictRow,
  Questions,
  RoomsAnswer,
  Summary,
} from "./types";

const Segments = lazy(() =>
  import("./sections/Segments").then((m) => ({ default: m.Segments }))
);
const Explorer = lazy(() =>
  import("./sections/Explorer").then((m) => ({ default: m.Explorer }))
);
const Gallery = lazy(() =>
  import("./sections/Gallery").then((m) => ({ default: m.Gallery }))
);

function AppShell({ summary, children }: { summary: Summary | null; children: React.ReactNode }) {
  return (
    <div id="top" className="min-h-full">
      <NavBar />
      <Hero summary={summary} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  const summary = useJson<Summary>("/data/summary.json");
  const questions = useJson<Questions>("/data/questions.json");
  const insights = useJson<string[]>("/data/insights.json");
  const q1 = useJson<DistrictRow[]>("/data/q1_districts.json");
  const q2 = useJson<RoomsAnswer>("/data/q2_rooms.json");
  const q3 = useJson<FloorRow[]>("/data/q3_floor_level.json");
  const q4 = useJson<BuildingTypeRow[]>("/data/q4_building_type.json");
  const q5 = useJson<MicrodistrictRow[]>("/data/q5_microdistricts.json");
  const q6 = useJson<BuildYearRow[]>("/data/q6_build_year.json");
  const corr = useJson<Matrix>("/data/correlations.json");
  const listings = useJson<Listing[]>("/data/listings.json");

  const states = [
    summary,
    questions,
    insights,
    q1,
    q2,
    q3,
    q4,
    q5,
    q6,
    corr,
    listings,
  ] as const;

  const errored = states.find((s) => s.status === "error");
  if (errored && errored.status === "error") {
    return (
      <AppShell summary={null}>
        <div className="container-page py-20">
          <ErrorState message={errored.error.message} />
        </div>
      </AppShell>
    );
  }

  const loading = states.some((s) => s.status === "loading");
  if (loading) {
    return (
      <AppShell summary={summary.status === "ready" ? summary.data : null}>
        <div className="container-page py-20">
          <Loading height={400} message="Loading dashboards…" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell summary={summary.data!}>
      <Overview summary={summary.data!} />
      <QuestionsSection questions={questions.data!} insights={insights.data!} />
      <Districts rows={q1.data!} />
      <Rooms rooms={q2.data!} />
      <Floors rows={q3.data!} buildingTypes={q4.data!} />
      <Microdistricts rows={q5.data!} />
      <BuildYear rows={q6.data!} />
      <Suspense
        fallback={
          <div className="container-page py-20">
            <Loading height={500} message="Loading segments scatter…" />
          </div>
        }
      >
        <Segments listings={listings.data!} />
      </Suspense>
      <Correlations matrix={corr.data!} />
      <Suspense
        fallback={
          <div className="container-page py-20">
            <Loading height={400} message="Loading chart gallery…" />
          </div>
        }
      >
        <Gallery />
      </Suspense>
      <Suspense
        fallback={
          <div className="container-page py-20">
            <Loading height={400} message="Loading listings explorer…" />
          </div>
        }
      >
        <Explorer listings={listings.data!} />
      </Suspense>
    </AppShell>
  );
}
