"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Eye, Lightbulb, PartyPopper } from "lucide-react";
import { findConnectorLesson } from "@/data/german/learnerJourney";
import { getGrammarSentence, getGrammarSentenceLabel } from "@/data/german/grammarTextCorpus";
import { useProgress } from "@/hooks/useProgress";
import { XP_REWARDS } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { AnswerBox } from "@/components/AnswerBox";
import { InteractiveGermanText } from "@/components/InteractiveGermanText";
import { LevelBadge, PageHeader } from "@/components/ui";

export default function ConnectorLessonPage() {
  const params = useParams<{ lessonId: string }>();
  const lesson = useMemo(() => findConnectorLesson(params.lessonId), [params.lessonId]);
  const { progress, startLesson, completeLesson, awardXP, recordAnswer, setLastVisited } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [sentenceResults, setSentenceResults] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!lesson) return;
    startLesson(lesson.id);
    setLastVisited(`/grammar/foundation/${lesson.id}`);
  }, [lesson, setLastVisited, startLesson]);

  if (!lesson) {
    return (
      <div className="mx-auto max-w-3xl">
        <Link href="/grammar" className="btn-ghost mb-4 px-0"><ArrowLeft size={17} /> Back to learning path</Link>
        <div className="card p-6">This connector lesson was not found.</div>
      </div>
    );
  }

  const currentLesson = lesson;
  const completed = progress.lessons[lesson.id]?.status === "completed";
  const comprehensionDone = Object.keys(answers).length === lesson.readingCheck.length;
  const practiceDone = Object.keys(sentenceResults).length === lesson.practice.length;
  const canComplete = comprehensionDone && practiceDone;
  const correctQuestions = lesson.readingCheck.filter((question, index) => answers[index] === question.correctIndex).length;
  const correctSentences = Object.values(sentenceResults).filter(Boolean).length;

  function finishLesson() {
    if (completed) return;
    completeLesson(currentLesson.id, correctQuestions + correctSentences);
    awardXP(XP_REWARDS.lessonCompleted + correctQuestions * XP_REWARDS.comprehensionCorrect + correctSentences * XP_REWARDS.sentenceCorrect);
  }

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/grammar" className="btn-ghost mb-4 px-0"><ArrowLeft size={17} /> Back to learning path</Link>
      <PageHeader title={lesson.title} eyebrow={`Grundlagenlektion · Stufe ${lesson.stage}`}>
        <LevelBadge level={lesson.level} />
      </PageHeader>

      {completed ? (
        <section className="card mb-5 border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
          <div className="flex items-center gap-3">
            <PartyPopper size={20} />
            <div>
              <h2 className="font-bold">Connector completed</h2>
              <p className="text-sm text-emerald-800">This foundation lesson is saved in your progress.</p>
            </div>
          </div>
        </section>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <main className="space-y-5">
          <section className="card p-6">
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-brand-50 p-2 text-brand-700"><Eye size={18} /></span>
              <div>
              <h2 className="text-lg font-bold text-slate-950">Zuerst der Text</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">{lesson.summary}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3">
              {lesson.textRefs.map((ref) => {
                const sentence = getGrammarSentence(ref.textId, ref.sentenceId);
                if (!sentence) return null;
                return (
                  <div key={`${ref.textId}-${ref.sentenceId}`} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-700">{getGrammarSentenceLabel(ref.textId)}</p>
                    <InteractiveGermanText
                      textId={ref.textId}
                      sentences={[{ id: ref.sentenceId, german: sentence.german, english: sentence.english, grammarIds: sentence.grammarIds }]}
                      sentenceClassName="text-lg font-bold"
                    />
                    <p className="mt-2 text-xs font-semibold text-slate-500">Notice: <span className="text-brand-700">{ref.highlight}</span></p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="card p-6">
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-amber-50 p-2 text-amber-700"><Lightbulb size={18} /></span>
              <div>
                <h2 className="text-lg font-bold text-slate-950">Bedeutung und Muster</h2>
                <p className="mt-1 text-sm text-slate-600">Lies den deutschen Satz. Klicke Wörter oder öffne die Satzhilfe, wenn du Unterstützung brauchst.</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3">
              {lesson.steps.map((step) => (
                <div key={step.title} className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
                  <h3 className="font-bold text-slate-950">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{step.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <h2 className="text-lg font-bold text-slate-950">Training</h2>
            <p className="mt-1 text-sm text-slate-500">Schreibe den textbasierten Satz wieder auf Deutsch.</p>
            <div className="mt-4 space-y-4">
              {lesson.practice.map((exercise, index) => (
                <div key={exercise.english} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="mb-3 font-semibold text-slate-950">{exercise.english}</p>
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

          <section className="card p-6">
            <h2 className="text-lg font-bold text-slate-950">Lesecheck</h2>
            <p className="mt-1 text-sm text-slate-500">Antworte im Stil einer deutschen Leseaufgabe.</p>
            <div className="mt-4 space-y-4">
              {lesson.readingCheck.map((question, index) => (
                <div key={question.question} className="rounded-xl border border-slate-200 p-4">
                  <p className="font-semibold text-slate-950">{question.question}</p>
                  <div className="mt-3 grid gap-2">
                    {question.options.map((option, optionIndex) => {
                      const selected = answers[index] === optionIndex;
                      const answered = answers[index] !== undefined;
                      const correct = optionIndex === question.correctIndex;
                      return (
                        <button
                          key={option}
                          className={cn(
                            "min-h-11 rounded-lg border px-4 py-3 text-left text-sm font-medium transition",
                            !answered && "border-slate-200 hover:bg-slate-50",
                            answered && correct && "border-emerald-200 bg-emerald-50 text-emerald-800",
                            answered && selected && !correct && "border-rose-200 bg-rose-50 text-rose-800",
                            answered && !selected && !correct && "border-slate-200 text-slate-500"
                          )}
                          disabled={answered}
                          onClick={() => {
                            setAnswers((current) => ({ ...current, [index]: optionIndex }));
                            recordAnswer(optionIndex === question.correctIndex);
                          }}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <section className="card p-5">
            <h2 className="font-bold text-slate-950">Lesson flow</h2>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              {["Text", "Meaning", "Pattern", "Connector", "Practice", "Reading check"].map((item) => (
                <div key={item} className="rounded-lg bg-slate-50 p-3">{item}</div>
              ))}
            </div>
            <button className="btn-primary mt-5 w-full" disabled={!canComplete || completed} onClick={finishLesson}>
              <CheckCircle2 size={17} />
              {completed ? "Saved" : "Complete connector"}
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}
