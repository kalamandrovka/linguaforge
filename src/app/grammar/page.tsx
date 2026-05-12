"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Search } from "lucide-react";
import { CEFR_LEVELS, type CEFRLevel } from "@/types/language";
import { CURRICULUM } from "@/data/german/curriculum";
import { CONNECTOR_LESSONS, LEARNER_JOURNEY_STAGES } from "@/data/german/learnerJourney";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import { LevelBadge, PageHeader, ProgressMeter, StatusBadge } from "@/components/ui";

export default function GrammarPage() {
  const { progress } = useProgress();
  const [mode, setMode] = useState<"journey" | "reference">("journey");
  const [level, setLevel] = useState<CEFRLevel | "All">(progress.selectedLevel);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CURRICULUM.filter((item) => (level === "All" || item.level === level))
      .filter((item) => !q || `${item.title} ${item.topic}`.toLowerCase().includes(q));
  }, [level, query]);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="German learning path" eyebrow="Text-first curriculum" />

      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <button
          className={cn("card p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg", mode === "journey" && "border-brand-200 bg-brand-50")}
          onClick={() => setMode("journey")}
        >
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-slate-950 p-2 text-white"><GraduationCap size={18} /></span>
            <div>
              <h2 className="font-bold text-slate-950">Start Learning</h2>
              <p className="text-sm text-slate-600">A0-to-A1 guided path through short texts and connector lessons.</p>
            </div>
          </div>
        </button>
        <button
          className={cn("card p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg", mode === "reference" && "border-brand-200 bg-brand-50")}
          onClick={() => setMode("reference")}
        >
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-white p-2 text-slate-950 ring-1 ring-slate-200"><BookOpen size={18} /></span>
            <div>
              <h2 className="font-bold text-slate-950">Grammar Reference</h2>
              <p className="text-sm text-slate-600">Linguin-style grammar map organized by category and CEFR level.</p>
            </div>
          </div>
        </button>
      </div>

      {mode === "journey" ? (
        <div className="space-y-5">
          {LEARNER_JOURNEY_STAGES.map((stage) => {
            const lessons = stage.connectorLessonIds
              .map((id) => CONNECTOR_LESSONS.find((lesson) => lesson.id === id))
              .filter((lesson): lesson is (typeof CONNECTOR_LESSONS)[number] => Boolean(lesson));
            const completedCount = lessons.filter((lesson) => progress.lessons[lesson.id]?.status === "completed").length;

            return (
              <section key={stage.id} className="card overflow-hidden">
                <div className="border-b border-slate-100 p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Stage {stage.stage}</p>
                      <h2 className="mt-1 text-xl font-bold text-slate-950">{stage.title}</h2>
                      <p className="mt-1 text-sm text-slate-600">{stage.subtitle}</p>
                    </div>
                    <div className="w-full sm:w-60">
                      <ProgressMeter value={(completedCount / Math.max(1, lessons.length)) * 100} label={`${completedCount}/${lessons.length} connector lessons`} />
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {stage.focus.map((focus) => (
                      <span key={focus} className="chip bg-slate-100 text-slate-600">{focus}</span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 p-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
                  <div className="grid gap-3 md:grid-cols-2">
                    {lessons.map((lesson) => {
                      const status = progress.lessons[lesson.id]?.status ?? "not-started";
                      return (
                        <Link key={lesson.id} href={`/grammar/foundation/${lesson.id}`} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-soft">
                          <div className="flex items-start justify-between gap-3">
                            <LevelBadge level={lesson.level} />
                            <StatusBadge status={status} />
                          </div>
                          <h3 className="mt-3 font-bold text-slate-950">{lesson.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{lesson.summary}</p>
                          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-950">
                            Open connector <ArrowRight size={16} />
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                  <aside className="rounded-xl bg-slate-50 p-4">
                    <h3 className="font-bold text-slate-950">Texts in this stage</h3>
                    <div className="mt-3 space-y-2">
                      {stage.textIds.map((textId) => (
                        <Link key={textId} href={`/reading/${textId}`} className="block rounded-lg bg-white px-3 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:text-brand-700">
                          {textId.replace(/^a\d-/, "").replaceAll("-", " ")}
                        </Link>
                      ))}
                    </div>
                  </aside>
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <>
      <div className="card mb-5 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={17} />
            <input className="input pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search grammar lessons" />
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", ...CEFR_LEVELS] as const).map((item) => (
              <button key={item} className={cn("btn-outline px-3", level === item && "border-brand-500 bg-brand-50 text-brand-700")} onClick={() => setLevel(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-6">
        {CEFR_LEVELS.map((groupLevel) => {
          const items = filtered.filter((item) => item.level === groupLevel);
          if (items.length === 0) return null;
          return (
            <section key={groupLevel}>
              <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-center gap-2">
                  <LevelBadge level={groupLevel} />
                  <h2 className="font-semibold text-slate-900">{groupLevel} lessons</h2>
                </div>
                <div className="w-full sm:w-56">
                  <ProgressMeter
                    value={
                      (items.filter((item) => progress.lessons[item.id]?.status === "completed").length /
                        Math.max(1, items.filter((item) => item.status === "available").length)) *
                      100
                    }
                    label={`${items.filter((item) => progress.lessons[item.id]?.status === "completed").length} completed in ${groupLevel}`}
                  />
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {items.map((item) => {
                  const status = item.status === "coming-soon" ? "coming-soon" : progress.lessons[item.id]?.status ?? "not-started";
                  const statusValue = status === "completed" ? 100 : status === "in-progress" ? 45 : 0;
                  const content = (
                    <article className={cn("card h-full p-5 transition", item.status === "available" && "hover:-translate-y-0.5 hover:shadow-lg", item.status === "coming-soon" && "opacity-70")}>
                      <div className="flex items-start justify-between gap-3">
                        <LevelBadge level={item.level} />
                        <StatusBadge status={status} />
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-slate-950">{item.title}</h3>
                      <p className="mt-2 text-sm capitalize text-slate-500">{item.topic}</p>
                      <div className="mt-5">
                        <ProgressMeter value={statusValue} label={status === "completed" ? "Complete" : status === "in-progress" ? "In progress" : item.status === "coming-soon" ? "Locked" : "Ready to start"} />
                      </div>
                      {item.status === "available" ? (
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-950">
                          Open lesson <ArrowRight size={16} />
                        </span>
                      ) : null}
                    </article>
                  );
                  return item.status === "available" ? <Link key={item.id} href={`/grammar/${item.id}`}>{content}</Link> : <div key={item.id}>{content}</div>;
                })}
              </div>
            </section>
          );
        })}
      </div>
        </>
      )}
    </div>
  );
}
