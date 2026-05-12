"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, PartyPopper } from "lucide-react";
import { findLesson } from "@/data/german/grammar";
import { useProgress } from "@/hooks/useProgress";
import { XP_REWARDS } from "@/lib/progress";
import { getGermanLessonIntro, getGermanMistakeSummary, getGermanRuleSummary } from "@/lib/germanLookup";
import { AnswerBox } from "@/components/AnswerBox";
import { InteractiveGermanText } from "@/components/InteractiveGermanText";
import { MiniQuiz } from "@/components/MiniQuiz";
import { LevelBadge, PageHeader } from "@/components/ui";

export default function GrammarLessonPage() {
  const params = useParams<{ lessonId: string }>();
  const lesson = useMemo(() => findLesson(params.lessonId), [params.lessonId]);
  const { progress, startLesson, completeLesson, awardXP, recordAnswer, setLastVisited } = useProgress();
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [sentenceResults, setSentenceResults] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!lesson) return;
    startLesson(lesson.id);
    setLastVisited(`/grammar/${lesson.id}`);
  }, [lesson, startLesson, setLastVisited]);

  if (!lesson) {
    return (
      <div className="mx-auto max-w-3xl">
        <Link href="/grammar" className="btn-ghost mb-4 px-0">
          <ArrowLeft size={17} />
          Back to grammar
        </Link>
        <div className="card p-6">This grammar lesson was not found.</div>
      </div>
    );
  }

  const currentLesson = lesson;
  const completed = progress.lessons[currentLesson.id]?.status === "completed";
  const sentenceDone = Object.keys(sentenceResults).length === currentLesson.sentenceExercises.length;
  const canComplete = quizScore !== null && sentenceDone;

  function finishLesson() {
    if (completed) return;
    const correctSentences = Object.values(sentenceResults).filter(Boolean).length;
    completeLesson(currentLesson.id, (quizScore ?? 0) + correctSentences);
    awardXP(XP_REWARDS.lessonCompleted + correctSentences * XP_REWARDS.sentenceCorrect);
  }

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/grammar" className="btn-ghost mb-4 px-0">
        <ArrowLeft size={17} />
        Back to grammar
      </Link>
      <PageHeader title={currentLesson.title} eyebrow="Grammatiklektion">
        <LevelBadge level={currentLesson.level} />
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="grid gap-5">
          {completed ? (
            <section className="card border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
              <div className="flex items-center gap-3">
                <PartyPopper size={20} />
                <div>
                  <h2 className="font-bold">Lektion abgeschlossen</h2>
                  <p className="text-sm text-emerald-800">Gut gemacht. Diese Lektion ist in deinem Fortschritt gespeichert.</p>
                </div>
              </div>
            </section>
          ) : null}

          <section className="card p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">{lesson.topic}</p>
            <p className="mt-4 whitespace-pre-line text-base leading-8 text-slate-700">{getGermanLessonIntro(lesson.title, lesson.topic)}</p>
            <details className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
              <summary className="cursor-pointer font-semibold text-slate-800">English support</summary>
              <p className="mt-3 leading-6">{lesson.explanation}</p>
            </details>
            {lesson.sourceUrl ? (
              <p className="mt-4 text-xs font-semibold text-slate-500">
                Grammar structure source: <span className="text-brand-700">{lesson.sourceLabel ?? "Linguin German Grammar"}</span>
              </p>
            ) : null}
          </section>

          <section className="card p-6">
            <h2 className="text-lg font-bold text-slate-950">Regeln kurz</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              {lesson.rules.map((rule, index) => (
                <li key={rule} className="rounded-lg bg-slate-50 p-3">
                  <p className="font-semibold text-slate-900">{getGermanRuleSummary(rule, index + 1)}</p>
                  <details className="mt-2 text-xs text-slate-500">
                    <summary className="cursor-pointer font-semibold">English detail</summary>
                    <p className="mt-1">{rule}</p>
                  </details>
                </li>
              ))}
            </ul>
          </section>

          {lesson.formationPatterns?.length || lesson.usageCategories?.length ? (
            <section className="grid gap-4 md:grid-cols-2">
              {lesson.formationPatterns?.length ? (
                <div className="card p-6">
                  <h2 className="text-lg font-bold text-slate-950">Formen</h2>
                  <div className="mt-4 space-y-2">
                    {lesson.formationPatterns.map((pattern) => (
                      <p key={pattern} className="rounded-lg bg-slate-50 p-3 font-mono text-sm text-slate-700">{pattern}</p>
                    ))}
                  </div>
                </div>
              ) : null}
              {lesson.usageCategories?.length ? (
                <div className="card p-6">
                  <h2 className="text-lg font-bold text-slate-950">Verwendung</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {lesson.usageCategories.map((usage) => (
                      <span key={usage} className="chip bg-brand-50 text-brand-700 ring-1 ring-brand-100">{usage}</span>
                    ))}
                  </div>
                </div>
              ) : null}
            </section>
          ) : null}

          <section className="card overflow-hidden">
            <div className="border-b border-slate-100 p-6">
              <h2 className="text-lg font-bold text-slate-950">Examples</h2>
              <p className="mt-1 text-sm text-slate-500">Lies zuerst Deutsch. Klicke ein Wort für Bedeutung oder doppelklicke den Satz.</p>
            </div>
            <div className="divide-y divide-slate-100">
              {lesson.examples.map((example) => (
                <div key={example.german} className="p-5">
                  <div className="max-w-3xl">
                    <InteractiveGermanText
                      textId={example.sourceTextId}
                      sentences={[
                        {
                          id: example.sourceSentenceId ?? example.german,
                          german: example.german,
                          english: example.english,
                          grammarIds: [lesson.id],
                        },
                      ]}
                      showSentenceButtons
                      sentenceClassName="text-base font-semibold"
                    />
                    {example.highlight ? <p className="mt-1 text-xs font-semibold text-slate-500">Focus: <span className="text-brand-700">{example.highlight}</span></p> : null}
                    {example.sourceLabel ? <p className="mt-1 text-xs font-semibold text-brand-700">From text: {example.sourceLabel}</p> : null}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <h2 className="text-lg font-bold text-slate-950">Typische Fehler</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              {lesson.commonMistakes.map((mistake, index) => (
                <li key={mistake} className="rounded-lg border border-amber-100 bg-amber-50 p-3 text-amber-900">
                  <p className="font-semibold">{getGermanMistakeSummary(mistake, index + 1)}</p>
                  <details className="mt-2 text-xs text-amber-800">
                    <summary className="cursor-pointer font-semibold">English detail</summary>
                    <p className="mt-1">{mistake}</p>
                  </details>
                </li>
              ))}
            </ul>
          </section>

          <MiniQuiz
            questions={lesson.quiz}
            onComplete={(score) => {
              setQuizScore(score);
              awardXP(score * XP_REWARDS.quizQuestion);
            }}
          />

          <section className="card p-6">
            <h2 className="text-lg font-bold text-slate-950">Satztraining</h2>
            <p className="mt-1 text-sm text-slate-500">Schreibe den Satz auf Deutsch. Umlaut-Hilfen sind verfügbar.</p>
            <div className="mt-4 space-y-5">
              {lesson.sentenceExercises.map((exercise, index) => (
                <div key={exercise.english} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="mb-3 font-semibold text-slate-950">{exercise.english}</p>
                  {exercise.hint ? <p className="mb-3 text-sm text-slate-500">Hint: {exercise.hint}</p> : null}
                  <AnswerBox
                    acceptedAnswers={exercise.acceptedAnswers}
                    explanation={exercise.explanation}
                    onChecked={(result) => {
                      const ok = result.verdict !== "incorrect";
                      setSentenceResults((current) => ({ ...current, [index]: ok }));
                      recordAnswer(ok);
                    }}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <section className="card p-5">
            <h2 className="font-bold text-slate-950">Practice status</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                <span>Quiz</span>
                <span className="font-semibold text-slate-950">{quizScore === null ? "Pending" : `${quizScore}/${lesson.quiz.length}`}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                <span>Sentences</span>
                <span className="font-semibold text-slate-950">{Object.keys(sentenceResults).length}/{lesson.sentenceExercises.length}</span>
              </div>
            </div>
            <button className="btn-primary mt-5 w-full" disabled={!canComplete || completed} onClick={finishLesson}>
              <CheckCircle2 size={17} />
              {completed ? "Saved" : "Complete lesson"}
            </button>
            <p className="mt-3 text-xs leading-5 text-slate-500">Complete the quiz and sentence prompts to save progress and award XP.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
