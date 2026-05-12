import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Layers, Sparkles, Type } from "lucide-react";

const features = [
  { title: "Grammar Path", body: "Follow a clear A1 to B1 beta curriculum with examples, mistakes, quizzes, and sentence practice.", icon: GraduationCap },
  { title: "Daily Words", body: "Review vocabulary with an Anki-like spaced repetition loop that remembers what is due.", icon: Type },
  { title: "Reading Practice", body: "Read graded German texts, check comprehension, and translate useful sentences.", icon: BookOpen },
  { title: "Sentence Builder", body: "Type German answers, use umlaut helpers, and get forgiving but useful feedback.", icon: Layers },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto flex min-h-[74vh] max-w-6xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
            <Sparkles size={16} />
            German beta now open
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl">
            LinguaForge
          </h1>
          <p className="mt-4 text-2xl font-semibold text-brand-700">Build German step by step.</p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            A structured German-learning app for adults who want a calm, curriculum-aligned path through grammar, vocabulary, sentence construction, and graded reading.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/onboarding" className="btn-primary px-5 py-3">
              Start learning
              <ArrowRight size={18} />
            </Link>
            <Link href="/dashboard" className="btn-outline px-5 py-3">
              Open dashboard
            </Link>
          </div>
        </div>
      </section>
      <section className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="card p-5">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon size={21} />
                </div>
                <h2 className="font-semibold text-slate-950">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{feature.body}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
