import type { AnswerCheckResult, AnswerVerdict } from "@/types/exercise";

const STRICT_GENDER_PATTERN = /\b(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|kein|keine|keinen|keinem|keiner|keines)\b/gi;

function stripPunctuation(s: string): string {
  return s.replace(/[.!?,;:]+\s*$/g, "").trim();
}

function collapseWhitespace(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

function normalizeUmlauts(s: string): string {
  return s
    .replace(/ü/g, "ue")
    .replace(/ö/g, "oe")
    .replace(/ä/g, "ae")
    .replace(/ß/g, "ss")
    .replace(/Ü/g, "Ue")
    .replace(/Ö/g, "Oe")
    .replace(/Ä/g, "Ae");
}

function basicNormalize(s: string): string {
  return collapseWhitespace(stripPunctuation(s)).toLowerCase();
}

function normalizeForCompare(s: string): string {
  return normalizeUmlauts(basicNormalize(s));
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const m = a.length;
  const n = b.length;
  const dp: number[] = new Array(n + 1);
  for (let j = 0; j <= n; j++) dp[j] = j;
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = tmp;
    }
  }
  return dp[n];
}

function similarity(a: string, b: string): number {
  const len = Math.max(a.length, b.length);
  if (len === 0) return 1;
  const dist = levenshtein(a, b);
  return 1 - dist / len;
}

function genderArticles(s: string): string[] {
  const matches = s.match(STRICT_GENDER_PATTERN);
  return matches ? matches.map((m) => m.toLowerCase()) : [];
}

function articlesMatch(user: string, target: string): boolean {
  const u = genderArticles(user);
  const t = genderArticles(target);
  if (t.length === 0) return true;
  if (u.length !== t.length) return false;
  for (let i = 0; i < t.length; i++) {
    if (u[i] !== t[i]) return false;
  }
  return true;
}

export interface CheckOptions {
  strictGender?: boolean;
}

export function checkAnswer(
  userInput: string,
  acceptedAnswers: string[],
  options: CheckOptions = {}
): AnswerCheckResult {
  const strictGender = options.strictGender ?? true;
  const accepted = acceptedAnswers.length > 0 ? acceptedAnswers : [""];
  const canonical = accepted[0];
  const userBasic = basicNormalize(userInput);
  const userNorm = normalizeForCompare(userInput);

  if (!userBasic) {
    return {
      verdict: "incorrect",
      canonical,
      similarity: 0,
      feedback: "No answer entered.",
    };
  }

  let bestSim = 0;
  let bestTarget = canonical;

  for (const target of accepted) {
    const targetBasic = basicNormalize(target);
    const targetNorm = normalizeForCompare(target);

    if (userBasic === targetBasic || userNorm === targetNorm) {
      return {
        verdict: "correct",
        canonical: target,
        similarity: 1,
        feedback: "Correct! Well done.",
      };
    }

    const sim = similarity(userNorm, targetNorm);
    if (sim > bestSim) {
      bestSim = sim;
      bestTarget = target;
    }
  }

  const targetNorm = normalizeForCompare(bestTarget);
  const dist = levenshtein(userNorm, targetNorm);
  const longString = targetNorm.length >= 20;
  const tolerance = longString ? 3 : 2;

  let verdict: AnswerVerdict = "incorrect";
  if (dist <= tolerance) {
    verdict = "almost";
  }

  if (verdict === "almost" && strictGender) {
    if (!articlesMatch(userInput, bestTarget)) {
      verdict = "incorrect";
    }
  }

  let feedback: string;
  if (verdict === "almost") {
    feedback = `Almost — small typo. Correct: ${bestTarget}`;
  } else {
    feedback = `Not quite. Correct answer: ${bestTarget}`;
  }

  return {
    verdict,
    canonical: bestTarget,
    similarity: bestSim,
    feedback,
  };
}

export const _internal = { levenshtein, normalizeForCompare, basicNormalize };
