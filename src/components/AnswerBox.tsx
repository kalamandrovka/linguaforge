"use client";

import { FormEvent, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { checkAnswer } from "@/lib/answerChecker";
import type { AnswerCheckResult } from "@/types/exercise";
import { AnswerDiff } from "./AnswerDiff";

const helpers = ["ä", "ö", "ü", "ß"];

export function AnswerBox({
  acceptedAnswers,
  explanation,
  onChecked,
  placeholder = "Type your German answer",
}: {
  acceptedAnswers: string[];
  explanation?: string;
  onChecked?: (result: AnswerCheckResult) => void;
  placeholder?: string;
}) {
  const [value, setValue] = useState("");
  const [submittedValue, setSubmittedValue] = useState("");
  const [result, setResult] = useState<AnswerCheckResult | null>(null);

  function submit(event?: FormEvent) {
    event?.preventDefault();
    const next = checkAnswer(value, acceptedAnswers);
    setSubmittedValue(value);
    setResult(next);
    onChecked?.(next);
  }

  function reset() {
    setValue("");
    setSubmittedValue("");
    setResult(null);
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          className="input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          disabled={!!result}
          placeholder={placeholder}
        />
        <button className="btn-primary shrink-0" disabled={!!result} type="submit">
          <Check size={16} />
          OK
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {helpers.map((letter) => (
          <button
            key={letter}
            type="button"
            className="btn-outline px-3 py-1.5"
            disabled={!!result}
            onClick={() => setValue((current) => `${current}${letter}`)}
          >
            {letter}
          </button>
        ))}
        {result ? (
          <button type="button" className="btn-ghost px-3 py-1.5" onClick={reset}>
            <RotateCcw size={15} />
            Try another
          </button>
        ) : null}
      </div>
      {result ? (
        <div
          className={
            result.verdict === "correct"
              ? "rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
              : result.verdict === "almost"
                ? "rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-800"
                : "rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800"
          }
        >
          <p className="text-sm font-semibold capitalize">{result.verdict}</p>
          <p className="mt-1 text-sm">{result.feedback}</p>
          <AnswerDiff userAnswer={submittedValue} canonicalAnswer={result.canonical} />
          {explanation ? <p className="mt-2 text-sm opacity-90">{explanation}</p> : null}
        </div>
      ) : null}
    </form>
  );
}
