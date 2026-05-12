"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Compass, Target } from "lucide-react";
import { CEFR_LEVELS, type CEFRLevel } from "@/types/language";
import type { PathwayCurrentLevel, PathwayGoal } from "@/types/pathway";
import { useProgress } from "@/hooks/useProgress";
import {
  generateLearningPath,
  generateLearningProfile,
  getAllowedTargets,
  getIntensity,
  pathwayGoalLabels,
  recommendedTargetDate,
  recommendedWeeks,
} from "@/lib/pathwayGenerator";
import { cn } from "@/lib/utils";
import { LevelBadge, PageHeader } from "@/components/ui";

const currentLevels: Array<{ value: PathwayCurrentLevel; label: string }> = [
  { value: "A0", label: "Complete beginner / A0" },
  { value: "A1", label: "A1" },
  { value: "A2", label: "A2" },
  { value: "B1", label: "B1" },
  { value: "B2", label: "B2" },
  { value: "C1+", label: "C1+" },
];

const goals: PathwayGoal[] = ["travel", "daily-conversation", "work", "study", "exam-preparation", "immigration", "general-fluency"];
const minuteOptions = [10, 20, 30, 45, 60];
const dayOptions = [3, 4, 5, 6, 7];

function dateInputValue(iso: string) {
  return new Date(iso).toISOString().slice(0, 10);
}

export default function PathwayPage() {
  const router = useRouter();
  const { progress, setLearningPathway } = useProgress();
  const existing = progress.learningProfile;
  const [currentLevel, setCurrentLevel] = useState<PathwayCurrentLevel>(existing?.currentLevel ?? "A0");
  const allowedTargets = getAllowedTargets(currentLevel);
  const [targetLevel, setTargetLevel] = useState<CEFRLevel>(existing?.targetLevel ?? allowedTargets[0] ?? "A1");
  const [goal, setGoal] = useState<PathwayGoal>(existing?.goal ?? "daily-conversation");
  const [minutesPerDay, setMinutesPerDay] = useState(existing?.minutesPerDay ?? 20);
  const [customMinutes, setCustomMinutes] = useState(existing && !minuteOptions.includes(existing.minutesPerDay));
  const [studyDaysPerWeek, setStudyDaysPerWeek] = useState(existing?.studyDaysPerWeek ?? 5);

  const recommended = useMemo(
    () => recommendedTargetDate(currentLevel, targetLevel, minutesPerDay, studyDaysPerWeek),
    [currentLevel, targetLevel, minutesPerDay, studyDaysPerWeek]
  );
  const [targetDate, setTargetDate] = useState(dateInputValue(existing?.targetDate ?? recommended));
  const weeks = recommendedWeeks(currentLevel, targetLevel, minutesPerDay, studyDaysPerWeek);
  const intensity = getIntensity(new Date(targetDate).toISOString(), recommended);

  function chooseCurrentLevel(value: PathwayCurrentLevel) {
    const nextAllowed = getAllowedTargets(value);
    setCurrentLevel(value);
    if (!nextAllowed.includes(targetLevel)) setTargetLevel(nextAllowed[0] ?? "A1");
  }

  function generate() {
    const profile = generateLearningProfile({
      currentLevel,
      targetLevel,
      goal,
      minutesPerDay,
      studyDaysPerWeek,
      targetDate: new Date(targetDate).toISOString(),
      existing,
    });
    const path = generateLearningPath(profile, progress, progress.learningPath);
    setLearningPathway(profile, path);
    router.push("/dashboard");
  }

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/dashboard" className="btn-ghost mb-4 px-0"><ArrowLeft size={17} /> Dashboard</Link>
      <PageHeader title="AI Pathway Creator" eyebrow="Personalized German plan">
        <span className="chip bg-white text-slate-600 ring-1 ring-slate-200"><Compass size={13} /> Text-first path</span>
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <main className="space-y-5">
          <section className="card p-5">
            <h2 className="font-bold text-slate-950">1. What is your current German level?</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {currentLevels.map((level) => (
                <button
                  key={level.value}
                  className={cn("rounded-xl border px-4 py-3 text-left text-sm font-semibold transition", currentLevel === level.value ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 hover:bg-slate-50")}
                  onClick={() => chooseCurrentLevel(level.value)}
                >
                  {level.label}
                </button>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-bold text-slate-950">2. What is your target level?</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {CEFR_LEVELS.map((level) => {
                const disabled = !allowedTargets.includes(level);
                return (
                  <button
                    key={level}
                    disabled={disabled}
                    className={cn(
                      "rounded-xl border px-4 py-3 text-sm font-semibold transition",
                      targetLevel === level && !disabled ? "border-brand-500 bg-brand-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                      disabled && "cursor-not-allowed bg-slate-50 text-slate-300"
                    )}
                    onClick={() => setTargetLevel(level)}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-bold text-slate-950">3. What is your goal?</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {goals.map((item) => (
                <button
                  key={item}
                  className={cn("rounded-xl border px-4 py-3 text-left text-sm font-semibold transition", goal === item ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 hover:bg-slate-50")}
                  onClick={() => setGoal(item)}
                >
                  {pathwayGoalLabels[item]}
                </button>
              ))}
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-2">
            <div className="card p-5">
              <h2 className="font-bold text-slate-950">4. Study time per day</h2>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {minuteOptions.map((minutes) => (
                  <button
                    key={minutes}
                    className={cn("rounded-xl border px-3 py-3 text-sm font-semibold", minutesPerDay === minutes && !customMinutes ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200")}
                    onClick={() => { setMinutesPerDay(minutes); setCustomMinutes(false); }}
                  >
                    {minutes} min
                  </button>
                ))}
                <button className={cn("rounded-xl border px-3 py-3 text-sm font-semibold", customMinutes ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200")} onClick={() => setCustomMinutes(true)}>
                  Custom
                </button>
              </div>
              {customMinutes ? (
                <label className="mt-4 block">
                  <span className="label">Minutes per day</span>
                  <input className="input mt-1" type="number" min={1} value={minutesPerDay} onChange={(event) => setMinutesPerDay(Math.max(1, Number(event.target.value)))} />
                </label>
              ) : null}
            </div>

            <div className="card p-5">
              <h2 className="font-bold text-slate-950">5. Study days per week</h2>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {dayOptions.map((days) => (
                  <button
                    key={days}
                    className={cn("rounded-xl border px-3 py-3 text-sm font-semibold", studyDaysPerWeek === days ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200")}
                    onClick={() => setStudyDaysPerWeek(days)}
                  >
                    {days}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-bold text-slate-950">6. When do you want to reach your goal?</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <label>
                <span className="label">Target date</span>
                <input className="input mt-1" type="date" value={targetDate} onChange={(event) => setTargetDate(event.target.value)} />
              </label>
              <button className="btn-outline" onClick={() => setTargetDate(dateInputValue(recommended))}>
                Use recommendation
              </button>
            </div>
            <div className={cn("mt-4 rounded-xl p-4 text-sm leading-6", intensity === "intensive" ? "bg-amber-50 text-amber-900" : intensity === "light" ? "bg-emerald-50 text-emerald-900" : "bg-slate-50 text-slate-600")}>
              Recommended timeline: {weeks.min}-{weeks.max} weeks.{" "}
              {intensity === "intensive" ? "This is an intensive plan. Your daily targets will be higher." : intensity === "light" ? "This is a steady plan with lighter daily targets." : "This is a realistic focused pace for your availability."}
            </div>
          </section>
        </main>

        <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
          <section className="card p-5">
            <h2 className="font-bold text-slate-950">Plan preview</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3"><span>Level</span><span className="font-bold">{currentLevel} → {targetLevel}</span></div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3"><span>Goal</span><span className="font-bold">{pathwayGoalLabels[goal]}</span></div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3"><span>Weekly time</span><span className="font-bold">{minutesPerDay * studyDaysPerWeek} min</span></div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3"><span>Intensity</span><span className="font-bold capitalize">{intensity}</span></div>
            </div>
            <button className="btn-primary mt-5 w-full" onClick={generate}>
              Generate pathway
              <ArrowRight size={17} />
            </button>
          </section>

          <section className="card p-5">
            <div className="flex items-center gap-3 text-slate-500"><Target size={18} /> Text-first order</div>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              {["Text lesson", "Connector lesson", "Grammar from same text", "Vocabulary review", "Reading check", "Review day"].map((item) => (
                <div key={item} className="rounded-lg bg-slate-50 p-2.5">{item}</div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
