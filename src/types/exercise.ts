export type AnswerVerdict = "correct" | "almost" | "incorrect";

export interface AnswerCheckResult {
  verdict: AnswerVerdict;
  canonical: string;
  similarity: number;
  feedback: string;
}
