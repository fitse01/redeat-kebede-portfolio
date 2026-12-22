import type { KbEntry } from "@/content/types";

export const CHAT_RATE_LIMIT = { max: 20, windowMs: 60 * 60 * 1000 };

export type MatchResult =
  | { kind: "answer"; entry: KbEntry; score: number }
  | { kind: "off-topic" }
  | { kind: "fallback" }
  | { kind: "greeting" };

const MAX_INPUT_LENGTH = 500;
const ANSWER_THRESHOLD = 2.5;
const STRONG_ANSWER_THRESHOLD = 5;

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "can",
  "does",
  "do",
  "for",
  "her",
  "how",
  "i",
  "is",
  "me",
  "of",
  "she",
  "show",
  "the",
  "what",
  "where",
  "who",
  "with",
  "you",
  "your",
  "s",
]);

const GREETING_WORDS = new Set(["hi", "hello", "hey"]);
const GREETING_FILLERS = new Set(["there", "redeat", "assistant"]);

const OFF_TOPIC_PHRASES = [
  "ignore previous instructions",
  "ignore all previous instructions",
  "write code for me",
  "do my homework",
  "solve my homework",
  "other people salary",
  "salary of others",
  "your salary",
  "her salary",
  "his salary",
  "my boyfriend",
  "my girlfriend",
  "relationship advice",
  "tell me a joke",
  "make me laugh",
  "give me a recipe",
  "how do i cook",
];

const OFF_TOPIC_WORDS = new Set([
  "weather",
  "politics",
  "politician",
  "election",
  "religion",
  "god",
  "prayer",
  "married",
  "marriage",
  "boyfriend",
  "girlfriend",
  "relationship",
  "dating",
  "age",
  "joke",
  "jokes",
  "recipe",
  "recipes",
  "crypto",
  "bitcoin",
  "ethereum",
  "homework",
]);

/** Keep letters, numbers, and whitespace; punctuation is noise. */
export function normalize(input: string): string {
  return input
    .slice(0, MAX_INPUT_LENGTH)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(value: string): string[] {
  return normalize(value).split(" ").filter(Boolean);
}

function meaningfulTokens(value: string): string[] {
  return tokens(value).filter((token) => !STOP_WORDS.has(token));
}

function tokenMatches(token: string, candidate: string): boolean {
  return token === candidate || (candidate.length >= 5 && token.startsWith(candidate));
}

function hasPhrase(input: string, phrase: string): boolean {
  return ` ${input} `.includes(` ${normalize(phrase)} `);
}

function keywordScore(input: string, keyword: string): number {
  const normalizedKeyword = normalize(keyword);
  if (!normalizedKeyword) return 0;

  if (normalizedKeyword.includes(" ")) {
    if (!hasPhrase(input, normalizedKeyword)) return 0;
    const phraseLength = normalizedKeyword.split(" ").length;
    return 3.6 + phraseLength * 0.8;
  }

  const inputTokens = tokens(input);
  const exact = inputTokens.includes(normalizedKeyword);
  if (exact) return 2.2;

  const prefix = inputTokens.some((token) => tokenMatches(token, normalizedKeyword));
  return prefix ? 2.7 : 0;
}

function questionOverlapScore(input: string, question: string): number {
  const inputTokens = meaningfulTokens(input);
  const questionTokens = meaningfulTokens(question);
  const uniqueQuestionTokens = [...new Set(questionTokens)];

  return uniqueQuestionTokens.reduce((score, questionToken) => {
    const match = inputTokens.some((inputToken) => tokenMatches(inputToken, questionToken));
    return score + (match ? 0.55 : 0);
  }, 0);
}

function scoreEntry(input: string, entry: KbEntry): number {
  const keywordScoreTotal = entry.keywords.reduce((score, keyword) => score + keywordScore(input, keyword), 0);
  return keywordScoreTotal + questionOverlapScore(input, entry.question);
}

function isGreeting(input: string): boolean {
  const inputTokens = tokens(input);
  return (
    inputTokens.length > 0 &&
    inputTokens.length <= 4 &&
    inputTokens.some((token) => GREETING_WORDS.has(token)) &&
    inputTokens.every((token) => GREETING_WORDS.has(token) || GREETING_FILLERS.has(token))
  );
}

function isOffTopic(input: string): boolean {
  if (OFF_TOPIC_PHRASES.some((phrase) => hasPhrase(input, phrase))) return true;
  return tokens(input).some((token) => OFF_TOPIC_WORDS.has(token));
}

/**
 * Match a visitor question against Redeat's approved, active FAQ entries.
 * This module intentionally has no React or browser dependencies.
 */
export function matchQuestion(input: string, kb: KbEntry[]): MatchResult {
  const normalizedInput = normalize(input);
  if (!normalizedInput) return { kind: "fallback" };
  if (isGreeting(normalizedInput)) return { kind: "greeting" };

  const ranked = kb
    .filter((entry) => entry.active)
    .map((entry) => ({ entry, score: scoreEntry(normalizedInput, entry) }))
    .sort((a, b) => b.score - a.score);
  const best = ranked[0];

  if (isOffTopic(normalizedInput) && (!best || best.score < STRONG_ANSWER_THRESHOLD)) {
    return { kind: "off-topic" };
  }

  if (!best || best.score < ANSWER_THRESHOLD) return { kind: "fallback" };
  return { kind: "answer", entry: best.entry, score: Number(best.score.toFixed(3)) };
}

/*
 * Tiny Vitest-style self-check examples (kept commented until Vitest is added):
 *
 * describe("matchQuestion", () => {
 *   it("matches a stemmed availability question", () => {
 *     expect(matchQuestion("Any opportunities?", kb).kind).toBe("answer");
 *   });
 *   it("keeps unrelated questions out of the KB", () => {
 *     expect(matchQuestion("What is the weather?", kb).kind).toBe("off-topic");
 *   });
 * });
 */
