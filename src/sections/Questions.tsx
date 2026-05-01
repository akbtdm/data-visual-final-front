import { Section } from "../components/Section";
import { Panel } from "../components/Panel";
import type { Questions as QuestionsType } from "../types";

type QuestionsProps = {
  questions: QuestionsType;
  insights: string[];
};

const ANSWER_ANCHOR: Record<string, string> = {
  q1: "#districts",
  q2: "#rooms",
  q3: "#floors",
  q4: "#building-types",
  q5: "#microdistricts",
  q6: "#build-year",
};

const ENGLISH_HINT: Record<string, string> = {
  q1: "Which districts have the highest and lowest average ₸/m²?",
  q2: "Is the number of rooms correlated with price per m²?",
  q3: "Does floor position (first / middle / last) move the total price?",
  q4: "How does pricing differ between low-rise and high-rise buildings?",
  q5: "Which micro-districts/streets command the highest ₸/m²?",
  q6: "How does typical ₸/m² change with the building's construction year?",
};

export function QuestionsSection({ questions, insights }: QuestionsProps) {
  const entries = Object.entries(questions);

  return (
    <Section
      id="questions"
      eyebrow="02 — Research"
      title="Six questions, six answers"
      description="Each section below dives into one question with both descriptive stats and a chart. Skim the takeaways, then drill in."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {entries.map(([key, ru]) => (
          <a
            key={key}
            href={ANSWER_ANCHOR[key] ?? "#"}
            className="panel panel-pad group relative overflow-hidden transition hover:-translate-y-0.5 hover:bg-ink-700/60"
          >
            <div className="flex items-center justify-between">
              <span className="pill uppercase">{key}</span>
              <span className="text-xs text-zinc-500 transition group-hover:text-zinc-300">
                Jump to answer →
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-100">{ru}</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              {ENGLISH_HINT[key]}
            </p>
          </a>
        ))}
      </div>

      {insights.length ? (
        <Panel
          className="mt-10"
          title="Plain-language takeaways"
          description="Generated from the analysis pipeline — what the numbers actually say."
        >
          <ul className="space-y-3">
            {insights.map((line, i) => (
              <li key={i} className="flex gap-3 text-sm text-zinc-200">
                <span
                  aria-hidden
                  className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                />
                <span className="leading-relaxed">{line}</span>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}
    </Section>
  );
}
