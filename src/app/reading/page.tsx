"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search, Target } from "lucide-react";
import { READINGS } from "@/data/german/readings";
import { CEFR_LEVELS, type CEFRLevel } from "@/types/language";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import { calculateTextDifficulty } from "@/lib/textLearning";
import { LevelBadge, PageHeader, ProgressMeter, StatusBadge } from "@/components/ui";

export default function ReadingPage() {
  const { progress } = useProgress();
  const [level, setLevel] = useState<CEFRLevel | "All">(progress.selectedLevel);
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const topics = ["All", ...Array.from(new Set(READINGS.map((reading) => reading.topic)))];
  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return READINGS.filter((reading) => level === "All" || reading.level === level)
      .filter((reading) => topic === "All" || reading.topic === topic)
      .filter((reading) => !q || `${reading.title} ${reading.topic}`.toLowerCase().includes(q));
  }, [level, topic, query]);
  const recommended = useMemo(() => {
    const ranked = READINGS.filter((reading) => progress.readings[reading.id]?.status !== "completed")
      .map((reading) => ({ reading, difficulty: calculateTextDifficulty(reading, progress) }))
      .sort((a, b) => {
        const rank = { ready: 0, stretch: 1, difficult: 2 } as const;
        return rank[a.difficulty.readiness] - rank[b.difficulty.readiness] || a.reading.estimatedMinutes - b.reading.estimatedMinutes;
      });
    return ranked[0];
  }, [progress]);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Reading library" eyebrow="Graded German texts" />
      {recommended ? (
        <Link href={`/reading/${recommended.reading.id}`} className="card mb-5 flex flex-col gap-4 border-brand-100 bg-brand-50/70 p-5 transition hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-brand-700"><Target size={16} /> Recommended next text</div>
            <h2 className="mt-2 text-xl font-bold text-slate-950">{recommended.reading.title}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {recommended.difficulty.readiness === "ready" ? "Ready for your current vocabulary." : recommended.difficulty.readiness === "stretch" ? "A useful stretch text." : "Challenging, but available."}
            </p>
          </div>
          <span className="btn-primary shrink-0">Start text <ArrowRight size={17} /></span>
        </Link>
      ) : null}
      <section className="card mb-5 p-4">
        <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={17} />
            <input className="input pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search readings" />
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", ...CEFR_LEVELS] as const).map((item) => (
              <button key={item} className={cn("btn-outline px-3", level === item && "border-brand-500 bg-brand-50 text-brand-700")} onClick={() => setLevel(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((item) => (
            <button key={item} className={cn("btn-outline px-3 py-1.5 capitalize", topic === item && "border-brand-500 bg-brand-50 text-brand-700")} onClick={() => setTopic(item)}>
              {item}
            </button>
          ))}
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((reading) => (
          <ReadingCard key={reading.id} reading={reading} progress={progress} />
        ))}
      </section>
    </div>
  );
}

function ReadingCard({ reading, progress }: { reading: (typeof READINGS)[number]; progress: ReturnType<typeof useProgress>["progress"] }) {
  const difficulty = calculateTextDifficulty(reading, progress);
  return (
    <Link href={`/reading/${reading.id}`} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <LevelBadge level={reading.level} />
        <StatusBadge status={progress.readings[reading.id]?.status ?? "not-started"} />
      </div>
      <h2 className="mt-4 font-semibold text-slate-950">{reading.title}</h2>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{reading.englishSummary}</p>
      <div className="mt-4">
        <ProgressMeter value={difficulty.knownPercentage} label={`${difficulty.readiness} · ${difficulty.knownWords}/${difficulty.knownWords + difficulty.unknownWords} known words`} />
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span className="capitalize">{reading.topic}</span>
        <span className="flex items-center gap-1"><Clock size={14} /> {reading.estimatedMinutes} min</span>
      </div>
    </Link>
  );
}
