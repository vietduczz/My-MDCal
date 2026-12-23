import { describe, expect, it } from 'vitest';
import { CLINICAL_TOPICS } from '../data/topics';
import { loadTopicQuizBank, TOPIC_QUIZ_LOADERS } from './banks';
import {
  buildQuizSession,
  extractNumericAnswer,
  gradeFillBlank,
  gradeQuestion,
} from './engine';
import type { FillBlankQuizQuestion, TopicQuizBank } from './types';

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

async function loadAllBanks(): Promise<Array<[string, TopicQuizBank]>> {
  const entries: Array<[string, TopicQuizBank]> = [];
  for (const topicId of Object.keys(TOPIC_QUIZ_LOADERS)) {
    const bank = await loadTopicQuizBank(topicId);
    if (bank) entries.push([topicId, bank]);
  }
  return entries;
}

describe('Clinical Quiz Engine & All Active Topic Banks (50 questions/topic)', () => {
  it(
    'provides exactly 50 curated questions + dynamic generators for every active topic',
    async () => {
      const activeTopics = CLINICAL_TOPICS.filter((t) => t.status === 'active');
      expect(activeTopics.length).toBeGreaterThanOrEqual(9);
      const loaded = await Promise.all(
        activeTopics.map(async (topic) => ({
          topic,
          bank: await loadTopicQuizBank(topic.id),
        }))
      );
      for (const { topic, bank } of loaded) {
        expect(bank, `Missing quiz bank for topic ${topic.id}`).toBeDefined();
        expect(
          bank!.curated.length,
          `Topic ${topic.id} must have exactly 50 curated questions`
        ).toBe(50);
        expect(bank!.generators.length).toBeGreaterThanOrEqual(2);
      }
    },
    15000
  );

  it('audits all curated questions across every active topic for unique IDs, unique prompts, valid MCQs, and self-grading fill-blanks', async () => {
    const activeTopics = CLINICAL_TOPICS.filter((t) => t.status === 'active');
    const allBanks = await loadAllBanks();
    expect(allBanks.length).toBeGreaterThanOrEqual(activeTopics.length);

    for (const [topicId, bank] of allBanks) {
      const ids = new Set<string>();
      const prompts = new Set<string>();

      for (const q of bank.curated) {
        expect(ids.has(q.id), `Duplicate ID ${q.id} in ${topicId}`).toBe(false);
        ids.add(q.id);

        const normPrompt = q.prompt.trim().toLowerCase();
        expect(
          prompts.has(normPrompt),
          `Duplicate prompt in ${topicId}: ${q.id}`
        ).toBe(false);
        prompts.add(normPrompt);

        expect(q.prompt.trim().length).toBeGreaterThan(10);
        expect(q.explanation.trim().length).toBeGreaterThan(10);

        if (q.type === 'mcq') {
          const uniqueOptions = new Set(q.options);
          expect(
            uniqueOptions.size,
            `MCQ ${q.id} in ${topicId} must have 4 distinct options`
          ).toBe(4);
          expect(
            q.options,
            `MCQ ${q.id} in ${topicId} missing correctOption`
          ).toContain(q.correctOption);
        }

        if (q.type === 'fill_blank') {
          expect(
            gradeFillBlank(q, q.displayAnswer),
            `Fill-blank ${q.id} in ${topicId} failed self-check with "${q.displayAnswer}"`
          ).toBe(true);
        }

        if (topicId === 'antibiotics') {
          const combined = `${q.prompt} ${q.explanation}`.toLowerCase();
          expect(
            combined.includes('curb-65') || combined.includes('curb 65'),
            `Antibiotics question ${q.id} should not reference removed CURB-65`
          ).toBe(false);
        }
      }
    }
  });

  it('generates 10 valid, unique, mixed-type questions for every topic', async () => {
    const rng = createSeededRng(20261220);
    const allBanks = await loadAllBanks();

    for (const [topicId, bank] of allBanks) {
      const session = buildQuizSession(bank, new Set(), 10, rng);
      expect(session, `Topic ${topicId} should yield 10 questions`).toHaveLength(
        10
      );

      const ids = new Set(session.map((q) => q.id));
      expect(ids.size, `Duplicate IDs in topic ${topicId}`).toBe(10);

      const types = new Set(session.map((q) => q.type));
      expect(types.has('mcq')).toBe(true);
      expect(types.has('fill_blank') || types.has('true_false')).toBe(true);
    }
  });

  it('supports 5 consecutive non-repeating refresh rounds (zero curated overlap across rounds 1..5)', async () => {
    const rng = createSeededRng(998877);
    const allBanks = await loadAllBanks();

    for (const [topicId, bank] of allBanks) {
      const seenCuratedIds = new Set<string>();
      for (let round = 1; round <= 5; round++) {
        const session = buildQuizSession(bank, seenCuratedIds, 10, rng);
        expect(session).toHaveLength(10);
        for (const q of session) {
          if (!q.isDynamic) {
            expect(
              seenCuratedIds.has(q.id),
              `Topic ${topicId} repeated curated ID ${q.id} on round ${round}`
            ).toBe(false);
            seenCuratedIds.add(q.id);
          }
        }
      }
      expect(seenCuratedIds.size).toBeGreaterThanOrEqual(35);
    }
  });

  it('grades numeric fill-in-the-blank answers with Vietnamese comma, dot, units, and tolerance', () => {
    const q: FillBlankQuizQuestion = {
      id: 'test-num',
      type: 'fill_blank',
      category: 'Test',
      prompt: 'Test numeric blank',
      inputMode: 'numeric',
      expectedNumber: 13.6,
      tolerance: 0.2,
      displayAnswer: '13,6',
      unit: 'mmol',
      explanation: 'Test explanation',
    };

    expect(extractNumericAnswer('13,6 mmol')).toBe(13.6);
    expect(gradeFillBlank(q, '13,6')).toBe(true);
    expect(gradeFillBlank(q, '13.6')).toBe(true);
    expect(gradeFillBlank(q, '13,5 mmol')).toBe(true);
    expect(gradeFillBlank(q, '13.8')).toBe(true);
    expect(gradeFillBlank(q, '14.5')).toBe(false);
    expect(gradeFillBlank(q, '')).toBe(false);
  });

  it('grades text fill-in-the-blank answers case- and diacritic-insensitively', () => {
    const q: FillBlankQuizQuestion = {
      id: 'test-text',
      type: 'fill_blank',
      category: 'Test',
      prompt: 'Test text blank',
      inputMode: 'text',
      acceptedTexts: ['DPD', 'DPYD'],
      displayAnswer: 'DPD',
      explanation: 'Test explanation',
    };

    expect(gradeQuestion(q, 'dpd').isCorrect).toBe(true);
    expect(gradeQuestion(q, '  DPD  ').isCorrect).toBe(true);
    expect(gradeQuestion(q, 'dpyd').isCorrect).toBe(true);
    expect(gradeQuestion(q, 'CYP3A4').isCorrect).toBe(false);
  });

  it('grades MCQ and True/False accurately with clear display strings', async () => {
    const bank = (await loadTopicQuizBank('rectal-radiotherapy'))!;
    const mcq = bank.curated.find((q) => q.type === 'mcq')!;
    const tf = bank.curated.find((q) => q.type === 'true_false')!;

    if (mcq.type === 'mcq') {
      expect(gradeQuestion(mcq, mcq.correctOption).isCorrect).toBe(true);
      const wrong = mcq.options.find((o) => o !== mcq.correctOption)!;
      expect(gradeQuestion(mcq, wrong).isCorrect).toBe(false);
    }

    if (tf.type === 'true_false') {
      expect(gradeQuestion(tf, tf.correctAnswer).isCorrect).toBe(true);
      expect(gradeQuestion(tf, !tf.correctAnswer).isCorrect).toBe(false);
      expect(gradeQuestion(tf, tf.correctAnswer).correctAnswerDisplay).toBe(
        tf.correctAnswer ? 'ĐÚNG' : 'SAI'
      );
    }
  });
});
