import type { TopicQuizBank } from '../types';
import { ANTIBIOTICS_QUIZ_BANK } from './antibiotics';
import { CANCER_VTE_QUIZ_BANK } from './cancerVte';
import { HYPERCALCEMIA_QUIZ_BANK } from './hypercalcemia';
import { HYPERKALEMIA_QUIZ_BANK } from './hyperkalemia';
import { HYPERNATREMIA_QUIZ_BANK } from './hypernatremia';
import { HYPOALBUMINEMIA_QUIZ_BANK } from './hypoalbuminemia';
import { HYPOKALEMIA_QUIZ_BANK } from './hypokalemia';
import { HYPONATREMIA_QUIZ_BANK } from './hyponatremia';
import { RECTAL_RADIOTHERAPY_QUIZ_BANK } from './rectalRadiotherapy';

export const QUIZ_BANKS_BY_TOPIC: Record<string, TopicQuizBank> = {
  hyponatremia: HYPONATREMIA_QUIZ_BANK,
  hypernatremia: HYPERNATREMIA_QUIZ_BANK,
  hypokalemia: HYPOKALEMIA_QUIZ_BANK,
  hyperkalemia: HYPERKALEMIA_QUIZ_BANK,
  hypercalcemia: HYPERCALCEMIA_QUIZ_BANK,
  hypoalbuminemia: HYPOALBUMINEMIA_QUIZ_BANK,
  'cancer-vte': CANCER_VTE_QUIZ_BANK,
  antibiotics: ANTIBIOTICS_QUIZ_BANK,
  'rectal-radiotherapy': RECTAL_RADIOTHERAPY_QUIZ_BANK,
};

export function getTopicQuizBank(topicId: string): TopicQuizBank | undefined {
  return QUIZ_BANKS_BY_TOPIC[topicId];
}
