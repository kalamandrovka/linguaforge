"use client";

import { useState } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import { LANGUAGES } from "@/data/languages";
import { CEFR_LEVELS, type CEFRLevel, type LanguageCode } from "@/types/language";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui";

export default function SettingsPage() {
  const {
    progress,
    setLanguageAndLevel,
    resetProgress,
    exportProgress,
    importProgress,
  } = useProgress();
  const [language, setLanguage] = useState<LanguageCode>(progress.selectedLanguage);
  const [level, setLevel] = useState<CEFRLevel>(progress.selectedLevel);
  const [json, setJson] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  function savePreferences() {
    setLanguageAndLevel(language, level);
    setMessage("Preferences saved locally.");
  }

  function exportJson() {
    setJson(exportProgress());
    setMessage("Progress JSON is ready below.");
  }

  function importJson() {
    const ok = importProgress(json);
    setMessage(ok ? "Progress imported." : "That JSON does not look like valid LinguaForge progress.");
  }

  function resetAll() {
    resetProgress();
    setJson("");
    setMessage("Progress reset.");
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Settings" eyebrow="Local beta preferences" />
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="font-semibold text-slate-950">Learning preferences</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Change target language and level. German is the only enabled beta language.</p>
          <div className="mt-5 space-y-5">
            <div>
              <label className="label">Target language</label>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    className={cn(
                      "rounded-xl border p-3 text-left text-sm",
                      item.enabled ? "hover:bg-slate-50" : "cursor-not-allowed bg-slate-50 opacity-60",
                      language === item.code && "border-brand-500 bg-brand-50"
                    )}
                    disabled={!item.enabled}
                    onClick={() => setLanguage(item.code)}
                  >
                    <span className="font-semibold text-slate-950">{item.flag} {item.name}</span>
                    {!item.enabled ? <span className="ml-2 text-xs text-slate-500">Coming soon</span> : null}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">Current level</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {CEFR_LEVELS.map((item) => (
                  <button key={item} className={level === item ? "btn-primary" : "btn-outline"} onClick={() => setLevel(item)}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn-primary" onClick={savePreferences}>Save preferences</button>
          </div>
        </section>
        <section className="card p-6">
          <h2 className="font-semibold text-slate-950">Progress data</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Everything is stored in localStorage for the beta. You can export it, import it, or reset it.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button className="btn-outline" onClick={exportJson}><Download size={16} /> Export JSON</button>
            <button className="btn-outline" onClick={importJson}><Upload size={16} /> Import JSON</button>
            <button className="btn-outline border-rose-200 text-rose-700 hover:bg-rose-50" onClick={resetAll}><RotateCcw size={16} /> Reset progress</button>
          </div>
          <textarea
            className="input mt-4 min-h-60 font-mono text-xs"
            value={json}
            onChange={(event) => setJson(event.target.value)}
            placeholder="Exported progress appears here. Paste JSON here to import."
          />
          {message ? <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">{message}</p> : null}
        </section>
      </div>
    </div>
  );
}
