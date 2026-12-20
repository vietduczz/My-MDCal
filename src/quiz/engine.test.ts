import { describe, expect, it } from 'vitest';
import { CLINICAL_TOPICS } from '../data/topics';
import { getTopicQuizBank, QUIZ_BANKS_BY_TOPIC } from './banks';
import {
  buildQuizSession,
  extractNumericAnswer,
  gradeFillBlank,
  gradeQuestion,
} from './engine';
import type { FillBlankQuizQuestion } from './types';

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

describe('Clinical Quiz Engine & All 9 Topic Banks', () => {
  it('provides a registered quiz bank for every active clinical topic', () => {
    const activeTopics = CLINICAL_TOPICS.filter((t) => t.status === 'active');
    expect(activeTopics.length).toBeGreaterThanOrEqual(9);
    for (const topic of activeTopics) {
      const bank = getTopicQuizBank(topic.id);
      expect(bank, `Missing quiz bank for topic ${topic.id}`).toBeDefined();
      expect(bank!.curated.length).toBeGreaterThanOrEqual(12);
      expect(bank!.generators.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('generates 10 valid, unique, mixed-type questions for every topic', () => {
    const rng = createSeededRng(20261220);

    for (const [topicId, bank] of Object.entries(QUIZ_BANKS_BY_TOPIC)) {
      const session = buildQuizSession(bank, new Set(), 10, rng);
      expect(session, `Topic ${topicId} should yield 10 questions`).toHaveLength(
        10
      );

      const ids = new Set(session.map((q) => q.id));
      expect(ids.size, `Duplicate IDs in topic ${topicId}`).toBe(10);

      const types = new Set(session.map((q) => q.type));
      expect(types.has('mcq')).toBe(true);
      expect(types.has('fill_blank') || types.has('true_false')).toBe(true);

      for (const q of session) {
        expect(q.prompt.trim().length).toBeGreaterThan(10);
        expect(q.explanation.trim().length).toBeGreaterThan(10);
        if (q.type === 'mcq') {
          expect(q.options.length).toBeGreaterThanOrEqual(3);
          expect(q.options).toContain(q.correctOption);
        }
      }
    }
  });

  it('produces fresh, non-repeating questions when refreshing ("Làm mới")', () => {
    const rng = createSeededRng(998877);

    for (const [topicId, bank] of Object.entries(QUIZ_BANKS_BY_TOPIC)) {
      const round1 = buildQuizSession(bank, new Set(), 10, rng);
      const round1Ids = new Set(round1.map((q) => q.id));
      const round2 = buildQuizSession(bank, round1Ids, 10, rng);

      expect(round2).toHaveLength(10);
      const novelCount = round2.filter((q) => !round1Ids.has(q.id)).length;
      expect(
        novelCount,
        `Topic ${topicId} should have at least 7 fresh questions on refresh`
      ).toBeGreaterThanOrEqual(7);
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

  it('grades MCQ and True/False accurately with clear display strings', () => {
    const bank = getTopicQuizBank('rectal-radiotherapy')!;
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
