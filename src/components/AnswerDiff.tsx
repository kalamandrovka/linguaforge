import { cn } from "@/lib/utils";

type DiffKind = "match" | "wrong" | "missing" | "extra";

type DiffPart = {
  text: string;
  kind: DiffKind;
};

type Unit = {
  text: string;
  norm: string;
};

function stripFinalPunctuation(value: string): string {
  return value.replace(/[.!?,;:]+\s*$/g, "").trim();
}

function normalizeChar(char: string): string {
  return char
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");
}

function toUnits(value: string): Unit[] {
  return stripFinalPunctuation(value)
    .replace(/\s+/g, " ")
    .split("")
    .map((char) => ({ text: char, norm: normalizeChar(char) }));
}

function merge(parts: DiffPart[]): DiffPart[] {
  const result: DiffPart[] = [];
  for (const part of parts) {
    const last = result[result.length - 1];
    if (last && last.kind === part.kind) {
      last.text += part.text;
    } else {
      result.push({ ...part });
    }
  }
  return result;
}

function lcsMatrix(user: Unit[], target: Unit[]) {
  const dp = Array.from({ length: user.length + 1 }, () => new Array<number>(target.length + 1).fill(0));
  for (let i = user.length - 1; i >= 0; i -= 1) {
    for (let j = target.length - 1; j >= 0; j -= 1) {
      dp[i][j] = user[i].norm === target[j].norm
        ? dp[i + 1][j + 1] + 1
        : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  return dp;
}

export function buildAnswerDiff(userAnswer: string, canonicalAnswer: string) {
  const user = toUnits(userAnswer);
  const target = toUnits(canonicalAnswer);
  const dp = lcsMatrix(user, target);
  const userParts: DiffPart[] = [];
  const targetParts: DiffPart[] = [];
  let i = 0;
  let j = 0;

  while (i < user.length || j < target.length) {
    if (i < user.length && j < target.length && user[i].norm === target[j].norm) {
      userParts.push({ text: user[i].text, kind: "match" });
      targetParts.push({ text: target[j].text, kind: "match" });
      i += 1;
      j += 1;
      continue;
    }

    if (i < user.length && (j >= target.length || dp[i + 1][j] >= dp[i][j + 1])) {
      userParts.push({ text: user[i].text, kind: "extra" });
      i += 1;
      continue;
    }

    if (j < target.length) {
      targetParts.push({ text: target[j].text, kind: "missing" });
      j += 1;
    }
  }

  return {
    userParts: merge(userParts),
    targetParts: merge(targetParts),
  };
}

function DiffLine({ label, parts, compact = false }: { label: string; parts: DiffPart[]; compact?: boolean }) {
  if (compact) {
    return (
      <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-2">
        <p className="pt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        <div className="flex min-h-8 flex-wrap gap-1 rounded-md bg-white/80 p-1.5 font-mono text-sm leading-6 text-slate-950 ring-1 ring-slate-200">
          {parts.length > 0 ? parts.map((part, index) => (
            <span
              key={`${part.kind}-${index}-${part.text}`}
              className={cn(
                "rounded px-1 py-0.5 whitespace-pre-wrap",
                part.kind === "match" && "bg-emerald-100 text-emerald-900",
                part.kind === "wrong" && "bg-rose-100 text-rose-900",
                part.kind === "missing" && "bg-rose-100 text-rose-900 ring-1 ring-rose-200",
                part.kind === "extra" && "bg-rose-100 text-rose-900 ring-1 ring-rose-200"
              )}
            >
              {part.text === " " ? "\u00A0" : part.text}
            </span>
          )) : (
            <span className="rounded bg-rose-100 px-1 py-0.5 text-rose-900">empty</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <div className={cn(
        "flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white font-mono text-slate-950",
        compact ? "min-h-10 p-2 text-sm leading-7" : "min-h-12 p-3 text-base leading-8"
      )}>
        {parts.length > 0 ? parts.map((part, index) => (
          <span
            key={`${part.kind}-${index}-${part.text}`}
            className={cn(
              "rounded px-1.5 py-0.5 whitespace-pre-wrap",
              part.kind === "match" && "bg-emerald-100 text-emerald-900",
              part.kind === "wrong" && "bg-rose-100 text-rose-900",
              part.kind === "missing" && "bg-rose-100 text-rose-900 ring-1 ring-rose-200",
              part.kind === "extra" && "bg-rose-100 text-rose-900 ring-1 ring-rose-200"
            )}
          >
            {part.text === " " ? "\u00A0" : part.text}
          </span>
        )) : (
          <span className="rounded bg-rose-100 px-1.5 py-0.5 text-rose-900">No answer typed</span>
        )}
      </div>
    </div>
  );
}

export function AnswerDiff({
  userAnswer,
  canonicalAnswer,
  compact = false,
}: {
  userAnswer: string;
  canonicalAnswer: string;
  compact?: boolean;
}) {
  const { userParts, targetParts } = buildAnswerDiff(userAnswer, canonicalAnswer);

  return (
    <div className={cn("mt-4 rounded-lg bg-slate-50", compact ? "space-y-1.5 p-2" : "space-y-3 p-4")}>
      <div className={cn("flex flex-wrap gap-2 text-xs font-medium text-slate-600", compact && "sr-only")}>
        <span className="rounded bg-emerald-100 px-2 py-1 text-emerald-900">Green = correct</span>
        <span className="rounded bg-rose-100 px-2 py-1 text-rose-900">Red = missing or mistaken</span>
      </div>
      <DiffLine label="Your answer" parts={userParts} compact={compact} />
      <DiffLine label="Expected answer" parts={targetParts} compact={compact} />
    </div>
  );
}
