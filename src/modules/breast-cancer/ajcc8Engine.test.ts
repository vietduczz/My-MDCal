import { describe, expect, it } from 'vitest';
import {
  CLINICAL_PROGNOSTIC_MATRIX,
  PATHOLOGICAL_PROGNOSTIC_MATRIX,
  type AjccGradeNum,
  type TnmGroupKey,
} from './ajcc8Data';
import {
  computeSbrGrade,
  evaluateFullBreastAjcc8,
  type FullAjcc8Input,
} from './ajcc8Engine';

const BASE_PATH_INPUT: FullAjcc8Input = {
  mode: 'pathological',
  histology: 'invasive',
  tumorSizeMm: 18,
  localExtension: 'none',
  isMultifocal: false,
  clinicalN: 'cN0',
  clinicalNSuffix: 'none',
  pathNMode: 'auto_axillary',
  positiveNodesGt02mm: 0,
  largestNodalMetMm: 0,
  hasItcNodes: false,
  totalNodesExamined: 3,
  hadAxillaryDissection: false,
  mStatus: 'cM0',
  postNacHasLvi: false,
  postNacInitialWasM1: false,
  postNacInitialWasIbcT4d: false,
  postNacBaselineT: 'T2',
  postNacBaselineN: 'N1',
  postNacResidualDcIsOnly: false,
  grade: 'G2',
  er: 'positive_gt10',
  pr: 'positive',
  her2: 'ihc_0_null',
  oncotypeRs: null,
  isPregnant: false,
  hasLocalizedSymptoms: false,
};

describe('AJCC 8th Full 3-System Breast Cancer Staging Engine', () => {
  it('contains all 120 exact combinations in both Clinical & Pathological Prognostic matrices', () => {
    const groups: TnmGroupKey[] = ['A', 'B', 'C', 'D', 'E'];
    const grades: AjccGradeNum[] = [1, 2, 3];
    let clinCount = 0;
    let pathCount = 0;
    for (const g of groups) {
      for (const gr of grades) {
        expect(CLINICAL_PROGNOSTIC_MATRIX[g][gr]).toHaveLength(8);
        expect(PATHOLOGICAL_PROGNOSTIC_MATRIX[g][gr]).toHaveLength(8);
        clinCount += CLINICAL_PROGNOSTIC_MATRIX[g][gr].length;
        pathCount += PATHOLOGICAL_PROGNOSTIC_MATRIX[g][gr].length;
      }
    }
    expect(clinCount).toBe(120);
    expect(pathCount).toBe(120);
  });

  it('matches spec Section 8.1 example: pT3 pN1a G2 HER2+ ER+ PR+ -> Anatomic IIIA, Pathological Prognostic IB + Downstage Red Alert', () => {
    const res = evaluateFullBreastAjcc8({
      ...BASE_PATH_INPUT,
      tumorSizeMm: 58, // T3
      positiveNodesGt02mm: 2,
      largestNodalMetMm: 8,
      totalNodesExamined: 12,
      hadAxillaryDissection: true,
      grade: 'G2',
      er: 'positive_gt10',
      pr: 'positive',
      her2: 'ihc_3_pos',
    });
    expect(res.tnmString).toBe('pT3 pN1a cM0');
    expect(res.anatomicStage).toBe('IIIA');
    expect(res.pathologicalPrognosticStage).toBe('IB');
    expect(res.clinicalPrognosticStage).toBe('IIA');
    expect(res.downstagedVsAnatomic).toBe(true);
    expect(res.alerts.some((a) => a.id === 'downstage-not-deescalate')).toBe(true);
    expect(res.bioscore).toBe(0);
    expect(res.workupLevel).toBe('locally_advanced');
  });

  it('enforces AJCC 8th rounding rules (1.2 mm -> T1a, 1.0 mm -> T1mi, 20.4 mm -> T1c, 20.5 mm -> T2)', () => {
    expect(evaluateFullBreastAjcc8({ ...BASE_PATH_INPUT, tumorSizeMm: 1.0 }).tCode).toBe('pT1mi');
    const r12 = evaluateFullBreastAjcc8({ ...BASE_PATH_INPUT, tumorSizeMm: 1.2 });
    expect(r12.tCode).toBe('pT1a');
    expect(r12.alerts.some((a) => a.id === 'rounding-t1mi-t1a')).toBe(true);
    expect(evaluateFullBreastAjcc8({ ...BASE_PATH_INPUT, tumorSizeMm: 4.9 }).tCode).toBe('pT1a');
    expect(evaluateFullBreastAjcc8({ ...BASE_PATH_INPUT, tumorSizeMm: 10.4 }).tCode).toBe('pT1b');
    expect(evaluateFullBreastAjcc8({ ...BASE_PATH_INPUT, tumorSizeMm: 20.4 }).tCode).toBe('pT1c');
    expect(evaluateFullBreastAjcc8({ ...BASE_PATH_INPUT, tumorSizeMm: 20.5 }).tCode).toBe('pT2');
  });

  it('blocks excluded histologies (LCIS, Sarcoma, Phyllodes, Lymphoma) cleanly', () => {
    for (const h of ['lcis', 'sarcoma', 'phyllodes', 'lymphoma'] as const) {
      const res = evaluateFullBreastAjcc8({ ...BASE_PATH_INPUT, histology: h });
      expect(res.isExcluded).toBe(true);
      expect(res.alerts[0]?.level).toBe('red');
    }
  });

  it('catches the Pectoral Muscle trap (does NOT assign T4a) and attaches (sn) suffix when <6 nodes without ALND', () => {
    const res = evaluateFullBreastAjcc8({
      ...BASE_PATH_INPUT,
      tumorSizeMm: 28,
      localExtension: 'pectoral_muscle_only',
      isMultifocal: true,
      positiveNodesGt02mm: 1,
      largestNodalMetMm: 4,
      totalNodesExamined: 3,
      hadAxillaryDissection: false,
    });
    expect(res.tCode).toBe('pT2(m)');
    expect(res.nCode).toBe('pN1a(sn)');
    expect(res.alerts.some((a) => a.id === 'pectoral-not-t4a')).toBe(true);
  });

  it('locks Pathological Prognostic Stage in post-neoadjuvant mode and flags false pCR for LVI+ or ypN0(i+)', () => {
    const truePcr = evaluateFullBreastAjcc8({
      ...BASE_PATH_INPUT,
      mode: 'post_neoadjuvant',
      tumorSizeMm: 0,
      localExtension: 't0_no_primary',
      positiveNodesGt02mm: 0,
      hasItcNodes: false,
      postNacHasLvi: false,
      totalNodesExamined: 6,
      hadAxillaryDissection: false,
    });
    expect(truePcr.pathologicalPrognosticStage).toBeNull();
    expect(truePcr.postNacResponse?.code).toBe('pCR');
    expect(truePcr.tnmString).toBe('ypT0 ypN0 cM0');

    const falsePcrItc = evaluateFullBreastAjcc8({
      ...BASE_PATH_INPUT,
      mode: 'post_neoadjuvant',
      tumorSizeMm: 0,
      localExtension: 't0_no_primary',
      positiveNodesGt02mm: 0,
      hasItcNodes: true,
      totalNodesExamined: 4,
      hadAxillaryDissection: false,
    });
    expect(falsePcrItc.tnmString).toBe('ypT0 ypN0(i+)(sn) cM0');
    expect(falsePcrItc.postNacResponse?.isFalsePcrAlert).toBe(true);
    expect(falsePcrItc.alerts.some((a) => a.id === 'false-pcr-alert')).toBe(true);
  });

  it('applies Oncotype DX RS < 11 genomic override to IA and flags ER-low-positive (1-10%) while still using ER+ column', () => {
    const res = evaluateFullBreastAjcc8({
      ...BASE_PATH_INPUT,
      tumorSizeMm: 35, // pT2
      positiveNodesGt02mm: 0,
      grade: 'G3',
      er: 'low_1_10',
      pr: 'negative',
      her2: 'ihc_1_low',
      oncotypeRs: 9,
    });
    expect(res.anatomicStage).toBe('IIA');
    expect(res.pathologicalPrognosticStage).toBe('IA');
    expect(res.oncotypeOverriddenToIA).toBe(true);
    expect(res.alerts.some((a) => a.id === 'er-low-positive')).toBe(true);
  });

  it('computes Nottingham SBR Grade & MD Anderson Bioscore accurately', () => {
    expect(computeSbrGrade(1, 2, 1)).toEqual({
      total: 4,
      grade: 'G1',
      label: 'G1 — Biệt hóa rõ (3–5 điểm)',
    });
    expect(computeSbrGrade(2, 2, 2).grade).toBe('G2');
    expect(computeSbrGrade(3, 3, 2).grade).toBe('G3');

    const tnbcG3 = evaluateFullBreastAjcc8({
      ...BASE_PATH_INPUT,
      mode: 'clinical',
      tumorSizeMm: 14,
      clinicalN: 'cN0',
      grade: 'G3',
      er: 'negative',
      pr: 'negative',
      her2: 'ihc_0_null',
    });
    expect(tnbcG3.bioscore).toBe(3); // G3 +1, ER- +1, HER2- +1
    expect(tnbcG3.clinicalPrognosticStage).toBe('IB');
    expect(tnbcG3.anatomicStage).toBe('IA');
  });
});
