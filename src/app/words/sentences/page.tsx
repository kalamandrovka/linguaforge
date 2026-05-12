"use client";

import { useMemo, useState } from "react";
import { CEFR_LEVELS, type CEFRLevel } from "@/types/language";
import { VOCAB_SENTENCE_PROMPTS } from "@/data/german/sentenceExercises";
import { useProgress } from "@/hooks/useProgress";
import { XP_REWARDS } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { AnswerBox } from "@/components/AnswerBox";
import { LevelBadge, PageHeader } from "@/components/ui";

export default function WordSentencePage() {
  const { progress, awardXP, recordAnswer, setLastVisited } = useProgress();
  const [level, setLevel] = useState<CEFRLevel>(progress.selectedLevel);
  const [index, setIndex] = useState(0);
  const prompts = useMemo(() => VOCAB_SENTENCE_PROMPTS.filter((prompt) => prompt.level === level), [level]);
  const prompt = prompts[index % Math.max(prompts.length, 1)];

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Vocabulary sentence builder" eyebrow="Translate into German">
        <LevelBadge level={level} />
      </PageHeader>
      <div className="mb-5 flex flex-wrap gap-2">
        {CEFR_LEVELS.map((item) => (
          <button key={item} className={cn("btn-outline", item === level && "border-brand-500 bg-brand-50 text-brand-700")} onClick={() => { setLevel(item); setIndex(0); }}>
            {item}
          </button>
        ))}
      </div>
      {prompt ? (
        <section className="card p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Sentence {index + 1} of {prompts.length}</p>
            <div className="flex flex-wrap justify-end gap-1">
              {prompt.grammarTags.slice(0, 3).map((tag) => <span key={tag} className="chip bg-slate-100 text-slate-600">{tag}</span>)}
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-slate-950">{prompt.english}</h2>
          {prompt.hint ? <p className="mt-2 text-sm text-slate-500">Hint: {prompt.hint}</p> : null}
          <div className="mt-5">
            <AnswerBox
              acceptedAnswers={prompt.acceptedAnswers}
              explanation={prompt.explanation}
              onChecked={(result) => {
                const ok = result.verdict !== "incorrect";
                recordAnswer(ok);
                if (ok) awardXP(XP_REWARDS.vocabSentenceCorrect);
                setLastVisited("/words/sentences");
              }}
            />
          </div>
          <button className="btn-secondary mt-6" onClick={() => setIndex((value) => value + 1)}>
            Next sentence
          </button>
        </section>
      ) : (
        <section className="card p-6 text-slate-600">No sentence prompts are available for this level yet.</section>
      )}
    </div>
  );
}
