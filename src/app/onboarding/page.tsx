"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { LANGUAGES } from "@/data/languages";
import { CEFR_LEVELS, type CEFRLevel, type LanguageCode } from "@/types/language";
import { useProgress } from "@/hooks/useProgress";
import {
  awardXP as awardProgressXP,
  readProgress,
  setLanguageAndLevel as applyLanguageAndLevel,
  writeProgress,
} from "@/lib/progress";
import { cn } from "@/lib/utils";

export default function OnboardingPage() {
  const { progress } = useProgress();
  const [language, setLanguage] = useState<LanguageCode>(progress.selectedLanguage);
  const [level, setLevel] = useState<CEFRLevel>(progress.selectedLevel);

  function saveOnboarding() {
    const current = readProgress();
    let next = applyLanguageAndLevel(current, language, level);
    if (current.xp === 0 && !current.lastActivityDate) {
      next = awardProgressXP(next, 5);
    }
    writeProgress(next);
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-semibold text-brand-700">LinguaForge setup</p>
          <h1 className="mt-1 text-4xl font-bold text-slate-950">Choose your path</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            German is enabled for beta. Other target languages are visible now so the architecture can grow cleanly later.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <section className="card p-5">
            <h2 className="font-semibold text-slate-950">Target language</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  disabled={!item.enabled}
                  onClick={() => setLanguage(item.code)}
                  className={cn(
                    "flex items-center justify-between rounded-xl border p-4 text-left transition",
                    item.enabled ? "hover:bg-slate-50" : "cursor-not-allowed bg-slate-50 opacity-70",
                    language === item.code ? "border-brand-500 bg-brand-50" : "border-slate-200"
                  )}
                >
                  <span>
                    <span className="block font-semibold text-slate-950">
                      <span className="mr-2">{item.flag}</span>
                      {item.name}
                    </span>
                    <span className="text-sm text-slate-500">{item.nativeName}</span>
                  </span>
                  {!item.enabled ? <span className="chip bg-slate-200 text-slate-500"><Lock size={12} />Coming soon</span> : null}
                </button>
              ))}
            </div>
          </section>
          <section className="card p-5">
            <h2 className="font-semibold text-slate-950">Starting level</h2>
            <div className="mt-4 grid grid-cols-5 gap-2 lg:grid-cols-1">
              {CEFR_LEVELS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLevel(item)}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-sm font-semibold transition",
                    level === item ? "border-brand-500 bg-brand-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              You can change your level later from Settings. The beta content is strongest from A1 through B1; B2 and C1 show planned curriculum entries.
            </div>
            <Link className="btn-primary mt-5 w-full py-3" href="/pathway" onClick={saveOnboarding}>
              Continue to pathway setup
              <ArrowRight size={17} />
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
