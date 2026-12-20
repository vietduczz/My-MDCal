export type QuizQuestionType = 'mcq' | 'true_false' | 'fill_blank';

export type QuizAccent =
  | 'sky'
  | 'amber'
  | 'indigo'
  | 'rose'
  | 'emerald'
  | 'purple'
  | 'teal'
  | 'orange';

interface BaseQuizQuestion {
  id: string;
  type: QuizQuestionType;
  category: string;
  prompt: string;
  explanation: string;
  /** True if generated dynamically from clinical formulas/data */
  isDynamic?: boolean;
}

export interface McqQuizQuestion extends BaseQuizQuestion {
  type: 'mcq';
  options: string[];
  correctOption: string;
}

export interface TrueFalseQuizQuestion extends BaseQuizQuestion {
  type: 'true_false';
  correctAnswer: boolean;
}

export interface FillBlankQuizQuestion extends BaseQuizQuestion {
  type: 'fill_blank';
  inputMode: 'numeric' | 'text';
  expectedNumber?: number;
  tolerance?: number;
  acceptedTexts?: string[];
  displayAnswer: string;
  unit?: string;
  placeholder?: string;
}

export type QuizQuestion =
  | McqQuizQuestion
  | TrueFalseQuizQuestion
  | FillBlankQuizQuestion;

export type UserAnswerValue = string | boolean;

export interface GradedAnswer {
  isCorrect: boolean;
  correctAnswerDisplay: string;
  userAnswerDisplay: string;
}

export type DynamicQuestionGenerator = (
  rng: () => number,
  seedTag: string
) => QuizQuestion | null;

export interface TopicQuizBank {
  topicId: string;
  curated: QuizQuestion[];
  generators: DynamicQuestionGenerator[];
}
