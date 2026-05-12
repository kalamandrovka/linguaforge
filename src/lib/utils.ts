import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function todayISO(): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

export function isoDateOnly(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

export function daysBetween(a: string, b: string): number {
  const ms = new Date(b).getTime() - new Date(a).getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function addDays(iso: string, days: number): string {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

export function levelColor(level: string): string {
  switch (level) {
    case "A1": return "bg-emerald-100 text-emerald-700";
    case "A2": return "bg-teal-100 text-teal-700";
    case "B1": return "bg-blue-100 text-blue-700";
    case "B2": return "bg-violet-100 text-violet-700";
    case "C1": return "bg-rose-100 text-rose-700";
    default: return "bg-slate-100 text-slate-700";
  }
}
