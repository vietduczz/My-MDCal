import type { TopicQuizBank } from '../types';

export const TOPIC_QUIZ_LOADERS: Record<string, () => Promise<TopicQuizBank>> =
  {
    nsclc: () => import('./nsclc').then((m) => m.NSCLC_QUIZ_BANK),
    'breast-cancer': () =>
      import('./breastCancer').then((m) => m.BREAST_CANCER_QUIZ_BANK),
    hyponatremia: () =>
      import('./hyponatremia').then((m) => m.HYPONATREMIA_QUIZ_BANK),
    hypernatremia: () =>
      import('./hypernatremia').then((m) => m.HYPERNATREMIA_QUIZ_BANK),
    hypokalemia: () =>
      import('./hypokalemia').then((m) => m.HYPOKALEMIA_QUIZ_BANK),
    hyperkalemia: () =>
      import('./hyperkalemia').then((m) => m.HYPERKALEMIA_QUIZ_BANK),
    hypercalcemia: () =>
      import('./hypercalcemia').then((m) => m.HYPERCALCEMIA_QUIZ_BANK),
    hypoalbuminemia: () =>
      import('./hypoalbuminemia').then((m) => m.HYPOALBUMINEMIA_QUIZ_BANK),
    'cancer-vte': () =>
      import('./cancerVte').then((m) => m.CANCER_VTE_QUIZ_BANK),
    antibiotics: () =>
      import('./antibiotics').then((m) => m.ANTIBIOTICS_QUIZ_BANK),
    'rectal-radiotherapy': () =>
      import('./rectalRadiotherapy').then(
        (m) => m.RECTAL_RADIOTHERAPY_QUIZ_BANK
      ),
    'breast-systemic-therapy': () =>
      import('./breastSystemicTherapy').then(
        (m) => m.BREAST_SYSTEMIC_THERAPY_QUIZ_BANK
      ),
  };

const bankCache = new Map<string, TopicQuizBank>();

export function getCachedTopicQuizBank(
  topicId: string
): TopicQuizBank | undefined {
  return bankCache.get(topicId);
}

export async function loadTopicQuizBank(
  topicId: string
): Promise<TopicQuizBank | undefined> {
  const cached = bankCache.get(topicId);
  if (cached) return cached;
  const loader = TOPIC_QUIZ_LOADERS[topicId];
  if (!loader) return undefined;
  const bank = await loader();
  bankCache.set(topicId, bank);
  return bank;
}
