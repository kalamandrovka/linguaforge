"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, HelpCircle, X } from "lucide-react";
import { buildSentenceMeaning, lookupGermanWord } from "@/lib/germanLookup";
import { normalizeTextWord, tokenizeText } from "@/lib/textLearning";
import { cn } from "@/lib/utils";
import type { GrammarHighlight } from "@/types/textLearning";
import type { WordLookupResult, SentenceMeaningResult } from "@/lib/germanLookup";

export interface InteractiveSentenceData {
  id: string;
  german: string;
  english?: string;
  grammarIds?: string[];
}

interface InteractiveGermanTextProps {
  textId?: string;
  sentences: InteractiveSentenceData[];
  highlights?: GrammarHighlight[];
  activeHighlightId?: string | null;
  className?: string;
  sentenceClassName?: string;
  onWordSelect?: (word: string, sentence: InteractiveSentenceData) => void;
  onHighlightSelect?: (highlight: GrammarHighlight, sentence: InteractiveSentenceData) => void;
  showSentenceButtons?: boolean;
  knownWords?: string[];
  unknownWords?: string[];
}

interface PopoverState {
  x: number;
  y: number;
  word: WordLookupResult;
}

export function InteractiveGermanText({
  textId,
  sentences,
  highlights = [],
  activeHighlightId,
  className,
  sentenceClassName,
  onWordSelect,
  onHighlightSelect,
  showSentenceButtons = true,
  knownWords = [],
  unknownWords = [],
}: InteractiveGermanTextProps) {
  const [popover, setPopover] = useState<PopoverState | null>(null);
  const [sentencePanel, setSentencePanel] = useState<SentenceMeaningResult | null>(null);

  useEffect(() => {
    if (!popover) return;
    const close = () => setPopover(null);
    window.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [popover]);

  function openSentence(sentence: InteractiveSentenceData) {
    setSentencePanel(
      buildSentenceMeaning({
        textId,
        sentenceId: sentence.id,
        german: sentence.german,
        english: sentence.english,
        grammarIds: sentence.grammarIds,
      })
    );
  }

  return (
    <div className={cn("relative", className)}>
      <div className="space-y-4">
        {sentences.map((sentence) => (
          <InteractiveSentence
            key={sentence.id}
            sentence={sentence}
            highlights={highlights.filter((highlight) => highlight.sentenceId === sentence.id)}
            activeHighlightId={activeHighlightId}
            className={sentenceClassName}
            showSentenceButton={showSentenceButtons}
            knownWords={knownWords}
            unknownWords={unknownWords}
            onSentence={() => openSentence(sentence)}
            onWord={(event, word) => {
              event.stopPropagation();
              const lookup = lookupGermanWord(word);
              setPopover({ x: event.clientX, y: event.clientY, word: lookup });
              onWordSelect?.(word.replace(/[.,!?;:"()]/g, ""), sentence);
            }}
            onHighlight={(highlight) => {
              onHighlightSelect?.(highlight, sentence);
            }}
          />
        ))}
      </div>

      {popover ? <WordMeaningPopover popover={popover} onClose={() => setPopover(null)} /> : null}
      {sentencePanel ? <SentenceMeaningPanel sentence={sentencePanel} onClose={() => setSentencePanel(null)} /> : null}
    </div>
  );
}

function InteractiveSentence({
  sentence,
  highlights,
  activeHighlightId,
  className,
  showSentenceButton,
  knownWords,
  unknownWords,
  onSentence,
  onWord,
  onHighlight,
}: {
  sentence: InteractiveSentenceData;
  highlights: GrammarHighlight[];
  activeHighlightId?: string | null;
  className?: string;
  showSentenceButton: boolean;
  knownWords: string[];
  unknownWords: string[];
  onSentence: () => void;
  onWord: (event: React.MouseEvent<HTMLButtonElement>, word: string) => void;
  onHighlight: (highlight: GrammarHighlight) => void;
}) {
  const tokens = useMemo(() => tokenizeText(sentence.german), [sentence.german]);
  return (
    <div className="group/sentence rounded-lg transition hover:bg-slate-50/70">
      <p className={cn("text-lg leading-9 text-slate-950", className)} onDoubleClick={onSentence}>
        {tokens.map((token, index) => {
          if (/^\s+$/.test(token)) return token;
          const clean = token.replace(/[.,!?;:"()]/g, "");
          const normalized = normalizeTextWord(clean);
          if (!normalized) return token;
          const highlight = highlights.find((item) => item.highlightedText.includes(clean) || clean.includes(item.highlightedText));
          if (highlight) {
            return (
              <button
                key={`${sentence.id}-${index}`}
                className={cn(
                  "mx-0.5 rounded-md px-1.5 py-0.5 font-semibold transition",
                  activeHighlightId === highlight.id ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-800 hover:bg-brand-100"
                )}
                onClick={(event) => {
                  event.stopPropagation();
                  onHighlight(highlight);
                  onWord(event, token);
                }}
                onDoubleClick={(event) => {
                  event.stopPropagation();
                  onSentence();
                }}
              >
                {token}
              </button>
            );
          }
          return (
            <button
              key={`${sentence.id}-${index}`}
              className={cn(
                "mx-0.5 rounded-md px-1 py-0.5 transition hover:bg-slate-100 focus:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-200",
                unknownWords.includes(normalized) && "bg-amber-50 text-amber-800 underline decoration-amber-300",
                knownWords.includes(normalized) && "bg-emerald-50 text-emerald-800"
              )}
              onClick={(event) => onWord(event, token)}
              onDoubleClick={(event) => {
                event.stopPropagation();
                onSentence();
              }}
            >
              {token}
            </button>
          );
        })}
        {showSentenceButton ? (
          <button
            className="ml-2 inline-flex min-h-8 items-center gap-1 rounded-full border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-500 opacity-100 transition hover:text-brand-700 sm:opacity-0 sm:group-hover/sentence:opacity-100"
            onClick={onSentence}
            aria-label="Satzhilfe öffnen"
          >
            <HelpCircle size={13} /> Satzhilfe
          </button>
        ) : null}
      </p>
    </div>
  );
}

function WordMeaningPopover({ popover, onClose }: { popover: PopoverState; onClose: () => void }) {
  const top = Math.min(popover.y + 12, typeof window === "undefined" ? popover.y : window.innerHeight - 220);
  const left = Math.min(popover.x + 8, typeof window === "undefined" ? popover.x : window.innerWidth - 280);
  return (
    <div
      className="fixed z-50 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white p-4 shadow-xl"
      style={{ top, left }}
      onClick={(event) => event.stopPropagation()}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Wort</p>
          <h3 className="mt-1 text-lg font-bold text-slate-950">{popover.word.lemma}</h3>
          <p className="text-sm text-slate-600">{popover.word.translation}</p>
        </div>
        <button className="rounded-full p-1 text-slate-400 hover:bg-slate-100" onClick={onClose} aria-label="Close word meaning">
          <X size={16} />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="chip bg-slate-100 text-slate-600 capitalize">{partLabel(popover.word.partOfSpeech)}</span>
        {popover.word.article ? <span className="chip bg-brand-50 text-brand-700">{popover.word.article}</span> : null}
        {popover.word.plural ? <span className="chip bg-white text-slate-600 ring-1 ring-slate-200">Plural: {popover.word.plural}</span> : null}
      </div>
      {popover.word.note ? <p className="mt-3 text-sm text-slate-500">{popover.word.note}</p> : null}
      {popover.word.exampleGerman ? (
        <div className="mt-3 rounded-lg bg-slate-50 p-3">
          <p className="text-sm font-semibold text-slate-900">{popover.word.exampleGerman}</p>
          <p className="mt-1 text-xs text-slate-500">{popover.word.exampleEnglish}</p>
        </div>
      ) : null}
    </div>
  );
}

function SentenceMeaningPanel({ sentence, onClose }: { sentence: SentenceMeaningResult; onClose: () => void }) {
  return (
    <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50/70 p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-brand-700"><BookOpen size={16} /> Satzbedeutung</p>
          <h3 className="mt-2 text-lg font-bold text-slate-950">{sentence.german}</h3>
        </div>
        <button className="rounded-full p-1 text-slate-500 hover:bg-white" onClick={onClose} aria-label="Close sentence meaning">
          <X size={16} />
        </button>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-lg bg-white p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Meaning</p>
          <p className="mt-1 text-sm text-slate-700">{sentence.meaning}</p>
        </div>
        <div className="rounded-lg bg-white p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Einfach erklärt</p>
          <p className="mt-1 text-sm text-slate-700">{sentence.simpleGermanExplanation}</p>
        </div>
      </div>
      {sentence.grammarNotes.length > 0 ? (
        <div className="mt-3 rounded-lg bg-white p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Grammatik</p>
          <ul className="mt-2 space-y-1 text-sm text-slate-700">
            {sentence.grammarNotes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </div>
      ) : null}
      <div className="mt-3 rounded-lg bg-white p-3">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Wörter</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {sentence.wordBreakdown.map((word) => (
            <div key={`${word.surface}-${word.lemma}`} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2 text-sm">
              <span className="font-semibold text-slate-900">{word.lemma}</span>
              <span className="text-right text-slate-500">{word.translation}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function partLabel(part: WordLookupResult["partOfSpeech"]) {
  const labels: Record<string, string> = {
    noun: "Nomen",
    verb: "Verb",
    adjective: "Adjektiv",
    adverb: "Adverb",
    preposition: "Präposition",
    conjunction: "Konjunktion",
    pronoun: "Pronomen",
    article: "Artikel",
    phrase: "Ausdruck",
    number: "Zahl",
    unknown: "Unbekannt",
  };
  return labels[part] ?? part;
}
