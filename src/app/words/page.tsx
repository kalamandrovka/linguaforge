"use client";

import Link from "next/link";
import { Play, Wand2 } from "lucide-react";
import { CEFR_LEVELS } from "@/types/language";
import { VOCABULARY } from "@/data/german/vocabulary";
import { useProgress } from "@/hooks/useProgress";
import { getDueCards } from "@/lib/progress";
import { LevelBadge, PageHeader } from "@/components/ui";

export default function WordsPage() {
  const { progress, setLevel } = useProgress();
  const words = VOCABULARY.filter((word) => word.level === progress.selectedLevel);
  const due = getDueCards(progress, words.map((word) => word.id));
  const reviewed = Object.keys(progress.srs).length;
  const personalWords = Object.values(progress.personalVocabulary ?? {});

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Daily words" eyebrow="Vocabulary practice">
        <LevelBadge level={progress.selectedLevel} />
      </PageHeader>
      <section className="grid gap-4 md:grid-cols-4">
        <div className="card p-5">
          <p className="text-sm text-slate-500">Due words</p>
          <p className="mt-2 text-4xl font-bold text-slate-950">{due.length}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Words at this level</p>
          <p className="mt-2 text-4xl font-bold text-slate-950">{words.length}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Cards touched</p>
          <p className="mt-2 text-4xl font-bold text-slate-950">{reviewed}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Saved from texts</p>
          <p className="mt-2 text-4xl font-bold text-slate-950">{personalWords.length}</p>
        </div>
      </section>
      <section className="card mt-5 p-5">
        <h2 className="font-semibold text-slate-950">Choose level</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {CEFR_LEVELS.map((level) => (
            <button key={level} type="button" className={progress.selectedLevel === level ? "btn-primary" : "btn-outline"} onClick={() => setLevel(level)}>
              {level}
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/words/review" className="btn-primary">
            <Play size={17} />
            Start review
          </Link>
          <Link href="/words/sentences" className="btn-outline">
            <Wand2 size={17} />
            Sentence builder
          </Link>
        </div>
      </section>
      <section className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {personalWords.slice(0, 6).map((item) => (
          <article key={item.id} className="card border-brand-100 bg-brand-50/50 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-950">{item.word}</h3>
                <p className="text-sm text-slate-500">Saved from {item.sourceTextId}</p>
              </div>
              <span className="chip bg-white text-brand-700 ring-1 ring-brand-100">text word</span>
            </div>
            <p className="mt-3 line-clamp-2 text-sm text-slate-600">{item.sentenceContext}</p>
          </article>
        ))}
        {words.slice(0, 24).map((word) => (
          <article key={word.id} className="card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-950">{word.gender ? `${word.gender} ` : ""}{word.german}</h3>
                <p className="text-sm text-slate-500">{word.english}</p>
              </div>
              <LevelBadge level={word.level} />
            </div>
            <p className="mt-3 text-sm text-slate-600">{word.exampleGerman}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
