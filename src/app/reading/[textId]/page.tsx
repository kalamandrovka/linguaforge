"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Headphones,
  HelpCircle,
  Layers,
  MessageCircle,
  PartyPopper,
  PenLine,
  RefreshCw,
  Sparkles,
  Target,
  Volume2,
} from "lucide-react";
import { findReading } from "@/data/german/readings";
import { useProgress } from "@/hooks/useProgress";
import { XP_REWARDS } from "@/lib/progress";
import {
  calculateTextDifficulty,
  generateTutorResponse,
  getCheckpointForReading,
  getGrammarHighlightsForText,
  getPersonalVocabularyForText,
  getReadingExamQuestions,
  getSentenceReconstructionExercises,
  getSentencesForReading,
  getWritingTaskForReading,
  inferWeaknessFromGrammar,
  personalVocabularyKey,
} from "@/lib/textLearning";
import { AnswerBox } from "@/components/AnswerBox";
import { InteractiveGermanText } from "@/components/InteractiveGermanText";
import { LevelBadge, PageHeader, ProgressMeter } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { GrammarHighlight, ReadingExamQuestion, SentenceReconstructionExercise } from "@/types/textLearning";

export default function ReadingDetailPage() {
  const params = useParams<{ textId: string }>();
  const reading = useMemo(() => findReading(params.textId), [params.textId]);
  const {
    progress,
    startReading,
    completeReading,
    awardXP,
    recordAnswer,
    setLastVisited,
    completeTextStep,
    saveUnknownWord,
    markPersonalWordKnown,
    unlockGrammarPattern,
    recordWeakness,
    saveWritingResponse,
  } = useProgress();
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [sentenceResults, setSentenceResults] = useState<Record<number, boolean>>({});
  const [selectedSentenceId, setSelectedSentenceId] = useState<string | undefined>();
  const [selectedWord, setSelectedWord] = useState<string | undefined>();
  const [activeHighlight, setActiveHighlight] = useState<GrammarHighlight | null>(null);
  const [tutorResponse, setTutorResponse] = useState("Choose a sentence, word, or pattern and ask the tutor for a short explanation.");
  const [rebuildAnswers, setRebuildAnswers] = useState<Record<string, string[]>>({});
  const [writing, setWriting] = useState("");
  const [writingSaved, setWritingSaved] = useState(false);

  const difficulty = useMemo(() => (reading ? calculateTextDifficulty(reading, progress) : null), [reading, progress]);
  const sentences = useMemo(() => (reading ? getSentencesForReading(reading) : []), [reading]);
  const highlights = useMemo(() => (reading ? getGrammarHighlightsForText(reading.id) : []), [reading]);
  const personalWords = useMemo(() => (reading ? getPersonalVocabularyForText(progress, reading.id) : []), [progress, reading]);
  const reconstruction = useMemo(() => (reading ? getSentenceReconstructionExercises(reading) : []), [reading]);
  const examQuestions = useMemo(() => (reading ? getReadingExamQuestions(reading) : []), [reading]);
  const writingTask = useMemo(() => (reading ? getWritingTaskForReading(reading) : null), [reading]);
  const checkpoint = useMemo(() => (reading ? getCheckpointForReading(reading) : null), [reading]);

  useEffect(() => {
    if (!reading) return;
    startReading(reading.id);
    setLastVisited(`/reading/${reading.id}`);
    completeTextStep(reading.id, "text", difficulty?.knownPercentage ?? 0);
  }, [reading, startReading, setLastVisited, completeTextStep, difficulty?.knownPercentage]);

  if (!reading || !difficulty || !writingTask || !checkpoint) {
    return (
      <div className="mx-auto max-w-3xl">
        <Link href="/reading" className="btn-ghost mb-4 px-0"><ArrowLeft size={17} /> Back to reading</Link>
        <div className="card p-6">This reading text was not found.</div>
      </div>
    );
  }

  const currentReading = reading;
  const currentDifficulty = difficulty;
  const currentCheckpoint = checkpoint;
  const completed = progress.readings[currentReading.id]?.status === "completed";
  const textProgress = progress.textProgress?.[currentReading.id];
  const comprehensionDone = Object.keys(answers).length === currentReading.comprehensionQuestions.length;
  const sentenceDone = Object.keys(sentenceResults).length === currentReading.sentenceChallenges.length;
  const correctQuestions = currentReading.comprehensionQuestions.filter((q, i) => answers[i] === q.correctIndex).length;
  const selectedSentence = sentences.find((sentence) => sentence.id === selectedSentenceId) ?? sentences[0];
  const loopSteps = [
    ["Text", "text"],
    ["Meaning", "meaning"],
    ["Patterns", "patterns"],
    ["Vocabulary", "vocabulary"],
    ["Practice", "practice"],
    ["Reread", "reread"],
  ] as const;

  function finishReading() {
    if (completed) return;
    const correctSentences = Object.values(sentenceResults).filter(Boolean).length;
    completeTextStep(currentReading.id, "practice", currentDifficulty.knownPercentage);
    completeReading(currentReading.id, correctQuestions + correctSentences);
    awardXP(XP_REWARDS.readingCompleted + correctQuestions * XP_REWARDS.comprehensionCorrect + correctSentences * XP_REWARDS.sentenceCorrect);
  }

  function chooseComprehension(index: number, optionIndex: number) {
    const question = currentReading.comprehensionQuestions[index];
    const ok = optionIndex === question.correctIndex;
    setAnswers((current) => ({ ...current, [index]: optionIndex }));
    recordAnswer(ok);
    if (!ok) {
      recordWeakness("reading-comprehension", {
        sourceId: currentReading.id,
        sourceType: "reading",
        note: `Missed reading question: ${question.question}`,
        recommendedReviewId: currentReading.id,
      });
    }
  }

  function chooseExam(question: ReadingExamQuestion, optionIndex: number) {
    const ok = optionIndex === question.correctIndex;
    setExamAnswers((current) => ({ ...current, [question.id]: optionIndex }));
    recordAnswer(ok);
    if (!ok) {
      recordWeakness("reading-comprehension", {
        sourceId: currentCheckpoint.id,
        sourceType: "checkpoint",
        note: `Mini checkpoint miss: ${question.question}`,
        recommendedReviewId: currentReading.id,
      });
    }
  }

  function handleTutor(action: string) {
    setTutorResponse(
      generateTutorResponse(action, {
        textId: currentReading.id,
        sentenceId: selectedSentence?.id,
        selectedWord,
        learnerLevel: progress.selectedLevel,
        relatedGrammarIds: selectedSentence?.grammarIds ?? currentReading.grammarRefs ?? [],
        relatedVocabularyIds: selectedSentence?.vocabularyIds ?? currentReading.vocabularyRefs ?? [],
      })
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/reading" className="btn-ghost mb-4 px-0"><ArrowLeft size={17} /> Back to reading</Link>
      <PageHeader title={reading.title} eyebrow="Text-first lesson">
        <div className="flex flex-wrap gap-2">
          <LevelBadge level={reading.level} />
          <span className="chip bg-white text-slate-600 ring-1 ring-slate-200 capitalize"><Layers size={13} /> {reading.topic}</span>
          <span className="chip bg-white text-slate-600 ring-1 ring-slate-200"><Clock size={13} /> {reading.estimatedMinutes} min</span>
        </div>
      </PageHeader>

      {completed ? (
        <section className="card mb-5 border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
          <div className="flex items-center gap-3">
            <PartyPopper size={20} />
            <div>
              <h2 className="font-bold">Reading completed</h2>
              <p className="text-sm text-emerald-800">Your reading progress is saved. Reread it and notice how much more you understand.</p>
            </div>
          </div>
        </section>
      ) : null}

      <section className="card mb-5 p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_16rem] md:items-center">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {loopSteps.map(([label, step]) => {
              const active = textProgress?.completedSteps.includes(step) || step === "text";
              return (
                <div key={step} className={cn("rounded-lg border px-3 py-2 text-center text-xs font-semibold", active ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-500")}>
                  {label}
                </div>
              );
            })}
          </div>
          <div>
            <ProgressMeter value={textProgress?.currentKnownPercentage ?? currentDifficulty.knownPercentage} label="Current understanding" />
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <main className="space-y-5">
          <section className="card p-5 sm:p-7">
            <div className="mb-5 grid gap-3 sm:grid-cols-3">
              <Metric label="Difficulty" value={currentDifficulty.readiness} tone={currentDifficulty.readiness === "ready" ? "green" : currentDifficulty.readiness === "stretch" ? "amber" : "rose"} />
              <Metric label="Known words" value={`${currentDifficulty.knownPercentage}%`} />
              <Metric label="Grammar targets" value={currentDifficulty.grammarTargetCount.toString()} />
            </div>

            <div className="space-y-4">
              <InteractiveGermanText
                textId={currentReading.id}
                sentences={sentences}
                highlights={highlights}
                activeHighlightId={activeHighlight?.id}
                knownWords={personalWords.filter((word) => word.status === "known" || word.status === "mastered").map((word) => word.normalizedWord)}
                unknownWords={personalWords.filter((word) => word.status === "unknown" || word.status === "learning").map((word) => word.normalizedWord)}
                sentenceClassName="text-lg leading-9"
                onWordSelect={(word, sentence) => {
                  const clean = word.replace(/[.,!?;:"()]/g, "");
                  setSelectedSentenceId(sentence.id);
                  setSelectedWord(clean);
                  saveUnknownWord({
                    word: clean,
                    sourceTextId: currentReading.id,
                    sourceSentenceId: sentence.id,
                    sentenceContext: sentence.german,
                  });
                }}
                onHighlightSelect={(highlight, sentence) => {
                  setSelectedSentenceId(sentence.id);
                  setActiveHighlight(highlight);
                  unlockGrammarPattern(currentReading.id, highlight.grammarTopicId);
                  completeTextStep(currentReading.id, "patterns", currentDifficulty.knownPercentage);
                }}
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <button className="btn-outline" onClick={() => {
                setSummaryOpen((value) => !value);
                completeTextStep(currentReading.id, "meaning", currentDifficulty.knownPercentage);
              }}>
                {summaryOpen ? "Hide meaning support" : "Quick meaning support"}
              </button>
              <button className="btn-outline" onClick={() => completeTextStep(currentReading.id, "reread", Math.min(100, currentDifficulty.knownPercentage + personalWords.filter((word) => word.status === "known").length * 5))}>
                <RefreshCw size={17} /> Mark reread
              </button>
            </div>
            {summaryOpen ? (
              <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700">{reading.englishSummary}</p>
            ) : null}
          </section>

          <section className="grid gap-5 lg:grid-cols-2">
            <div className="card p-5">
              <div className="flex items-center gap-3 text-slate-500"><Target size={18} /> Grammar from this text</div>
              <div className="mt-4 space-y-3">
                {(highlights.length ? highlights : currentReading.grammarRefs?.slice(0, 4).map((id) => ({
                  id: `${id}-fallback`,
                  textId: currentReading.id,
                  sentenceId: sentences[0]?.id ?? "s1",
                  grammarTopicId: id,
                  highlightedText: id,
                  explanation: "This pattern appears in the text. Open the grammar lesson for the full explanation.",
                  lessonId: id,
                })) ?? []).slice(0, 6).map((highlight) => (
                  <button
                    key={highlight.id}
                    className={cn("w-full rounded-lg border p-3 text-left transition hover:bg-slate-50", activeHighlight?.id === highlight.id ? "border-brand-300 bg-brand-50" : "border-slate-200")}
                    onClick={() => {
                      setActiveHighlight(highlight);
                      setSelectedSentenceId(highlight.sentenceId);
                      unlockGrammarPattern(currentReading.id, highlight.grammarTopicId);
                      completeTextStep(currentReading.id, "patterns", currentDifficulty.knownPercentage);
                    }}
                  >
                    <p className="text-sm font-semibold text-slate-950">{highlight.highlightedText}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">{highlight.explanation}</p>
                    <span className="mt-2 inline-flex text-xs font-semibold text-brand-700">Open pattern</span>
                  </button>
                ))}
              </div>
              {activeHighlight ? (
                <Link href={`/grammar/${activeHighlight.lessonId}`} className="btn-primary mt-4 w-full">Study full grammar lesson</Link>
              ) : null}
            </div>

            <div className="card p-5">
              <div className="flex items-center gap-3 text-slate-500"><Sparkles size={18} /> AI tutor for this text</div>
              <p className="mt-2 text-sm text-slate-600">Local beta tutor. It uses the current text, selected sentence, selected word, and grammar targets.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <TutorButton label="Explain sentence" onClick={() => handleTutor("sentence")} />
                <TutorButton label="Article?" onClick={() => handleTutor("article")} />
                <TutorButton label="Make easier" onClick={() => handleTutor("easier")} />
                <TutorButton label="Quiz me" onClick={() => handleTutor("quiz")} />
                <TutorButton label="Similar sentence" onClick={() => handleTutor("similar")} />
                <TutorButton label="Pattern" onClick={() => handleTutor("pattern")} />
              </div>
              <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <MessageCircle className="mb-2 text-brand-700" size={18} />
                {tutorResponse}
              </div>
            </div>
          </section>

          <section className="card p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-950">Sentence Builder</h2>
                <p className="text-sm text-slate-500">Rebuild real sentences from this text.</p>
              </div>
              <span className="chip bg-slate-100 text-slate-600">word order</span>
            </div>
            <div className="mt-4 space-y-4">
              {reconstruction.map((exercise) => (
                <ReconstructionCard
                  key={exercise.id}
                  exercise={exercise}
                  picked={rebuildAnswers[exercise.id] ?? []}
                  onPick={(chunk) => setRebuildAnswers((current) => ({ ...current, [exercise.id]: [...(current[exercise.id] ?? []), chunk] }))}
                  onReset={() => setRebuildAnswers((current) => ({ ...current, [exercise.id]: [] }))}
                  onMistake={() => {
                    for (const category of inferWeaknessFromGrammar(exercise.grammarTopicIds)) {
                      recordWeakness(category, {
                        sourceId: exercise.id,
                        sourceType: "grammar",
                        note: `Sentence reconstruction needs review: ${exercise.targetSentence}`,
                        recommendedReviewId: currentReading.id,
                      });
                    }
                  }}
                />
              ))}
            </div>
          </section>

          <section className="card p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-950">German Reading Exam Mode</h2>
                <p className="text-sm text-slate-500">Questions and choices stay in German.</p>
              </div>
              <span className="chip bg-slate-100 text-slate-600">{Object.keys(examAnswers).length}/{examQuestions.length}</span>
            </div>
            <div className="mt-4 space-y-4">
              {examQuestions.map((question) => (
                <QuestionCard key={question.id} question={question} selected={examAnswers[question.id]} onChoose={(optionIndex) => chooseExam(question, optionIndex)} />
              ))}
            </div>
          </section>

          <section className="card p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-950">Comprehension</h2>
                <p className="text-sm text-slate-500">Answer from the German text above.</p>
              </div>
              <span className="chip bg-slate-100 text-slate-600">{Object.keys(answers).length}/{reading.comprehensionQuestions.length} answered</span>
            </div>
            <div className="mt-4 space-y-5">
              {reading.comprehensionQuestions.map((question, index) => (
                <div key={question.question} className="rounded-lg border border-slate-200 p-4">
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
                          onClick={() => chooseComprehension(index, optionIndex)}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {answers[index] !== undefined && question.explanation ? <p className="mt-3 text-sm text-slate-600">{question.explanation}</p> : null}
                </div>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-950">Translation Practice</h2>
                <p className="text-sm text-slate-500">Translate related sentences into German.</p>
              </div>
              <span className="chip bg-slate-100 text-slate-600">{Object.keys(sentenceResults).length}/{reading.sentenceChallenges.length} checked</span>
            </div>
            <div className="mt-4 space-y-5">
              {reading.sentenceChallenges.map((challenge, index) => (
                <div key={challenge.english} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="mb-3 font-semibold text-slate-950">{challenge.english}</p>
                  <AnswerBox
                    acceptedAnswers={challenge.acceptedAnswers}
                    explanation={challenge.explanation}
                    onChecked={(result) => {
                      const ok = result.verdict !== "incorrect";
                      setSentenceResults((current) => ({ ...current, [index]: ok }));
                      recordAnswer(ok);
                      if (!ok) {
                        for (const category of inferWeaknessFromGrammar(currentReading.grammarRefs ?? [])) {
                          recordWeakness(category, {
                            sourceId: currentReading.id,
                            sourceType: "reading",
                            note: `Translation practice missed: ${challenge.english}`,
                            recommendedReviewId: currentReading.id,
                          });
                        }
                      }
                    }}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-2">
            <div className="card p-5">
              <div className="flex items-center gap-3 text-slate-500"><Headphones size={18} /> Shadowing prep</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">Audio is not connected in the beta yet. These controls reserve the structure for full-text and sentence playback.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button className="btn-outline" disabled><Volume2 size={16} /> Full text</button>
                <button className="btn-outline" disabled><Volume2 size={16} /> Sentence</button>
              </div>
              <p className="mt-3 text-xs text-slate-500">Pronunciation words to revisit: {selectedWord ?? "tap a difficult word"}</p>
            </div>

            <div className="card p-5">
              <div className="flex items-center gap-3 text-slate-500"><PenLine size={18} /> Writing from this text</div>
              <p className="mt-3 font-semibold text-slate-950">{writingTask.promptGerman}</p>
              <p className="mt-1 text-sm text-slate-500">{writingTask.supportEnglish}</p>
              <textarea
                className="mt-4 min-h-28 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
                value={writing}
                onChange={(event) => {
                  setWriting(event.target.value);
                  setWritingSaved(false);
                }}
                placeholder="Schreibe hier..."
              />
              <button
                className="btn-primary mt-3 w-full"
                onClick={() => {
                  saveWritingResponse(writingTask.id, currentReading.id, writingTask.promptGerman, writing);
                  setWritingSaved(Boolean(writing.trim()));
                }}
              >
                Save writing
              </button>
              {writingSaved ? <p className="mt-2 text-sm font-semibold text-emerald-700">Saved. Nice text-to-writing transfer.</p> : null}
            </div>
          </section>
        </main>

        <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
          <section className="card p-5">
            <h2 className="font-bold text-slate-950">Rereading progress</h2>
            <div className="mt-4 space-y-4">
              <ProgressMeter value={textProgress?.firstReadKnownPercentage ?? currentDifficulty.knownPercentage} label="First read" />
              <ProgressMeter value={textProgress?.currentKnownPercentage ?? currentDifficulty.knownPercentage} label="Current read" />
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-slate-500">Rereads</p>
                  <p className="text-xl font-bold text-slate-950">{textProgress?.rereadCount ?? 0}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-slate-500">Patterns</p>
                  <p className="text-xl font-bold text-slate-950">{textProgress?.grammarPatternsUnlocked.length ?? 0}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-bold text-slate-950">Words from this text</h2>
            <p className="mt-1 text-sm text-slate-500">Tap unknown words in the text to save them here.</p>
            <div className="mt-4 space-y-2">
              {personalWords.length > 0 ? personalWords.map((item) => (
                <div key={item.id} className="rounded-lg bg-slate-50 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-950">{item.word}</p>
                    <button className="text-xs font-semibold text-brand-700" onClick={() => markPersonalWordKnown(item.id)}>
                      Mark known
                    </button>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">{item.sentenceContext}</p>
                </div>
              )) : reading.vocabulary.slice(0, 5).map((item) => (
                <div key={item.german} className="rounded-lg bg-slate-50 p-3">
                  <p className="font-semibold text-slate-950">{item.german}</p>
                  <p className="text-sm text-slate-500">{item.english}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-bold text-slate-950">Mini checkpoint</h2>
            <p className="mt-1 text-sm text-slate-500">{currentCheckpoint.title}</p>
            <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
              {currentCheckpoint.questions.length} German reading questions from this text.
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-bold text-slate-950">Reading status</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                <span>Comprehension</span>
                <span className="font-semibold text-slate-950">{Object.keys(answers).length}/{reading.comprehensionQuestions.length}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                <span>Translations</span>
                <span className="font-semibold text-slate-950">{Object.keys(sentenceResults).length}/{reading.sentenceChallenges.length}</span>
              </div>
            </div>
            <button className="btn-primary mt-5 w-full" disabled={!comprehensionDone || !sentenceDone || completed} onClick={finishReading}>
              <CheckCircle2 size={17} />
              {completed ? "Saved" : "Complete reading"}
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}

function Metric({ label, value, tone = "slate" }: { label: string; value: string; tone?: "slate" | "green" | "amber" | "rose" }) {
  const tones = {
    slate: "bg-slate-50 text-slate-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    rose: "bg-rose-50 text-rose-700",
  };
  return (
    <div className={cn("rounded-lg p-3", tones[tone])}>
      <p className="text-xs font-semibold uppercase tracking-wide opacity-75">{label}</p>
      <p className="mt-1 text-lg font-bold capitalize">{value}</p>
    </div>
  );
}

function TutorButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="min-h-10 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" onClick={onClick}>
      {label}
    </button>
  );
}

function ReconstructionCard({
  exercise,
  picked,
  onPick,
  onReset,
  onMistake,
}: {
  exercise: SentenceReconstructionExercise;
  picked: string[];
  onPick: (chunk: string) => void;
  onReset: () => void;
  onMistake: () => void;
}) {
  const [reportedMistake, setReportedMistake] = useState(false);
  const normalizedPicked = picked.join(" ").replace(/\s+([.,!?])/g, "$1");
  const target = exercise.targetSentence.replace(/[.!?]$/g, "");
  const done = picked.length === exercise.chunks.length;
  const correct = done && normalizedPicked === target;
  const available = exercise.chunks.filter((chunk, index) => picked.filter((value) => value === chunk).length < exercise.chunks.slice(0, index + 1).filter((value) => value === chunk).length);

  useEffect(() => {
    if (done && !correct && !reportedMistake) {
      onMistake();
      setReportedMistake(true);
    }
    if (!done && reportedMistake) setReportedMistake(false);
  }, [done, correct, onMistake, reportedMistake]);

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="min-h-12 rounded-lg bg-white p-3 text-sm font-semibold text-slate-950">
        {picked.length > 0 ? normalizedPicked : "Tap words to rebuild the sentence"}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {available.map((chunk, index) => (
          <button key={`${chunk}-${index}`} className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100" onClick={() => onPick(chunk)}>
            {chunk}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button className="text-sm font-semibold text-slate-500" onClick={onReset}>Reset</button>
        {done ? (
          <span className={cn("text-sm font-semibold", correct ? "text-emerald-700" : "text-rose-700")}>
            {correct ? "Correct word order" : `Try again: ${exercise.targetSentence}`}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function QuestionCard({ question, selected, onChoose }: { question: ReadingExamQuestion; selected?: number; onChoose: (optionIndex: number) => void }) {
  const answered = selected !== undefined;
  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        <HelpCircle size={14} /> {question.type}
      </div>
      <p className="font-semibold text-slate-950">{question.question}</p>
      <div className="mt-3 grid gap-2">
        {question.options.map((option, optionIndex) => {
          const correct = optionIndex === question.correctIndex;
          return (
            <button
              key={option}
              className={cn(
                "min-h-11 rounded-lg border px-4 py-2 text-left text-sm font-medium transition",
                !answered && "border-slate-200 hover:bg-slate-50",
                answered && correct && "border-emerald-200 bg-emerald-50 text-emerald-800",
                answered && selected === optionIndex && !correct && "border-rose-200 bg-rose-50 text-rose-800"
              )}
              disabled={answered}
              onClick={() => onChoose(optionIndex)}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
