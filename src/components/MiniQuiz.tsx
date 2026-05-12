"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/types/grammar";
import { cn } from "@/lib/utils";

export function MiniQuiz({
  questions,
  onComplete,
}: {
  questions: QuizQuestion[];
  onComplete?: (correct: number) => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const question = questions[index];

  if (!question) return null;

  const finished = index === questions.length - 1 && selected !== null;

  function choose(optionIndex: number) {
    if (selected !== null) return;
    setSelected(optionIndex);
  }

  function next() {
    if (selected === null || isDone) return;
    const score = correct + (selected === question.correctIndex ? 1 : 0);
    if (index + 1 >= questions.length) {
      setCorrect(score);
      setIsDone(true);
      onComplete?.(score);
      return;
    }
    setCorrect(score);
    setIndex((value) => value + 1);
    setSelected(null);
  }

  return (
    <div className="card p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-semibold text-slate-950">Mini quiz</h3>
        <span className="text-xs font-medium text-slate-500">
          {index + 1} / {questions.length}
        </span>
      </div>
      <p className="font-medium text-slate-800">{question.prompt}</p>
      <div className="mt-4 grid gap-2">
        {question.options.map((option, optionIndex) => {
          const isCorrect = optionIndex === question.correctIndex;
          const active = selected === optionIndex;
          return (
            <button
              key={option}
              type="button"
              onClick={() => choose(optionIndex)}
              className={cn(
                "rounded-xl border px-4 py-3 text-left text-sm transition",
                selected === null && "border-slate-200 bg-white hover:bg-slate-50",
                selected !== null && isCorrect && "border-emerald-200 bg-emerald-50 text-emerald-800",
                selected !== null && active && !isCorrect && "border-rose-200 bg-rose-50 text-rose-800",
                selected !== null && !active && !isCorrect && "border-slate-200 bg-white text-slate-500"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
      {selected !== null ? (
        <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
          {question.explanation}
          <button type="button" className="btn-primary mt-3 w-full sm:w-auto" onClick={next} disabled={isDone}>
            {isDone ? "Quiz saved" : finished ? "Finish quiz" : "Next question"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
