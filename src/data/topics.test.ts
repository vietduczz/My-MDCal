import { describe, expect, it } from 'vitest';
import {
  APP_BRAND,
  APP_NAME,
  CLINICAL_MODES,
  CLINICAL_TOPICS,
  getModeBySlug,
  getModeConfig,
} from './topics';

describe('Clinical Oncology Handbook modes & topics registry', () => {
  it('keeps brand "MyMDCal" with subtitle "Sổ tay Ung thư lâm sàng"', () => {
    expect(APP_BRAND).toBe('MyMDCal');
    expect(APP_NAME).toBe('Sổ tay Ung thư lâm sàng');
  });

  it('defines the 4 clinical modes: Tổng quan, Nội khoa, Xạ trị, and Hóa trị', () => {
    expect(CLINICAL_MODES.map((m) => m.id)).toEqual([
      'overview',
      'internal-medicine',
      'radiotherapy',
      'chemotherapy',
    ]);
    expect(CLINICAL_MODES.map((m) => m.label)).toEqual([
      'Tổng quan',
      'Nội khoa',
      'Xạ trị',
      'Hóa trị',
    ]);
  });

  it('assigns NSCLC and Breast Cancer to the Tổng quan mode', () => {
    const overviewTopics = CLINICAL_TOPICS.filter(
      (t) => t.mode === 'overview' && t.status === 'active'
    );
    expect(overviewTopics).toHaveLength(2);
    expect(overviewTopics.map((t) => t.id)).toEqual([
      'nsclc',
      'breast-cancer',
    ]);
    expect(overviewTopics[1]?.title).toBe('Ung thư vú');
  });

  it('assigns all 8 existing clinical topics to the Nội khoa mode', () => {
    const internalMedicineTopics = CLINICAL_TOPICS.filter(
      (t) => t.mode === 'internal-medicine' && t.status === 'active'
    );
    expect(internalMedicineTopics).toHaveLength(8);
    expect(internalMedicineTopics.map((t) => t.id)).toEqual([
      'hyponatremia',
      'hypernatremia',
      'hypokalemia',
      'hyperkalemia',
      'hypercalcemia',
      'hypoalbuminemia',
      'cancer-vte',
      'antibiotics',
    ]);
  });

  it('assigns Rectal Cancer Radiotherapy to the Xạ trị mode', () => {
    const rtTopics = CLINICAL_TOPICS.filter(
      (t) => t.mode === 'radiotherapy' && t.status === 'active'
    );
    expect(rtTopics).toHaveLength(1);
    expect(rtTopics[0]?.id).toBe('rectal-radiotherapy');
    expect(rtTopics[0]?.title).toBe('Xạ trị Ung thư trực tràng');
  });

  it('assigns Breast Cancer Systemic Therapy to the Hóa trị mode', () => {
    const chemoTopics = CLINICAL_TOPICS.filter(
      (t) => t.mode === 'chemotherapy' && t.status === 'active'
    );
    expect(chemoTopics).toHaveLength(1);
    expect(chemoTopics[0]?.id).toBe('breast-systemic-therapy');
    expect(chemoTopics[0]?.title).toBe('Điều trị toàn thân Ung thư vú');
  });

  it('resolves modes cleanly by Vietnamese slug or ID', () => {
    expect(getModeBySlug('tong-quan')?.id).toBe('overview');
    expect(getModeBySlug('noi-khoa')?.id).toBe('internal-medicine');
    expect(getModeBySlug('xa-tri')?.id).toBe('radiotherapy');
    expect(getModeBySlug('hoa-tri')?.id).toBe('chemotherapy');
    expect(getModeBySlug('radiotherapy')?.label).toBe('Xạ trị');
    expect(getModeConfig('overview').label).toBe('Tổng quan');
    expect(getModeConfig('chemotherapy').label).toBe('Hóa trị');
  });
});
