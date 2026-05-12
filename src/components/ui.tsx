"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  GraduationCap,
  Home,
  Settings,
  Sparkles,
  Target,
  Type,
} from "lucide-react";
import type { ReactNode } from "react";
import type { CEFRLevel } from "@/types/language";
import { cn, levelColor } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/pathway", label: "Pathway", icon: Target },
  { href: "/grammar", label: "Grammar", icon: GraduationCap },
  { href: "/words", label: "Words", icon: Type },
  { href: "/reading", label: "Reading", icon: BookOpen },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLanding = pathname === "/" || pathname === "/onboarding";

  if (isLanding) return <>{children}</>;

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#eef4ff_52%,#f8fafc_100%)]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white/90 px-5 py-6 backdrop-blur lg:block">
        <Link href="/dashboard" className="flex items-center gap-3 px-2">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-slate-950 text-white shadow-soft">
            <Sparkles size={20} />
          </span>
          <span>
            <span className="block text-lg font-bold text-slate-950">LinguaForge</span>
            <span className="text-xs text-slate-500">Build German step by step.</span>
          </span>
        </Link>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition",
                  active ? "bg-slate-950 text-white shadow-soft" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                )}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-6 left-5 right-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-950">German beta</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">A focused path through grammar, words, and reading.</p>
        </div>
      </aside>
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/dashboard" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-white">
            <Sparkles size={18} />
          </span>
          <span>
            <span className="block text-base font-bold text-slate-950">LinguaForge</span>
            <span className="text-xs text-slate-500">Build German step by step.</span>
          </span>
        </Link>
      </header>
      <main className="min-h-screen px-4 pb-28 pt-5 sm:px-6 lg:ml-72 lg:px-8 lg:pb-10 lg:pt-8">
        {children}
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 px-2 pb-3 pt-2 backdrop-blur lg:hidden">
        <div className="grid grid-cols-6 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[11px] font-semibold transition",
                  active ? "bg-slate-950 text-white" : "text-slate-500 hover:bg-slate-100"
                )}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function PageHeader({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? <p className="mb-1 text-sm font-semibold text-brand-700">{eyebrow}</p> : null}
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{title}</h1>
      </div>
      {children}
    </header>
  );
}

export function LevelBadge({ level }: { level: CEFRLevel }) {
  return <span className={cn("chip", levelColor(level))}>{level}</span>;
}

export function StatusBadge({ status }: { status: "not-started" | "in-progress" | "completed" | "coming-soon" }) {
  const styles = {
    "not-started": "bg-slate-100 text-slate-600",
    "in-progress": "bg-amber-100 text-amber-700",
    completed: "bg-emerald-100 text-emerald-700",
    "coming-soon": "bg-slate-200 text-slate-500",
  };
  const label = status === "not-started" ? "Not started" : status === "in-progress" ? "In progress" : status === "coming-soon" ? "Coming soon" : "Completed";
  return <span className={cn("chip", styles[status])}>{label}</span>;
}

export function ProgressMeter({ value, label }: { value: number; label?: string }) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div>
      {label ? <div className="mb-1 text-xs font-medium text-slate-500">{label}</div> : null}
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-slate-950 transition-all duration-500" style={{ width: `${safe}%` }} />
      </div>
    </div>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="card p-8 text-center">
      <p className="text-lg font-semibold text-slate-950">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}
