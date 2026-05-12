"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, Keyboard, RotateCcw } from "lucide-react";
import { VOCABULARY, findWord } from "@/data/german/vocabulary";
import { useProgress } from "@/hooks/useProgress";
import { checkAnswer } from "@/lib/answerChecker";
import { getDueCards, XP_REWARDS } from "@/lib/progress";
import { cn } from "@/lib/utils";
import type { AnswerCheckResult } from "@/types/exercise";
import type { SrsGrade } from "@/types/vocabulary";
import { EmptyState, LevelBadge, ProgressMeter } from "@/components/ui";
import { AnswerDiff } from "@/components/AnswerDiff";

const gradeLabels: Record<SrsGrade, string> = {
  again: "Again",
  "very-hard": "Very hard",
  hard: "Hard",
  good: "Good",
  easy: "Easy",
};

const gradeStyles: Record<SrsGrade, string> = {
  again: "border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100",
  "very-hard": "border-orange-200 bg-orange-50 text-orange-800 hover:bg-orange-100",
  hard: "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100",
  good: "border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100",
  easy: "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100",
};

const gradeHints: Record<SrsGrade, string> = {
  again: "Missed it",
  "very-hard": "Barely knew it",
  hard: "Slow recall",
  good: "Remembered",
  easy: "Instant recall",
};

const gradeShortcutLabels: Record<SrsGrade, string> = {
  easy: "1",
  hard: "2",
  "very-hard": "3",
  again: "4",
  good: "",
};

const visibleGrades: SrsGrade[] = ["easy", "hard", "very-hard", "again"];
const umlauts = ["ä", "ö", "ü", "ß"];

export default function WordReviewPage() {
  const { progress, gradeWord, awardXP, recordAnswer, setLastVisited } = useProgress();
  const [reviewedCount, setReviewedCount] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submittedAnswer, setSubmittedAnswer] = useState("");
  const [result, setResult] = useState<AnswerCheckResult | null>(null);
  const [revealed, setRevealed] = useState(false);
  const wordsAtLevel = VOCABULARY.filter((word) => word.level === progress.selectedLevel);
  const queue = useMemo(() => getDueCards(progress, wordsAtLevel.map((word) => word.id)).slice(0, 20), [progress, wordsAtLevel]);
  const card = queue[0];
  const word = card ? findWord(card.wordId) : null;
  const totalSession = reviewedCount + queue.length;
  const progressValue = totalSession > 0 ? (reviewedCount / totalSession) * 100 : 100;

  function submit() {
    if (!word || result) return;
    const next = checkAnswer(answer, [word.german, ...(word.gender ? [`${word.gender} ${word.german}`] : [])]);
    setSubmittedAnswer(answer);
    setResult(next);
    setRevealed(true);
    const ok = next.verdict !== "incorrect";
    recordAnswer(ok);
    if (ok) awardXP(XP_REWARDS.vocabReview);
  }

  const grade = useCallback((gradeValue: SrsGrade) => {
    if (!word) return;
    gradeWord(word.id, gradeValue);
    setLastVisited("/words/review");
    setAnswer("");
    setSubmittedAnswer("");
    setResult(null);
    setRevealed(false);
    setReviewedCount((value) => value + 1);
  }, [gradeWord, setLastVisited, word]);

  useEffect(() => {
    if (!revealed || !word) return;
    function handleGradeShortcut(event: KeyboardEvent) {
      const activeElement = document.activeElement;
      const isTyping = activeElement instanceof HTMLInputElement || activeElement instanceof HTMLTextAreaElement;
      if (isTyping) return;
      const shortcutMap: Record<string, SrsGrade> = {
        "1": "easy",
        "2": "hard",
        "3": "very-hard",
        "4": "again",
      };
      const shortcut = shortcutMap[event.key];
      if (!shortcut) return;
      event.preventDefault();
      grade(shortcut);
    }
    window.addEventListener("keydown", handleGradeShortcut);
    return () => window.removeEventListener("keydown", handleGradeShortcut);
  }, [revealed, word, grade]);

  if (!word) {
    return (
      <div className="mx-auto max-w-3xl">
        <Link href="/words" className="btn-ghost mb-4 px-0"><ArrowLeft size={17} /> Back to words</Link>
        <EmptyState title="No due cards right now" body="Your current level has no due vocabulary left. Try the sentence builder or choose another level." />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-3 flex items-center justify-between gap-3">
        <Link href="/words" className="btn-ghost min-h-9 px-0 py-1"><ArrowLeft size={17} /> Words</Link>
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
          <span>Card {reviewedCount + 1}/{Math.max(1, totalSession)}</span>
          <LevelBadge level={word.level} />
        </div>
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-slate-100 bg-white px-3 py-2">
          <ProgressMeter value={progressValue} label={`${reviewedCount} reviewed in this session`} />
        </div>
        <div className="p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Translate to German</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">{word.english}</h2>
            <div className="flex flex-wrap justify-end gap-2">
              <LevelBadge level={word.level} />
              <span className="chip bg-white text-slate-600 ring-1 ring-slate-200 capitalize">{word.partOfSpeech}</span>
            </div>
          </div>

          <div className="mt-3">
            <label className="label flex items-center gap-2" htmlFor="word-answer">
              <Keyboard size={16} />
              Your answer
            </label>
            <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)_auto_auto] gap-2">
              <input
                id="word-answer"
                className="input min-h-10 text-base"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") submit();
                }}
                disabled={revealed}
                placeholder="Type the German word"
              />
              <button className="btn-primary min-h-10 px-4 py-2" onClick={submit} disabled={revealed}>
                OK
              </button>
              <button
                className="btn-outline min-h-10 px-3 py-2"
                onClick={() => {
                  setSubmittedAnswer(answer);
                  setRevealed(true);
                }}
                disabled={revealed}
              >
                <Eye size={16} />
                Reveal
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {umlauts.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  className="btn-outline min-h-8 px-2.5 py-1 text-sm"
                  disabled={revealed}
                  onClick={() => setAnswer((current) => `${current}${letter}`)}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          {result ? (
            <div
              className={cn(
                "mt-2 rounded-lg border px-3 py-2 text-sm",
                result.verdict === "correct" && "border-emerald-200 bg-emerald-50 text-emerald-800",
                result.verdict === "almost" && "border-amber-200 bg-amber-50 text-amber-800",
                result.verdict === "incorrect" && "border-rose-200 bg-rose-50 text-rose-800"
              )}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="font-bold capitalize">{result.verdict === "correct" ? "Correct" : result.verdict}</p>
                <p>{result.feedback}</p>
              </div>
              <AnswerDiff userAnswer={submittedAnswer} canonicalAnswer={result.canonical} compact />
            </div>
          ) : null}

          {revealed ? (
            <div className="mt-2 rounded-lg border border-slate-200 bg-white p-3 shadow-soft">
              <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <p className="text-2xl font-bold text-slate-950">{word.gender ? `${word.gender} ` : ""}{word.german}</p>
                  <p className="text-sm text-slate-500">{word.english}</p>
                  {word.plural ? <p className="text-sm text-slate-500">Plural: {word.plural}</p> : null}
                </div>
                <button className="btn-ghost min-h-9 px-2.5 py-1.5" onClick={() => { setAnswer(""); setSubmittedAnswer(""); setResult(null); setRevealed(false); }}>
                  <RotateCcw size={16} />
                  Retry
                </button>
              </div>
              {!result ? (
                <AnswerDiff userAnswer={submittedAnswer} canonicalAnswer={word.gender ? `${word.gender} ${word.german}` : word.german} compact />
              ) : null}
              <div className="mt-2 rounded-lg bg-slate-50 px-3 py-2">
                <p className="font-medium text-slate-900">{word.exampleGerman}</p>
                <p className="text-sm text-slate-500">{word.exampleEnglish}</p>
                {word.sourceTextId ? <p className="mt-1 text-xs font-semibold text-brand-700">From A1 text: {word.sourceTextId}</p> : null}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5 min-[520px]:grid-cols-4">
                {visibleGrades.map((gradeValue) => (
                  <button
                    key={gradeValue}
                    className={cn(
                      "flex min-h-10 items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition",
                      gradeStyles[gradeValue]
                    )}
                    onClick={() => grade(gradeValue)}
                  >
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded bg-white/80 px-1.5 text-xs font-bold shadow-sm">
                      {gradeShortcutLabels[gradeValue]}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold">{gradeLabels[gradeValue]}</span>
                      <span className="block truncate text-[11px] opacity-80">{gradeHints[gradeValue]}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
