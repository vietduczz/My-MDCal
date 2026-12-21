import { describe, expect, it } from 'vitest';
import {
  classifyHer2Spectrum,
  evaluateAdjuvantCdk46,
  evaluateBreastAjcc8,
  evaluateBreastScreening,
  evaluateTdxdIldAction,
} from './calculations';

describe('Breast Cancer Clinical Calculation & Decision Engines', () => {
  describe('Risk-Stratified Screening Engine (NCCN v2.2025 / v3.2026)', () => {
    it('flags TP53 Li-Fraumeni with MRI at 20 and radiation avoidance red flag', () => {
      const res = evaluateBreastScreening('tp53');
      expect(res.mriStart).toContain('20 tuổi');
      expect(res.redFlag).toContain('TRÁNH XẠ TRỊ');
    });

    it('separates BRCA1 RRSO (35-40) vs BRCA2 RRSO (40-45)', () => {
      expect(evaluateBreastScreening('brca1').preventionAction).toContain('35–40');
      expect(evaluateBreastScreening('brca2').preventionAction).toContain('40–45');
    });
  });

  describe('HER2 Spectrum Classifier (ASCO/CAP 2023 & CAP 06/2025)', () => {
    it('distinguishes HER2-Null, HER2-Ultralow, HER2-Low, and HER2-Positive accurately', () => {
      expect(classifyHer2Spectrum('0_null', 'negative').tier).toBe('HER2-Null');
      expect(classifyHer2Spectrum('0_ultralow', 'negative').tier).toBe('HER2-Ultralow');
      expect(classifyHer2Spectrum('1+', 'negative').tier).toBe('HER2-Low');
      expect(classifyHer2Spectrum('2+', 'negative').tier).toBe('HER2-Low');
      expect(classifyHer2Spectrum('2+', 'positive').tier).toBe('HER2-Positive');
      expect(classifyHer2Spectrum('2+', 'pending').tier).toBe('Cần phản xạ ISH');
      expect(classifyHer2Spectrum('3+', 'negative').tier).toBe('HER2-Positive');
    });
  });

  describe('AJCC 8th TNM, Rounding & Oncotype DX RS < 11 Engine', () => {
    it('enforces AJCC 8th rounding: 1.5 mm rounds up to 2 mm (pT1a), while <=1.0 mm stays pT1mi', () => {
      const micro = evaluateBreastAjcc8({
        tMode: 'invasive_mm',
        invasiveSizeMm: 0.9,
        n: 'pN0',
        hasDistantMetastasis: false,
        grade: 1,
        erPositive: true,
        prPositive: true,
        her2Positive: false,
      });
      expect(micro.pT).toBe('pT1mi');
      expect(micro.roundingApplied).toBe(false);

      const rounded = evaluateBreastAjcc8({
        tMode: 'invasive_mm',
        invasiveSizeMm: 1.4,
        n: 'pN0',
        hasDistantMetastasis: false,
        grade: 2,
        erPositive: true,
        prPositive: true,
        her2Positive: false,
      });
      expect(rounded.pT).toBe('pT1a');
      expect(rounded.roundingApplied).toBe(true);
      expect(rounded.roundingNote).toContain('1,4 mm');
    });

    it('downstages pT2 pN0 M0 ER+ HER2- with Oncotype RS < 11 to Pathologic Prognostic Stage IA', () => {
      const res = evaluateBreastAjcc8({
        tMode: 'invasive_mm',
        invasiveSizeMm: 32,
        n: 'pN0',
        hasDistantMetastasis: false,
        grade: 3,
        erPositive: true,
        prPositive: false,
        her2Positive: false,
        oncotypeRs: 9,
      });
      expect(res.pT).toBe('pT2');
      expect(res.anatomicStage).toBe('IIA');
      expect(res.oncotypeDownstagedToIA).toBe(true);
      expect(res.systemicImagingRequired).toBe(false);
    });

    it('requires distant systemic staging for T4d IBC or N2-3 disease', () => {
      const ibc = evaluateBreastAjcc8({
        tMode: 'T4d',
        invasiveSizeMm: 0,
        n: 'pN1a',
        hasDistantMetastasis: false,
        grade: 3,
        erPositive: false,
        prPositive: false,
        her2Positive: true,
      });
      expect(ibc.anatomicStage).toBe('IIIB');
      expect(ibc.systemicImagingRequired).toBe(true);
    });
  });

  describe('HR+/HER2- Adjuvant CDK4/6i & Olaparib Escalation Engine', () => {
    it('identifies NATALEE-only high-risk N0 (T2N0 G2 Ki-67 25%) where monarchE is not eligible', () => {
      const res = evaluateAdjuvantCdk46({
        pT: 'T2',
        positiveNodes: 0,
        grade: 2,
        ki67Pct: 25,
        highGenomicRisk: false,
        gBrcaMutated: false,
        postNacNonPcrCpsEgGe3: false,
      });
      expect(res.monarchEEligible).toBe(false);
      expect(res.nataleeEligible).toBe(true);
      expect(res.olympiaEligible).toBe(false);
    });

    it('triggers concurrent conflict warning when both OlympiA and CDK4/6i criteria are met', () => {
      const res = evaluateAdjuvantCdk46({
        pT: 'T2',
        positiveNodes: 5,
        grade: 3,
        ki67Pct: 35,
        highGenomicRisk: true,
        gBrcaMutated: true,
        postNacNonPcrCpsEgGe3: false,
      });
      expect(res.monarchEEligible).toBe(true);
      expect(res.nataleeEligible).toBe(true);
      expect(res.olympiaEligible).toBe(true);
      expect(res.conflictWarning).toContain('KHÔNG BAO GIỜ phối hợp đồng thời');
    });
  });

  describe('T-DXd ILD 5S Protocol Calculator', () => {
    it('preserves 5.4 mg/kg if Grade 1 resolves <=28d, reduces to 4.4 mg/kg if >28d, and permanently stops if >49d after Day 22 or Grade >=2', () => {
      const fast = evaluateTdxdIldAction({
        grade: 'grade1',
        onsetAfterDay22: true,
        recoveryBucket: 'le_28d',
      });
      expect(fast.doseAction).toContain('5,4 mg/kg');

      const slow = evaluateTdxdIldAction({
        grade: 'grade1',
        onsetAfterDay22: true,
        recoveryBucket: '29_49d',
      });
      expect(slow.doseAction).toContain('4,4 mg/kg');

      const prolonged = evaluateTdxdIldAction({
        grade: 'grade1',
        onsetAfterDay22: true,
        recoveryBucket: 'gt_49d',
      });
      expect(prolonged.verdict).toContain('NGỪNG VĨNH VIỄN');

      const g2 = evaluateTdxdIldAction({
        grade: 'grade2_plus',
        onsetAfterDay22: false,
        recoveryBucket: 'le_28d',
      });
      expect(g2.verdict).toContain('NGỪNG VĨNH VIỄN');
    });
  });
});
