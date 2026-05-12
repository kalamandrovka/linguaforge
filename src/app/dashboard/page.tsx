"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, CalendarDays, CheckCircle2, Flame, GraduationCap, Languages, Route, Sparkles, Target, Type } from "lucide-react";
import { LANGUAGES, getLanguage } from "@/data/languages";
import { GRAMMAR_LESSONS } from "@/data/german/grammar";
import { VOCABULARY } from "@/data/german/vocabulary";
import { READINGS } from "@/data/german/readings";
import { useProgress } from "@/hooks/useProgress";
import { getDueCards } from "@/lib/progress";
import { getPathwayMetrics } from "@/lib/pathwayGenerator";
import { getTextLearningMetrics } from "@/lib/textLearning";
import { LevelBadge, PageHeader, ProgressMeter } from "@/components/ui";

export default function DashboardPage() {
  const { progress } = useProgress();
  const language = getLanguage(progress.selectedLanguage) ?? LANGUAGES[0];
  const completedLessons = Object.values(progress.lessons).filter((item) => item.status === "completed").length;
  const completedReadings = Object.values(progress.readings).filter((item) => item.status === "completed").length;
  const levelWords = VOCABULARY.filter((word) => word.level === progress.selectedLevel);
  const due = getDueCards(progress, levelWords.map((word) => word.id));
  const nextLesson = GRAMMAR_LESSONS.find((lesson) => progress.lessons[lesson.id]?.status !== "completed") ?? GRAMMAR_LESSONS[0];
  const pathway = getPathwayMetrics(progress);
  const textLearning = getTextLearningMetrics(progress);
  const recommendation = pathway.nextItem ? pathway.nextItem.title : due.length > 0 ? "Review due vocabulary" : nextLesson ? `Continue grammar: ${nextLesson.title}` : "Read a graded text";
  const lastVisited = progress.lastVisitedRoute ?? `/grammar/${nextLesson?.id ?? ""}`;
  const learningPlan = [
    { label: "Review due words", done: due.length === 0, href: "/words/review" },
    { label: `Study ${nextLesson.title}`, done: progress.lessons[nextLesson.id]?.status === "completed", href: `/grammar/${nextLesson.id}` },
    { label: "Read one short German text", done: completedReadings > 0, href: "/reading" },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Welcome back" eyebrow="Today in LinguaForge">
        <div className="flex items-center gap-2">
          <LevelBadge level={progress.selectedLevel} />
          <span className="chip bg-white text-slate-600 ring-1 ring-slate-200">{language.name}</span>
        </div>
      </PageHeader>

      <section className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="card overflow-hidden bg-slate-950 text-white">
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-300">
              <Target size={17} />
              Today&apos;s learning plan
            </div>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">{recommendation}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
              Keep the session focused. A strong day can be one grammar lesson, one short review, or one reading with sentence practice.
            </p>
            <div className="mt-6 grid gap-2">
              {learningPlan.map((item) => (
                <Link key={item.label} href={item.href} className="flex min-h-12 items-center justify-between rounded-lg bg-white/8 px-4 text-sm font-semibold text-white transition hover:bg-white/12">
                  <span className="flex items-center gap-3">
                    <CheckCircle2 className={item.done ? "text-emerald-300" : "text-slate-500"} size={18} />
                    {item.label}
                  </span>
                  <ArrowRight size={16} />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="card p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-500"><Sparkles size={18} /> XP</div>
              <span className="chip bg-brand-50 text-brand-700">Total</span>
            </div>
            <p className="mt-3 text-4xl font-bold text-slate-950">{progress.xp}</p>
            <p className="mt-1 text-sm text-slate-500">Earned through lessons, reviews, and readings.</p>
          </div>
          <div className="card p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-500"><Flame size={18} /> Streak</div>
              <span className="chip bg-amber-100 text-amber-700">Daily</span>
            </div>
            <p className="mt-3 text-4xl font-bold text-slate-950">{progress.streak}</p>
            <p className="mt-1 text-sm text-slate-500">{progress.streak === 1 ? "day active" : "days active"}</p>
          </div>
        </div>
      </section>

      <section className="mt-5">
        {pathway.path && pathway.profile ? (
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="card p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-3 text-slate-500"><Target size={18} /> Overall Path Progress</div>
                  <h2 className="mt-2 text-2xl font-bold text-slate-950">{pathway.profile.currentLevel} → {pathway.profile.targetLevel}</h2>
                  <p className="mt-1 text-sm text-slate-500">Estimated completion: {new Date(pathway.path.targetDate).toLocaleDateString()}</p>
                </div>
                <div className="grid h-24 w-24 place-items-center rounded-full bg-slate-950 text-white shadow-soft">
                  <span className="text-2xl font-bold">{Math.round(pathway.overallPercent)}%</span>
                </div>
              </div>
              <div className="mt-5">
                <ProgressMeter value={pathway.overallPercent} label={`${pathway.completedIds.size} of ${pathway.path.items.length} pathway items`} />
              </div>
              {pathway.nextItem ? (
                <Link href={pathway.nextItem.route ?? "/grammar"} className="mt-4 flex min-h-12 items-center justify-between rounded-lg bg-slate-50 px-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                  <span>Next: {pathway.nextItem.title}</span>
                  <ArrowRight size={16} />
                </Link>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              <div className="card p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-500"><ClockIcon /> Daily target</div>
                <p className="mt-2 text-sm text-slate-600">{pathway.daily.completedMinutes}/{pathway.daily.targetMinutes} min · {pathway.daily.completedLessons}/{pathway.daily.targetLessons} lessons</p>
                <div className="mt-3"><ProgressMeter value={(pathway.daily.completedMinutes / Math.max(1, pathway.daily.targetMinutes)) * 100} /></div>
              </div>
              <div className="card p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-500"><BarChart3 size={16} /> Weekly target</div>
                <p className="mt-2 text-sm text-slate-600">{pathway.weekly.completedMinutes}/{pathway.weekly.targetMinutes} min · {pathway.weekly.activeDays} active days</p>
                <div className="mt-3 flex gap-1">
                  {Array.from({ length: 7 }).map((_, index) => (
                    <span key={index} className={`h-2 flex-1 rounded-full ${index < pathway.weekly.activeDays ? "bg-slate-950" : "bg-slate-100"}`} />
                  ))}
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-500"><CalendarDays size={16} /> Monthly target</div>
                <p className="mt-2 text-sm text-slate-600">{pathway.monthly.completedMilestones}/{pathway.monthly.targetMilestones || 1} milestones this month</p>
                <div className="mt-3"><ProgressMeter value={(pathway.monthly.completedMilestones / Math.max(1, pathway.monthly.targetMilestones)) * 100} /></div>
              </div>
            </div>

            <div className="card p-5 lg:col-span-2">
              <div className="flex items-center gap-3 text-slate-500"><BarChart3 size={18} /> Skill Balance</div>
              <div className="mt-4 grid gap-3 md:grid-cols-5">
                {pathway.skillBalance.map((skill) => (
                  <div key={skill.label} className="rounded-xl bg-slate-50 p-3">
                    <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
                      <span>{skill.label}</span>
                      <span>{skill.done}/{skill.total}</span>
                    </div>
                    <ProgressMeter value={skill.value} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <Link href="/pathway" className="card flex flex-col gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-brand-700">AI Pathway Creator</p>
              <h2 className="mt-1 text-xl font-bold text-slate-950">Create your personalized German path</h2>
              <p className="mt-1 text-sm text-slate-600">Set your target level, deadline, and weekly study time. LinguaForge will build a text-first plan.</p>
            </div>
            <span className="btn-primary shrink-0">Set up pathway <ArrowRight size={17} /></span>
          </Link>
        )}
      </section>

      <section className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Link href={textLearning.recommendedText ? `/reading/${textLearning.recommendedText.id}` : "/reading"} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-brand-700">Current Text</p>
              <h2 className="mt-1 text-xl font-bold text-slate-950">{textLearning.recommendedText?.title ?? "Choose a German text"}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Texts now drive vocabulary, grammar patterns, sentence practice, and rereading progress.
              </p>
            </div>
            {textLearning.recommendedDifficulty ? (
              <span className="chip bg-slate-100 text-slate-700 capitalize">{textLearning.recommendedDifficulty.readiness}</span>
            ) : null}
          </div>
          <div className="mt-4">
            <ProgressMeter value={textLearning.recommendedDifficulty?.knownPercentage ?? 0} label="Known words in recommended text" />
          </div>
        </Link>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card p-5">
            <p className="text-sm font-semibold text-slate-500">Text understanding</p>
            <p className="mt-3 text-4xl font-bold text-slate-950">{textLearning.understanding}%</p>
            <p className="mt-1 text-sm text-slate-500">Average current known-word score.</p>
          </div>
          <div className="card p-5">
            <p className="text-sm font-semibold text-slate-500">Words from texts</p>
            <p className="mt-3 text-4xl font-bold text-slate-950">{textLearning.personalWords.length}</p>
            <p className="mt-1 text-sm text-slate-500">Personal unknown words saved.</p>
          </div>
        </div>
      </section>

      <section className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="card p-5">
          <h2 className="font-semibold text-slate-950">Skill balance</h2>
          <div className="mt-4 space-y-3">
            {textLearning.canDoSkills.slice(0, 4).map((skill) => (
              <div key={skill.id} className="rounded-lg bg-slate-50 p-3">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-semibold text-slate-800">{skill.title}</span>
                  <span className="text-xs capitalize text-slate-500">{skill.status.replace("-", " ")}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white">
                  <div className="h-2 rounded-full bg-slate-950" style={{ width: skill.status === "completed" ? "100%" : skill.status === "in-progress" ? "55%" : "18%" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-5">
          <h2 className="font-semibold text-slate-950">Grammar unlocked</h2>
          <p className="mt-3 text-4xl font-bold text-slate-950">{textLearning.grammarUnlocked}</p>
          <p className="mt-1 text-sm text-slate-500">Patterns noticed inside texts.</p>
          <div className="mt-4"><ProgressMeter value={Math.min(100, textLearning.grammarUnlocked * 8)} /></div>
        </div>
        <div className="card p-5">
          <h2 className="font-semibold text-slate-950">Weak areas</h2>
          <div className="mt-4 space-y-2">
            {textLearning.weakAreas.length > 0 ? textLearning.weakAreas.map((area) => (
              <div key={area.category} className="rounded-lg bg-amber-50 p-3">
                <div className="flex items-center justify-between text-sm font-semibold text-amber-900">
                  <span className="capitalize">{area.category.replace("-", " ")}</span>
                  <span>{area.score}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white">
                  <div className="h-2 rounded-full bg-amber-500" style={{ width: `${Math.min(100, area.score)}%` }} />
                </div>
              </div>
            )) : (
              <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">No weak area yet. Mistakes will become targeted review suggestions.</p>
            )}
          </div>
        </div>
      </section>

      <section className="mt-5">
        <Link href={textLearning.nextCheckpoint?.relatedTextIds[0] ? `/reading/${textLearning.nextCheckpoint.relatedTextIds[0]}` : "/reading"} className="card flex flex-col gap-3 p-5 transition hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-700">Next checkpoint</p>
            <h2 className="mt-1 text-lg font-bold text-slate-950">{textLearning.nextCheckpoint?.title ?? "Read one text to unlock a checkpoint"}</h2>
            <p className="mt-1 text-sm text-slate-500">Checkpoint questions use studied texts, vocabulary, and grammar.</p>
          </div>
          <span className="btn-outline shrink-0">Open text <ArrowRight size={16} /></span>
        </Link>
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="card p-5">
          <div className="flex items-center gap-3 text-slate-500"><Languages size={18} /> Language</div>
          <p className="mt-3 text-2xl font-bold text-slate-950">{language.name}</p>
          <p className="text-sm text-slate-500">{language.nativeName}</p>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3 text-slate-500"><Route size={18} /> Current level</div>
          <div className="mt-4"><LevelBadge level={progress.selectedLevel} /></div>
          <p className="mt-3 text-sm text-slate-500">Change this anytime in Settings.</p>
        </div>
        <Link href="/words/review" className="card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
          <div className="flex items-center gap-3 text-slate-500"><Type size={18} /> Due words today</div>
          <p className="mt-3 text-4xl font-bold text-slate-950">{due.length}</p>
          <p className="mt-1 text-sm text-slate-500">Ready for spaced review.</p>
        </Link>
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="card p-6">
          <h2 className="font-semibold text-slate-950">Progress summary</h2>
          <div className="mt-5 space-y-4">
            <ProgressMeter value={(completedLessons / GRAMMAR_LESSONS.length) * 100} label={`${completedLessons} of ${GRAMMAR_LESSONS.length} grammar lessons`} />
            <ProgressMeter value={(completedReadings / READINGS.length) * 100} label={`${completedReadings} of ${READINGS.length} readings`} />
            <ProgressMeter value={Math.min(100, due.length ? 35 : 100)} label={`${due.length} vocabulary cards due at ${progress.selectedLevel}`} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link className="card p-6 transition hover:-translate-y-0.5 hover:shadow-lg" href={lastVisited}>
            <p className="text-sm font-semibold text-brand-700">Continue learning</p>
            <h2 className="mt-2 text-xl font-bold text-slate-950">Pick up where you left off</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Your last learning route is ready.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-950">Continue <ArrowRight size={16} /></span>
          </Link>
          <Link className="card p-6 transition hover:-translate-y-0.5 hover:shadow-lg" href={`/grammar/${nextLesson.id}`}>
            <p className="text-sm font-semibold text-brand-700">Recommended grammar lesson</p>
            <h2 className="mt-2 text-xl font-bold text-slate-950">{nextLesson.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{nextLesson.summary}</p>
          </Link>
        </div>
      </section>
      <section className="mt-5 grid gap-4 md:grid-cols-3">
        <Link href="/grammar" className="card group p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
          <GraduationCap className="text-brand-700" />
          <h2 className="mt-4 font-semibold text-slate-950">Grammar</h2>
          <p className="mt-2 text-sm text-slate-600">{completedLessons} completed. Next: {nextLesson.title}.</p>
        </Link>
        <Link href="/words" className="card group p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
          <Type className="text-brand-700" />
          <h2 className="mt-4 font-semibold text-slate-950">Daily Words</h2>
          <p className="mt-2 text-sm text-slate-600">{due.length} cards are due for review.</p>
        </Link>
        <Link href="/reading" className="card group p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
          <BookOpen className="text-brand-700" />
          <h2 className="mt-4 font-semibold text-slate-950">Reading</h2>
          <p className="mt-2 text-sm text-slate-600">{completedReadings} texts completed from the beta library.</p>
        </Link>
      </section>
    </div>
  );
}

function ClockIcon() {
  return <CalendarDays size={16} />;
}
