import { normalizeSearchText } from '../utils/format';
import type {
  FillBlankQuizQuestion,
  GradedAnswer,
  McqQuizQuestion,
  QuizQuestion,
  TopicQuizBank,
  UserAnswerValue,
} from './types';

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickRandom<T>(items: T[], rng: () => number = Math.random): T {
  return items[Math.floor(rng() * items.length)];
}

/**
 * Extracts a numeric value from a user's fill-in-the-blank response.
 * Supports Vietnamese comma decimals ("45,2"), dots ("45.2"), and ignores trailing units ("45,2 mL/phút").
 */
export function extractNumericAnswer(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '.');
  const match = cleaned.match(/-?\d+(\.\d+)?/);
  if (!match) return null;
  const val = Number(match[0]);
  return Number.isFinite(val) ? val : null;
}

/**
 * Normalizes free-text clinical answers for forgiving grading
 * (diacritic-insensitive, case-insensitive, ignores extra spaces and hyphens).
 */
export function normalizeAnswerToken(raw: string): string {
  return normalizeSearchText(raw)
    .replace(/[-–—_/]+/g, ' ')
    .replace(/[.,;:()]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function gradeFillBlank(
  question: FillBlankQuizQuestion,
  rawAnswer: string
): boolean {
  const trimmed = rawAnswer.trim();
  if (!trimmed) return false;

  if (question.inputMode === 'numeric' && question.expectedNumber !== undefined) {
    const parsed = extractNumericAnswer(trimmed);
    if (parsed === null) return false;
    const tol = question.tolerance ?? 0.05;
    return Math.abs(parsed - question.expectedNumber) <= tol + 1e-9;
  }

  const normalizedUser = normalizeAnswerToken(trimmed);
  if (!normalizedUser) return false;

  const accepted = [
    ...(question.acceptedTexts ?? []),
    question.displayAnswer,
  ];
  return accepted.some((acc) => {
    const normAcc = normalizeAnswerToken(acc);
    return (
      normalizedUser === normAcc ||
      normalizedUser.replace(/\s+/g, '') === normAcc.replace(/\s+/g, '')
    );
  });
}

export function gradeQuestion(
  question: QuizQuestion,
  userAnswer: UserAnswerValue
): GradedAnswer {
  if (question.type === 'mcq') {
    const str = String(userAnswer);
    return {
      isCorrect: str === question.correctOption,
      correctAnswerDisplay: question.correctOption,
      userAnswerDisplay: str,
    };
  }

  if (question.type === 'true_false') {
    const boolVal = Boolean(userAnswer);
    return {
      isCorrect: boolVal === question.correctAnswer,
      correctAnswerDisplay: question.correctAnswer ? 'ĐÚNG' : 'SAI',
      userAnswerDisplay: boolVal ? 'ĐÚNG' : 'SAI',
    };
  }

  const rawText = String(userAnswer).trim();
  return {
    isCorrect: gradeFillBlank(question, rawText),
    correctAnswerDisplay: question.unit
      ? `${question.displayAnswer} ${question.unit}`
      : question.displayAnswer,
    userAnswerDisplay: rawText || '(Chưa nhập)',
  };
}

function cloneWithShuffledOptions(
  question: QuizQuestion,
  rng: () => number
): QuizQuestion {
  if (question.type !== 'mcq') return question;
  const uniqueOpts = Array.from(new Set(question.options));
  const mcq: McqQuizQuestion = {
    ...question,
    options: shuffleArray(uniqueOpts, rng),
  };
  return mcq;
}

/**
 * Generates a fresh 10-question session with balanced question types (MCQ, Fill-in-blank, True/False):
 * - Runs dynamic formula/data generators for fresh clinical calculation cases.
 * - Prioritizes unseen curated questions over recently shown IDs so clicking "Làm mới"
 *   reliably yields a brand-new, non-repeating set of 10 questions.
 */
export function buildQuizSession(
  bank: TopicQuizBank,
  previousIds: ReadonlySet<string> = new Set(),
  count = 10,
  rng: () => number = Math.random
): QuizQuestion[] {
  const seedTag = `${Date.now().toString(36)}-${Math.floor(rng() * 1e6).toString(36)}`;
  const selected: QuizQuestion[] = [];
  const usedIds = new Set<string>();
  const usedPrompts = new Set<string>();

  const tryPush = (q: QuizQuestion | null): boolean => {
    if (!q) return false;
    if (usedIds.has(q.id) || usedPrompts.has(q.prompt)) return false;
    usedIds.add(q.id);
    usedPrompts.add(q.prompt);
    selected.push(cloneWithShuffledOptions(q, rng));
    return true;
  };

  // 1. Generate up to 3 fresh dynamic/parametric clinical questions first
  const shuffledGenerators = shuffleArray(bank.generators, rng);
  const dynamicTarget = Math.min(3, shuffledGenerators.length, count);
  for (let i = 0; i < shuffledGenerators.length && selected.length < dynamicTarget; i++) {
    try {
      const q = shuffledGenerators[i](rng, `${seedTag}-${i}`);
      tryPush(q);
    } catch {
      // Skip generator if an edge case occurs
    }
  }

  // 2. Partition curated bank into unseen vs previously seen
  const unseenCurated = shuffleArray(
    bank.curated.filter((q) => !previousIds.has(q.id)),
    rng
  );
  const seenCurated = shuffleArray(
    bank.curated.filter((q) => previousIds.has(q.id)),
    rng
  );

  // Target balanced mix across remaining slots (prioritize unseen fill_blank + true_false + mcq)
  const countByType = (t: QuizQuestion['type']) =>
    selected.filter((q) => q.type === t).length;

  const desiredFillBlanks = 2;
  const desiredTrueFalse = 2;

  const pullTypeFromPool = (
    pool: QuizQuestion[],
    type: QuizQuestion['type'],
    targetCount: number
  ) => {
    for (const q of pool) {
      if (selected.length >= count || countByType(type) >= targetCount) break;
      if (q.type === type) {
        tryPush(q);
      }
    }
  };

  // Ensure fill-in-the-blank and true/false representation from unseen pool first
  pullTypeFromPool(unseenCurated, 'fill_blank', desiredFillBlanks);
  pullTypeFromPool(unseenCurated, 'true_false', desiredTrueFalse);

  // Fill remainder from unseen curated pool
  for (const q of unseenCurated) {
    if (selected.length >= count) break;
    tryPush(q);
  }

  // If unseen curated pool had fewer than needed, try additional dynamic variants
  if (selected.length < count && shuffledGenerators.length > 0) {
    for (let round = 1; round <= 3 && selected.length < count; round++) {
      for (let i = 0; i < shuffledGenerators.length && selected.length < count; i++) {
        try {
          const q = shuffledGenerators[i](rng, `${seedTag}-r${round}-${i}`);
          tryPush(q);
        } catch {
          // Ignore
        }
      }
    }
  }

  // Finally fall back to seen curated pool if bank is smaller than history
  if (selected.length < count) {
    pullTypeFromPool(seenCurated, 'fill_blank', desiredFillBlanks);
    pullTypeFromPool(seenCurated, 'true_false', desiredTrueFalse);
    for (const q of seenCurated) {
      if (selected.length >= count) break;
      tryPush(q);
    }
  }

  // Final shuffle so dynamic/fill-blank/true-false/mcq appear in an engaging natural mix
  return shuffleArray(selected, rng);
}
